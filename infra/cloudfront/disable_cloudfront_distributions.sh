#!/bin/bash

# Function to disable a single CloudFront distribution
disable_distribution() {
    distribution_id=$1
    echo "Disabling CloudFront distribution: $distribution_id"
    
    # Get the current distribution config and ETag
    distribution_info=$(aws cloudfront get-distribution-config --id $distribution_id --output json --no-paginate)
    
    if [ -z "$distribution_info" ]; then
        echo "Failed to retrieve distribution config for $distribution_id. Skipping."
        return
    fi
    
    etag=$(echo $distribution_info | jq -r '.ETag')
    config=$(echo $distribution_info | jq -r '.DistributionConfig')

    # Modify the config to disable the distribution
    updated_config=$(echo $config | jq '.Enabled = false')

    # Attempt to update the distribution with retries
    for attempt in {1..3}; do
        aws cloudfront update-distribution --id $distribution_id --distribution-config "$updated_config" --if-match $etag --output json --no-paginate > /dev/null 2>&1
        if [ $? -eq 0 ]; then
            echo "CloudFront distribution $distribution_id has been disabled."
            return
        else
            echo "Failed to disable $distribution_id (Attempt $attempt/3). Retrying..."
            sleep $((attempt * 2))  # Exponential backoff
        fi
    done
    
    echo "Failed to disable CloudFront distribution $distribution_id after 3 attempts."
}

# Fetch all CloudFront distribution IDs
distribution_ids=$(aws cloudfront list-distributions --query "DistributionList.Items[].Id" --output text --no-paginate)

export -f disable_distribution

# Get the number of CPU cores to maximize concurrency
cpu_cores=$(nproc)

# Run the disable function concurrently on all distributions
echo "$distribution_ids" | tr '\t' '\n' | xargs -n 1 -P "$cpu_cores" -I {} bash -c 'disable_distribution "$@"' _ {}

echo "Attempt to disable all CloudFront distributions has completed."
