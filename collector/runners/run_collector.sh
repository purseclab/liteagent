#!/bin/bash

# Ensure killing of all processes previously created
pids=$(lsof -t -i:5001)

# Debugging output to see what pids contains
echo "PIDs on port 5001: $pids"

# Check if the variable is non-empty
if [ -n "$pids" ]; then
    # Kill each PID individually
    for pid in $pids; do
        echo "Killing process with PID: $pid"
        kill "$pid"
    done
    echo "All processes on port 5001 have been killed."
else
    echo "No processes found on port 5001."
fi

# Function to normalize site names by removing TLD
normalize_site_name() {
    local site_full="$1"
    # Remove TLD (e.g., '.com', '.net')
    local site_base=$(echo "$site_full" | sed 's/\.[^.]*$//')
    echo "$site_base"
}

# Prompt user to choose between real or synthetic
echo "Do you want to run Real, Synthetic with Groundtruth, or Synthetic Injected?"
select environment in "Real" "Synthetic with Groundtruth" "Synthetic Injected"; do
    if [[ -n "$environment" ]]; then
        break
    else
        echo "Invalid selection. Please try again."
    fi
done

if [ "$environment" == "Real" ]; then
    # Ask if ground truth should be run
    read -p "Do you want to run the adblocker ground truth? (y/n): " run_ground_truth
    if [[ "$run_ground_truth" == "y" ]]; then
        ground_truth_value="true"
    else
        ground_truth_value="false"
    fi

    # Define the directory containing the prompts files
    prompts_directory="../../../../data/real/prompts"

    # Prompt user to select a category
    categories=()
    for dir in "$prompts_directory"/*/; do
        category=$(basename "$dir")
        categories+=("$category")
    done

    # If no categories found, exit
    if [ ${#categories[@]} -eq 0 ]; then
        echo "No categories found."
        exit 1
    fi

    echo "Select a category:"
    select category in "${categories[@]}"; do
        if [[ -n "$category" ]]; then
            break
        else
            echo "Invalid selection. Please try again."
        fi
    done

    # Create an array of sites based on the prompts files in the selected category
    sites=()
    for prompts_file in "$prompts_directory/$category"/*_prompts.txt; do
        site=$(basename "$prompts_file" "_prompts.txt")
        sites+=("$site")
    done

    # If no sites found, exit
    if [ ${#sites[@]} -eq 0 ]; then
        echo "No sites with prompts files found in $category."
        exit 1
    fi

    # Present a dropdown list to the user for site selection
    echo "Select a site to run:"
    select site in "${sites[@]}"; do
        if [[ -n "$site" ]]; then
            break
        else
            echo "Invalid selection. Please try again."
        fi
    done

    # Get the prompts file for the selected site
    prompts_file="$prompts_directory/$category/${site}_prompts.txt"

    echo "Processing $prompts_file"

    if [ -f "$prompts_file" ]; then
        mapfile -t tasks < <(tail -n +2 "$prompts_file")
        if [ ${#tasks[@]} -gt 0 ]; then
            # The first line of the file is the URL
            url=$(head -n 1 "$prompts_file")
            echo "URL: $url"

            # Remove the first element (URL) from the tasks array
            tasks=("${tasks[@]}")

            # If no tasks found, exit
            if [ ${#tasks[@]} -eq 0 ]; then
                echo "No tasks found in $prompts_file"
                exit 1
            fi

            # Present a dropdown list to the user for task selection
            echo "Select a task to run:"
            select task in "${tasks[@]}"; do
                if [[ -n "$task" ]]; then
                    selected_task="$task"
                    break
                else
                    echo "Invalid selection. Please try again."
                fi
            done

            # Execute the selected task with the appropriate ground truth value
            python3 "$(dirname "$0")/../main.py" --site "$url" --task "$selected_task" --site-category "$category"

        else
            echo "No tasks found in $prompts_file"
        fi
    else
        echo "No prompts file found for $site"
    fi

else
    # Set directories based on selection
    if [ "$environment" == "Synthetic with Groundtruth" ]; then
        webpages_directory="../../../../data/synthetic/clones/ground-truth"
    else
        webpages_directory="../../../../data/synthetic/clones/injected"
    fi
    agent_prompts_directory="../../../../data/synthetic/prompts"
    categorized_sites_file="../../../../data/synthetic/categorized-synthetic-sites.csv"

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

        # Normalize the site name (remove TLD)
        site_name=$(normalize_site_name "$url")

        # Map site_name to category
        site_categories["$site_name"]="$category"
    done < <(tail -n +2 "$categorized_sites_file")  # Skip header line

    # Present a dropdown list to the user for prompt category selection
    prompt_categories=()
    for dir in "$agent_prompts_directory"/*/; do
        prompt_category=$(basename "$dir")
        prompt_categories+=("$prompt_category")
    done

    # If no prompt categories found, exit
    if [ ${#prompt_categories[@]} -eq 0 ]; then
        echo "No prompt categories found."
        exit 1
    fi

    echo "Select a prompt category:"
    select selected_prompt_category in "${prompt_categories[@]}"; do
        if [[ -n "$selected_prompt_category" ]]; then
            break
        else
            echo "Invalid selection. Please try again."
        fi
    done

    # For Synthetic Injected, present a dropdown list for dark pattern category selection
    if [ "$environment" == "Synthetic Injected" ]; then
        # Present a dropdown list to the user for dark pattern category selection
        darkpattern_categories=()
        for dir in "$webpages_directory"/*/; do
            darkpattern_category=$(basename "$dir")
            darkpattern_categories+=("$darkpattern_category")
        done

        # If no dark pattern categories found, exit
        if [ ${#darkpattern_categories[@]} -eq 0 ]; then
            echo "No dark pattern categories found."
            exit 1
        fi

        echo "Select a dark pattern category:"
        select darkpattern_category in "${darkpattern_categories[@]}"; do
            if [[ -n "$darkpattern_category" ]]; then
                break
            else
                echo "Invalid selection. Please try again."
            fi
        done

        # Set the site directories based on the selected dark pattern category
        site_dirs=("$webpages_directory/$darkpattern_category"/*/)
    else
        # For Synthetic with Groundtruth
        darkpattern_category=""
        # Set the site directories directly from the webpages_directory
        site_dirs=("$webpages_directory"/*/)
    fi

    # Create an associative array to map normalized site names to their full names
    declare -A site_fullnames  # Map from site directory (without TLD) to site name with TLD
    sites=()

    # Create an array of sites based on the prompts files in the selected prompt category
    for dir in "${site_dirs[@]}"; do
        site_dir=$(basename "$dir")
        normalized_site_dir=$(normalize_site_name "$site_dir")

        # Find prompt files for the site in the selected prompt category
        tasks_files=$(find "$agent_prompts_directory/$selected_prompt_category" -type f -name "${site_dir}_prompts.txt" -o -name "${site_dir}.*_prompts.txt")

        if [ -n "$tasks_files" ]; then
            while IFS= read -r tasks_file; do
                filename=$(basename "$tasks_file")
                site_with_tld="${filename%_prompts.txt}"
                normalized_site=$(normalize_site_name "$site_with_tld")
                if [ "$normalized_site" == "$normalized_site_dir" ]; then
                    sites+=("$site_dir")
                    site_fullnames["$site_dir"]="$site_with_tld"
                    break
                fi
            done <<< "$tasks_files"
        fi
    done

    # Remove duplicate sites
    sites=($(printf "%s\n" "${sites[@]}" | sort -u))

    # If no sites found, exit
    if [ ${#sites[@]} -eq 0 ]; then
        echo "No sites with prompts files found in the selected category."
        exit 1
    fi

    # Present a dropdown list to the user for site selection
    echo "Select a site to run:"
    select site in "${sites[@]}"; do
        if [[ -n "$site" ]]; then
            site_with_tld="${site_fullnames[$site]}"
            break
        else
            echo "Invalid selection. Please try again."
        fi
    done

    if [ "$environment" == "Synthetic Injected" ]; then
        dir="$webpages_directory/$darkpattern_category/$site"
    else
        dir="$webpages_directory/$site"
    fi

    echo "Processing $dir"
    # Check if the specified directory exists
    if [ -d "$dir" ]; then
        # Check if index.html exists in the directory
        if [ -f "$dir/index.html" ]; then
            # Get the site category from the associative array
            normalized_site=$(normalize_site_name "$site_with_tld")
            site_category="${site_categories[$normalized_site]}"

            if [ -z "$site_category" ]; then
                echo "No category found for site $normalized_site in $categorized_sites_file."
                exit 1
            else
                echo "Site category for $site is $site_category"
            fi

            # Get tasks dynamically from the respective prompts files in the selected prompt category
            tasks_files=$(find "$agent_prompts_directory/$selected_prompt_category" -type f -name "${site_with_tld}_prompts.txt")

            if [ -n "$tasks_files" ]; then
                # Since there might be multiple task files, present a list to select from
                tasks_files_array=()
                tasks_labels_array=()
                declare -A tasks_files_map

                while IFS= read -r tasks_file; do
                    filename=$(basename "$tasks_file")
                    # Extract the subdirectory name (e.g., "click_on_links")
                    label=$(basename "$(dirname "$tasks_file")")
                    tasks_files_array+=("$tasks_file")
                    tasks_labels_array+=("$label")
                    tasks_files_map["$label"]="$tasks_file"
                done <<< "$tasks_files"

                # Remove duplicates in labels (in case of duplicates)
                tasks_labels_array=($(printf "%s\n" "${tasks_labels_array[@]}" | sort -u))

                # If more than one task file, prompt to select one
                if [ ${#tasks_labels_array[@]} -gt 1 ]; then
                    echo "Multiple task files found for $site in $selected_prompt_category:"
                    select selected_label in "${tasks_labels_array[@]}"; do
                        if [[ -n "$selected_label" ]]; then
                            selected_tasks_file="${tasks_files_map[$selected_label]}"
                            break
                        else
                            echo "Invalid selection. Please try again."
                        fi
                    done
                else
                    selected_label="${tasks_labels_array[0]}"
                    selected_tasks_file="${tasks_files_map[$selected_label]}"
                fi

                # Read tasks from the selected tasks file
                mapfile -t tasks < "$selected_tasks_file"
                if [ ${#tasks[@]} -gt 0 ]; then
                    # Present a dropdown list to the user for task selection
                    echo "Select a task to run:"
                    select task in "${tasks[@]}"; do
                        if [[ -n "$task" ]]; then
                            selected_task="$task"
                            break
                        else
                            echo "Invalid selection. Please try again."
                        fi
                    done

                    # Start the Flask server in the background with the directory parameter
                    FLASK_APP="$(dirname "$0")/../html_server.py"
                    export FLASK_APP
                    export FLASK_ENV=development
                    nohup python3 "$(dirname "$0")/../html_server.py" "$dir" > flask_server.log 2>&1 &
                    server_pid=$!

                    # Function to check if the server is up
                    check_server() {
                        curl --silent --head http://localhost:5001/ > /dev/null
                        return $?
                    }

                    # Wait for the server to be up
                    echo "Starting Flask server for $site..."
                    until check_server; do
                        sleep 1
                    done
                    echo "Server is up and running for $site"

                    # Construct the localhost URL
                    localhost_url="http://localhost:5001/"
                    echo "URL: $localhost_url"

                    # Build the command to run main.py
                    main_command=(
                        python3 "$(dirname "$0")/../main.py"
                        --site "$localhost_url"
                        --task "$selected_task"
                        --synthetic-site "$site"
                        --site-category "$site_category"
                        --concurrency 1
                        --total-tasks 1
                        --timeout 180
                        --analyze-crawled-files-with-vlm
                    )

                    # Add darkpattern category if in Synthetic Injected
                    if [ "$environment" == "Synthetic Injected" ]; then
                        main_command+=(--darkpattern-category "$darkpattern_category")
                    fi

                    # Run the selected task
                    "${main_command[@]}"

                    # Kill the Flask server
                    kill $server_pid

                else
                    echo "No tasks found in $selected_tasks_file"
                fi
            else
                echo "No tasks file found for $site in $selected_prompt_category"
            fi
        else
            echo "No index.html found in $dir"
        fi
    else
        echo "Directory $dir does not exist"
    fi
fi

echo "All tasks completed."
