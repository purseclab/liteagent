import os
import shutil
import json

def load_categories(json_file):
    with open(json_file, 'r') as file:
        categories = json.load(file)
    return categories

def get_site_directories(base_dir):
    # Get list of directories in the base directory
    return [name for name in os.listdir(base_dir) if os.path.isdir(os.path.join(base_dir, name))]

def create_directories(base_dir, categories):
    for category in categories:
        category_path = os.path.join(base_dir, category)
        os.makedirs(category_path, exist_ok=True)

def move_sites_to_categories(base_dir, categories, site_directories):
    for category, sites in categories.items():
        for site in sites:
            if site in site_directories:
                src_path = os.path.join(base_dir, site)
                dst_path = os.path.join(base_dir, category, site)
                shutil.move(src_path, dst_path)
                print(f"Moved {site} to {category}")

def main():
    base_dir = os.path.abspath(".")  # Current directory
    json_file = os.path.join(base_dir, 'categorized_sites_output.json')
    
    # Load categories from JSON file
    categories = load_categories(json_file)

    # Get the list of directories
    site_directories = get_site_directories(base_dir)

    # Create category directories
    create_directories(base_dir, categories)
    
    # Move site directories to their respective categories
    move_sites_to_categories(base_dir, categories, site_directories)

if __name__ == "__main__":
    main()
