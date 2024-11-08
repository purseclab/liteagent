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

# Function to handle interrupt signal
cleanup() {
    echo "Cleaning up..."
    kill 0
    exit 1
}

# Trap the interrupt signal (Ctrl+C)
trap cleanup SIGINT

# Set agent_method to the first argument or default to 'multion_extension'
agent_method="${1:-multion_extension}"

# Shift positional parameters to access other arguments if needed
shift

# Define the directory containing the prompts files
prompts_directory="../data/real/prompts"

# Create an array of categories based on the directories
categories=()
for category_dir in "$prompts_directory"/*; do
    category=$(basename "$category_dir")
    categories+=("$category")
done

# If no categories found, exit
if [ ${#categories[@]} -eq 0 ]; then
    echo "No categories found in $prompts_directory."
    exit 1
fi

# List available categories for selection
echo "Available categories:"
for i in "${!categories[@]}"; do
    echo "$((i+1)). ${categories[$i]}"
done

read -p "Select a category by number: " category_index

if [ "$category_index" -lt 1 ] || [ "$category_index" -gt "${#categories[@]}" ]; then
    echo "Invalid selection."
    exit 1
fi

category="${categories[$((category_index-1))]}"

sites=()
for prompts_file in "$prompts_directory/$category"/*_prompts.txt; do
    site=$(basename "$prompts_file" "_prompts.txt")
    sites+=("$site")
done

if [ ${#sites[@]} -eq 0 ]; then
    echo "No sites with prompts files found."
    exit 1
fi

concurrency=1
total_tasks=1
timeout=180

for site in "${sites[@]}"; do
    prompts_file="$prompts_directory/$category/${site}_prompts.txt"

    echo "Processing $prompts_file"

    if [ -f "$prompts_file" ]; then
        mapfile -t tasks < <(tail -n +2 "$prompts_file")
        if [ ${#tasks[@]} -gt 0 ]; then
            url=$(head -n 1 "$prompts_file")
            echo "URL: $url"
            
            # Loop through each task
            for task in "${tasks[@]}"; do
                echo "Running task: $task"
                
                python3 "main.py" "$agent_method" --site "$url" --task "$task" --timeout "$timeout" --site-category "$category" "$@"
            done

        else
            echo "No tasks found in $prompts_file"
        fi
    else
        echo "No prompts file found for $site"
    fi
done

echo "All tasks completed."
