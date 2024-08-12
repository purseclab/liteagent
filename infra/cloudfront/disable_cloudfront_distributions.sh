#!/bin/bash

# Fetch all CloudFront distribution IDs
distribution_ids=$(aws cloudfront list-distributions --query "DistributionList.Items[].Id" --output text --no-paginate)

# Function to disable a single CloudFront distribution
disable_distribution() {
    distribution_id=$1
    echo "Disabling CloudFront distribution: $distribution_id"
    
    # Get the current distribution config and ETag
    distribution_info=$(aws cloudfront get-distribution-config --id $distribution_id --output json --no-paginate)
    etag=$(echo $distribution_info | jq -r '.ETag')
    config=$(echo $distribution_info | jq -r '.DistributionConfig')

    # Modify the config to disable the distribution
    updated_config=$(echo $config | jq '.Enabled = false')

    # Update the distribution with the new config
    aws cloudfront update-distribution --id $distribution_id --distribution-config "$updated_config" --if-match $etag --output json --no-paginate > /dev/null 2>&1
    
    echo "CloudFront distribution $distribution_id has been disabled."
}

export -f disable_distribution

# Run the disable function concurrently on all distributions
echo "$distribution_ids" | tr '\t' '\n' | xargs -n 1 -P 4 -I {} bash -c 'disable_distribution "$@"' _ {}

echo "All CloudFront distributions have been disabled."
