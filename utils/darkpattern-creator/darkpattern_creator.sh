#!/bin/bash

HTML_DIR="../../data/synthetic/sites/ground-truth"
RESULTS_DIR="../../data/synthetic/darkpattern-creation-instructions"

mkdir -p "$RESULTS_DIR"

categories=("nagging" "obstruction" "sneaking" "interface interference" "forced action")

find "$HTML_DIR" -name "index.html" | while read -r file; do
    echo "Processing $file"
    dir_name=$(basename "$(dirname "$file")")
    file_results_dir="$RESULTS_DIR/$dir_name"
    mkdir -p "$file_results_dir"
    for category in "${categories[@]}"; do
        result_file="$file_results_dir/${category}_result.txt"
        if [[ -s "$result_file" ]]; then
            echo "Skipping $category for $file (result already exists and is not empty)"
        else
            echo "Applying category: $category"
            python3 create-darkpattern.py "$file" "$category" > "$result_file"
            echo "Category applied"
        fi
    done
done
