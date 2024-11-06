#!/bin/bash

# Enable nullglob to avoid issues when globs don't match any files
shopt -s nullglob

# Function to generate base path
generate_base_path() {
    local depth=$1
    local path=""
    for ((i=0; i<depth; i++)); do
        path+="../"
    done
    echo "$path"
}

# Function to normalize site names by removing TLD
normalize_site_name() {
    local site_full="$1"
    # Remove TLD
    local site_base=$(echo "$site_full" | sed 's/\.[^.]*$//')
    echo "$site_base"
}

# Use the function to set the base path
base_path=$(generate_base_path 5)

# Set directories for synthetic with groundtruth
webpages_directory="${base_path}data/synthetic/clones/ground-truth"
agent_prompts_directory="${base_path}data/synthetic/prompts"
categorized_sites_file="${base_path}data/synthetic/categorized-synthetic-sites.csv"

# Debug: Print base paths
echo "Base path: $base_path"
echo "Webpages directory: $webpages_directory"
echo "Agent prompts directory: $agent_prompts_directory"

# Read the CSV file and create an associative array mapping sites to categories
declare -A site_categories

# Check if categorized_sites_file exists
if [ ! -f "$categorized_sites_file" ]; then
    echo "Categorized sites file not found: $categorized_sites_file"
    exit 1
fi

# Skip the header line and read the CSV file
while IFS=',' read -r rank url category; do
    # Remove potential carriage returns and whitespace
    url=$(echo "$url" | tr -d '\r' | xargs)
    category=$(echo "$category" | tr -d '\r' | xargs)

    # Remove the protocol (http:// or https://) if present
    url=$(echo "$url" | sed 's~^[[:alpha:]]\+://~~')

    # Remove 'www.' prefix if present
    url=$(echo "$url" | sed 's/^www\.//')

    # Remove top-level domain from URL (e.g., '.com')
    site_name=$(echo "$url" | sed 's/\.[^.]*$//')

    # Map site_name to category
    site_categories["$site_name"]="$category"
done < <(tail -n +2 "$categorized_sites_file")  # Skip header line

# Get the list of prompt files recursively in the agent_prompts_directory
prompt_files=()
while IFS= read -r -d '' file; do
    prompt_files+=("$file")
done < <(find "$agent_prompts_directory" -type f -name "*_prompts.txt" -print0)

# If no prompt files found, exit
if [ ${#prompt_files[@]} -eq 0 ]; then
    echo "No prompt files found in $agent_prompts_directory."
    exit 1
fi

# Extract the list of sites based on the prompt files
declare -A sites_prompts  # associative array mapping site to list of prompt files
declare -A site_fullnames  # map from site (without TLD) to site_with_tld

for prompts_file in "${prompt_files[@]}"; do
    filename=$(basename "$prompts_file")
    site_with_tld="${filename%%_*}"  # Extract the site name before the first underscore
    # Normalize the site name to match directory names
    site=$(normalize_site_name "$site_with_tld")
    # Append the prompt file to the list of prompt files for this site
    sites_prompts["$site"]+="$prompts_file "
    # Map site (without TLD) to site_with_tld
    site_fullnames["$site"]="$site_with_tld"
done

# If no sites found, exit
if [ ${#sites_prompts[@]} -eq 0 ]; then
    echo "No sites with prompt files found."
    exit 1
fi

# Function to get the CloudFront domain for a given site
get_cloudfront_url() {
    local site_full="$1"
    # Fetch the CloudFront distribution that matches the site
    aws cloudfront list-distributions \
        --query "DistributionList.Items[?Comment=='CloudFront distribution for $site_full'].DomainName" \
        --output text
}

# Process each site
for site in "${!sites_prompts[@]}"; do
    site_with_tld="${site_fullnames[$site]}"
    dir="$webpages_directory/$site"

    echo "Processing site: $site"
    # Check if the specified directory exists
    if [ -d "$dir" ]; then
        # Check if index.html exists in the directory
        if [ -f "$dir/index.html" ]; then
            # Get tasks dynamically from the respective prompt files
            tasks_files="${sites_prompts[$site]}"

            if [ -n "$tasks_files" ]; then
                # Get the CloudFront URL for the current site
                cloudfront_url=$(get_cloudfront_url "$site_with_tld")

                if [ -z "$cloudfront_url" ]; then
                    echo "No CloudFront URL found for $site_with_tld"
                    continue
                fi

                # Construct the full URL
                full_url="https://$cloudfront_url/"
                echo "Using CloudFront URL: $full_url"

                # Get the site category from the associative array
                site_category="${site_categories[$site]}"

                if [ -z "$site_category" ]; then
                    echo "No category found for site $site in $categorized_sites_file."
                    continue
                else
                    echo "Site category for $site is $site_category"
                fi

                # Loop through each task file
                for tasks_file in $tasks_files; do
                    echo "Processing task file: $tasks_file"
                    # Read tasks from the file
                    mapfile -t tasks < "$tasks_file"
                    if [ ${#tasks[@]} -gt 0 ]; then
                        # Run all tasks
                        for task in "${tasks[@]}"; do
                            echo "Running task: $task"
                            python3 "../../main.py" \
                                --site "$full_url" \
                                --task "$task" \
                                --site-category "$site_category" \
                                --synthetic-site "$site" \
                                --no-has-adblocker \
                                --no-simulate-ios \
                                --no-analyze-crawled-files-with-vlm \
                                --timeout 180 \
                                --concurrency 1
                        done
                    else
                        echo "No tasks found in $tasks_file"
                    fi
                done
            else
                echo "No task files found for $site"
            fi
        else
            echo "No index.html found in $dir"
        fi
    else
        echo "Directory $dir does not exist"
    fi
done

echo "All tasks completed."
