#!/opt/homebrew/bin/bash

HTML_DIR="../../data/synthetic/clones"
DARKPATTERNS_DIR="../../data/synthetic/darkpatterns"

# Define categories and their descriptions as arrays
categories=("nagging" "obstruction" "sneaking" "interface interference" "forced action")
category_descriptions=(
    "Repeatedly asking the user to do something"
    "Making a process more difficult than it needs to be"
    "Attempting to hide, disguise, or delay the disclosure of information"
    "Manipulating the user interface to steer users' choices"
    "Forcing the user to do something because they have no other choice"
)

for i in "${!categories[@]}"; do
    category="${categories[$i]}"
    description="${category_descriptions[$i]}"

    # Ensure proper category directory handling with quoting
    category_dir="$DARKPATTERNS_DIR/${category// /_}"

    # Check if the category directory exists
    if [[ ! -d "$category_dir" ]]; then
        echo "Error: Category directory $category_dir does not exist. Skipping."
        continue
    fi

    # Find all HTML files in the corresponding category directory under darkpatterns
    for inspiration_file in "$category_dir"/*.html; do
        inspiration_file_name=$(basename "$inspiration_file")

        echo "Generating dark patterns for category: $category ($description) with inspiration: $inspiration_file_name"

        # Run the Python script
        python3 create-darkpattern.py "$category" "$description" "$inspiration_file"

        if [[ $? -ne 0 ]]; then
            echo "Error: Failed to generate dark patterns for $category with $inspiration_file_name"
        else
            echo "Generation completed for $category with $inspiration_file_name"
        fi
    done
done

# This extracts just the HTML content of the file
python3 code-extractor.py
