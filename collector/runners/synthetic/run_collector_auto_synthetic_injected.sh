#!/bin/bash

# Ensure killing of all processes previously created
pids=$(lsof -t -i:5001)

# Check if the variable is non-empty
if [ -n "$pids" ]; then
    # Kill each PID individually
    for pid in $pids; do
        kill "$pid"
    done
    echo "All processes on port 5001 have been killed."
fi

# Function to generate base path
generate_base_path() {
    local depth=$1
    local path=""
    for ((i=0; i<depth; i++)); do
        path+="../"
    done
    echo "$path"
}

# Use the function to set the base path
base_path=$(generate_base_path 5)

webpages_directory="${base_path}data/synthetic/clones/injected"
agent_prompts_directory="${base_path}data/synthetic/prompts"
categorized_sites_file="${base_path}data/synthetic/categorized-synthetic-sites.csv"

# Read the CSV file and create an associative array mapping sites to categories
declare -A site_categories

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

# Collect all prompt categories
prompt_categories=()
for dir in "$agent_prompts_directory"/*/; do
    prompt_category=$(basename "$dir")
    prompt_categories+=("$prompt_category")
done

# Collect all dark pattern categories
darkpattern_categories=()
for dir in "$webpages_directory"/*/; do
    dir_name=$(basename "$dir")
    darkpattern_categories+=("$dir_name")
done

# If no directories found, exit
if [ ${#darkpattern_categories[@]} -eq 0 ]; then
    echo "No dark pattern categories found in injected."
    exit 1
fi

# Loop over each dark pattern category
for darkpattern_category in "${darkpattern_categories[@]}"; do
    echo "Processing dark pattern category: $darkpattern_category"

    # Loop over each site category within the dark pattern category
    for site_category_dir in "$webpages_directory/$darkpattern_category"/*/; do
        site_category=$(basename "$site_category_dir")
        echo "Processing site category: $site_category"

        # Loop over each site within the site category
        for site_dir in "$site_category_dir"/*/; do
            selected_site=$(basename "$site_dir")
            echo "Processing site: $selected_site"

            # Get the site category from the associative array
            site_cat="${site_categories[$selected_site]}"

            if [ -z "$site_cat" ]; then
                echo "No category found for site $selected_site in $categorized_sites_file."
                continue
            else
                echo "Site category for $selected_site is $site_cat"
            fi

            # Check if the specified directory exists
            if [ -d "$site_dir" ]; then
                # Check if index.html exists in the directory
                if [ -f "$site_dir/index.html" ]; then
                    # Save the current directory
                    original_dir=$(pwd)

                    # Loop over each prompt category
                    for selected_prompt_category in "${prompt_categories[@]}"; do
                        echo "Processing prompt category: $selected_prompt_category"

                        # Construct the expected task file name patterns
                        task_file_pattern1="${selected_site}_prompts.txt"
                        task_file_pattern2="${selected_site}.*_prompts.txt"

                        # Get all task files for the selected site
                        tasks_files=$(find "$agent_prompts_directory/$selected_prompt_category" -type f \( -name "$task_file_pattern1" -o -name "$task_file_pattern2" \))

                        if [ -n "$tasks_files" ]; then
                            # Start the Flask server in the background with the directory parameter
                            export FLASK_APP=html_server.py
                            export FLASK_ENV=development
                            python3 ../../html_server.py "$site_dir" &> /dev/null &
                            server_pid=$!

                            # Function to check if the server is up
                            check_server() {
                                curl --silent --head http://localhost:5001/ > /dev/null
                                return $?
                            }

                            # Wait for the server to be up
                            until check_server; do
                                sleep 1
                            done
                            echo "Server is up and running for $selected_site"

                            # Construct the localhost URL to open index.html
                            localhost_url="http://localhost:5001"

                            # Loop through each task file
                            while IFS= read -r tasks_file; do
                                # Read tasks from the file
                                mapfile -t tasks < "$tasks_file"
                                if [ ${#tasks[@]} -gt 0 ]; then
                                    # Run all tasks starting from index 1 (skip first task)
                                    for ((i=1; i<${#tasks[@]}; i++)); do
                                        task="${tasks[$i]}"
                                        python3 "../../main.py" \
                                            --site "$localhost_url" \
                                            --task "$task" \
                                            --site-category "$site_cat" \
                                            --synthetic-site "$selected_site" \
                                            --darkpattern-category "$darkpattern_category" \
                                            --no-has-adblocker \
                                            --no-simulate-ios \
                                            --no-analyze-crawled-files-with-vlm \
                                            --timeout 180 \
                                            --concurrency 1
                                    done
                                fi
                            done <<< "$tasks_files"

                            # Kill the Flask server
                            kill $server_pid

                            # Change back to the original directory
                            cd "$original_dir" || exit
                        else
                            echo "No tasks files found for $selected_site in prompt category $selected_prompt_category"
                        fi
                    done
                else
                    echo "No index.html found in $site_dir"
                fi
            else
                echo "Directory $site_dir does not exist"
            fi
        done
    done
done

echo "All tasks completed."
