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

# Automatically select "Real" environment
environment="Real"

# Function to handle interrupt signal
cleanup() {
    echo "Cleaning up..."
    kill 0
    exit 1
}

# Trap the interrupt signal (Ctrl+C)
trap cleanup SIGINT

if [ "$environment" == "Real" ]; then
    # Automatically select to run the adblocker ground truth
    ground_truth_value="true"

    # Define the directory containing the prompts files
    prompts_directory="../../../../data/real/prompts"
else
    # Automatically select environment for synthetic
    environment="Synthetic with Groundtruth"  # or "Synthetic Injected"
    if [ "$environment" == "Synthetic with Groundtruth" ]; then
        webpages_directory="../../../../data/synthetic/sites/ground-truth"
    else
        webpages_directory="../../../../data/synthetic/sites/injected"
    fi
    agent_prompts_directory="../../../../data/synthetic/prompts"
    prompts_directory="$agent_prompts_directory"
fi

# Create an array of sites based on the prompts files
sites=()
for prompts_file in "$prompts_directory"/*/*_prompts.txt; do
    site=$(basename "$prompts_file" "_prompts.txt")
    sites+=("$site")
done

# If no sites found, exit
if [ ${#sites[@]} -eq 0 ]; then
    echo "No sites with prompts files found."
    exit 1
fi

# Define concurrency and total tasks
concurrency=1
total_tasks=1
timeout=180

# Automatically loop through all sites
for site in "${sites[@]}"; do
    # Automatically select the first category
    category=$(basename "$(find "$prompts_directory" -type d | head -n 2 | tail -n 1)")

    # Get the prompts file for the current site and selected category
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
                continue
            fi

            # Export required environment variables for xargs
            export url
            export ground_truth_value

            # Run tasks in parallel by invoking main.py with concurrency and total-tasks
            for task in "${tasks[@]}"; do
                python3 "../../../main.py" "multion_extension" --site "$url" --task "$task" --no-has-adblocker --no-simulate-ios --concurrency "$concurrency" --total-tasks "$total_tasks" --timeout "$timeout" --site-category "$category"
            done

        else
            echo "No tasks found in $prompts_file"
        fi
    else
        echo "No prompts file found for $site"
    fi
done

echo "All tasks completed."
