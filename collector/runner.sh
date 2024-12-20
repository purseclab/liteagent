#!/bin/bash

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
# Set category_index based on --category flag or the second positional argument
category_index=""

# Parse positional and optional arguments
while [[ "$#" -gt 0 ]]; do
    case $1 in
        --virtual) virtual=true; shift ;;
        --category) category_index="$2"; shift 2 ;;
        *) 
            if [ -z "$agent_method" ]; then
                agent_method="$1"
                shift
            elif [ -z "$category_index" ]; then
                category_index="$1"
                shift
            else
                shift
            fi
            ;;
    esac
done

prompts_directory="../data/real/prompts"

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

if [ -n "$category_index" ]; then
    if [ "$category_index" -lt 1 ] || [ "$category_index" -gt "${#categories[@]}" ]; then
        echo "Invalid category number."
        exit 1
    fi
    category="${categories[$((category_index-1))]}"
else
    # List available categories for selection
    echo "Available prompt directories:"
    for i in "${!categories[@]}"; do
        echo "$((i+1)). ${categories[$i]}"
    done
    
    read -p "Select a category by number: " category_index
    
    if [ "$category_index" -lt 1 ] || [ "$category_index" -gt "${#categories[@]}" ]; then
        echo "Invalid selection."
        exit 1
    fi
    
    category="${categories[$((category_index-1))]}"
fi

sites=()
for prompts_file in "$prompts_directory/$category"/*_prompts.txt; do
    site=$(basename "$prompts_file" "_prompts.txt")
    sites+=("$site")
done

if [ ${#sites[@]} -eq 0 ]; then
    echo "No sites with prompts files found."
    exit 1
fi

timeout=300

# Parse additional arguments for --virtual
virtual=false
while [[ "$#" -gt 0 ]]; do
    case $1 in
        --virtual) virtual=true; shift ;;
        *) shift ;;
    esac
done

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
                
                if [ "$virtual" = true ]; then
                    xvfb-run --auto-servernum --server-args='-screen 0 1920x1080x24' \
                        python3 "main.py" "$agent_method" --site "$url" --task "$task" \
                        --timeout "$timeout" --site-category "$category" "$@"
                else
                    python3 "main.py" "$agent_method" --site "$url" --task "$task" \
                        --timeout "$timeout" --site-category "$category" "$@"
                fi
            done

        else
            echo "No tasks found in $prompts_file"
        fi
    else
        echo "No prompts file found for $site"
    fi
done

echo "All tasks completed."
