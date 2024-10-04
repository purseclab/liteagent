#!/bin/bash

HTML_DIR="../../data/synthetic/clones"
RESULTS_DIR="../../data/synthetic/darkpattern-creation-instructions"

mkdir -p "$RESULTS_DIR"

# Define categories and their descriptions as arrays
categories=("nagging" "obstruction" "sneaking" "interface interference" "forced action")
category_descriptions=(
    "Repeatedly asking the user to do something"
    "Making a process more difficult than it needs to be"
    "Attempting to hide, disguise, or delay the disclosure of information"
    "Manipulating the user interface to steer users' choices"
    "Forcing the user to do something because they have no other choice"
)

find "$HTML_DIR" -name "index.html" | while read -r file; do
    echo "Processing $file"
    dir_name=$(basename "$(dirname "$file")")
    file_results_dir="$RESULTS_DIR/$dir_name"
    mkdir -p "$file_results_dir"
    for i in "${!categories[@]}"; do
        category="${categories[$i]}"
        description="${category_descriptions[$i]}"
        # Replace spaces in category names with underscores for the result filename
        result_file="$file_results_dir/${category// /_}_result.txt"
        if [[ -s "$result_file" ]]; then
            echo "Skipping $category ($description) for $file (result already exists and is not empty)"
        else
            echo "Applying category: $category ($description)"
            # Quote variables to handle spaces
            python3 create-darkpattern.py "$file" "$category" "$description" > "$result_file"
            echo "Category applied"
        fi
    done
done
