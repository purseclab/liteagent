#!/bin/bash

# Function to delete a single CloudFront distribution
delete_distribution() {
    distribution_id=$1
    echo "Deleting CloudFront distribution: $distribution_id"
    
    # Check if the distribution is disabled
    is_enabled=$(aws cloudfront get-distribution --id $distribution_id --query "Distribution.DistributionConfig.Enabled" --output text --no-paginate)
    
    if [ "$is_enabled" == "False" ]; then
        # Get the current ETag
        etag=$(aws cloudfront get-distribution-config --id $distribution_id --query "ETag" --output text --no-paginate)
        
        # Delete the distribution
        aws cloudfront delete-distribution --id $distribution_id --if-match $etag --output json --no-paginate > /dev/null 2>&1
        
        echo "CloudFront distribution $distribution_id has been deleted."
    else
        echo "CloudFront distribution $distribution_id is still enabled. Skipping deletion."
    fi
}

# Fetch all CloudFront distribution IDs
distribution_ids=$(aws cloudfront list-distributions --query "DistributionList.Items[].Id" --output text --no-paginate)

export -f delete_distribution

# Get the number of CPU cores to maximize concurrency
cpu_cores=$(nproc)

# Run the delete function concurrently on all distributions
echo "$distribution_ids" | tr '\t' '\n' | xargs -n 1 -P "$cpu_cores" -I {} bash -c 'delete_distribution "$@"' _ {}

echo "Deletion of disabled CloudFront distributions is complete."
