#!/bin/bash

# Prompt user to choose between skyvern and multion
echo "Do you want to run skyvern or multion?"
select agent in "skyvern" "multion"; do
    if [[ -n "$agent" ]]; then
        break
    else
        echo "Invalid selection. Please try again."
    fi
done

# Define the paths to the respective run_collector.sh scripts
if [ "$agent" == "skyvern" ]; then
    script_dir="./agents/open-source/skyvern/runners"
else
    script_dir="./agents/closed-source/multion-runner/runners"
fi

# Check if the selected script exists
if [ -f "$script_dir/run_collector.sh" ]; then
    echo "Running $script_dir/run_collector.sh"
    cd "$script_dir" && bash "run_collector.sh"
else
    echo "The script $script_dir/run_collector.sh does not exist."
    exit 1
fi
