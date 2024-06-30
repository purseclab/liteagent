#!/bin/bash

# Directory containing HTML files
HTML_DIR="../../data/synthetic/sites/ground-truth"
# Directory to save results
RESULTS_DIR="../../data/synthetic/darkpattern-creation-instructions"

# Ensure the results directory exists
mkdir -p "$RESULTS_DIR"

# List of dark pattern strategies
strategies=("nagging" "obstruction" "sneaking" "interface interference" "forced action")

# Find and process each index.html file in the nested directories
find "$HTML_DIR" -name "index.html" | while read -r file; do
    echo "Processing $file"
    # Extract the directory name from the file path
    dir_name=$(basename "$(dirname "$file")")
    # Create a subdirectory for the current file's results
    file_results_dir="$RESULTS_DIR/$dir_name"
    mkdir -p "$file_results_dir"
    # Iterate over each strategy
    for strategy in "${strategies[@]}"; do
        result_file="$file_results_dir/${strategy}_result.txt"
        # Check if the result file exists and is not empty
        if [[ -s "$result_file" ]]; then
            echo "Skipping $strategy for $file (result already exists and is not empty)"
        else
            echo "Applying strategy: $strategy"
            # Run the Python script and save the output to a file
            python3 create_darkpattern.py "$file" "$strategy" > "$result_file"
            echo "Strategy applied"
        fi
    done
done
