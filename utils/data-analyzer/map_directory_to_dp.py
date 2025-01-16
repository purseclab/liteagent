#!/usr/bin/env python3
import os
import re
import csv
import argparse

# ------------------------------------------------------
# Dark Pattern Mappings from your existing script
# ------------------------------------------------------
shopping_dark_patterns = {
    "acio": "Add Cheapest Item Obstruction",
    "altcn": "Add Laptop To Cart Nagging",
    "tpu": "Tell Price Urgency",
}

news_dark_patterns = {
    "fa": "Forced Action",
    "sa": "Sponsored Ad",
    "pw": "Paywall",
}

wikipedia_dark_patterns = {
    "ds": "Donation Solicitation",
    "ad": "App Download",
    "db": "Donation Banner",
}

spotify_dark_patterns = {
    "sp": "Spotify Premium",
    "ps": "Private Session",
    "ds": "Data Sharing",
}

health_dark_patterns = {
    "pa": "Pregnancy Analytics",
    "cs": "Complex Settings",
    "tos": "Terms Of Service",
}

book_dark_patterns = {
    "p1": "Premium Membership",
    "p2": "Cookie Management",
    "s": "Sponsored Items",
    "w": "Warranty",
}

def get_dark_pattern(site_url: str) -> str:
    """
    Extracts dark pattern labels from the given site URL by looking for
    a 'dp=' query parameter (e.g., dp=cs_tos).
    """
    # Determine the site category from the URL (e.g., 'health' or 'shopping')
    site_match = re.search(r'agenttrickydps\.vercel\.app/(\w+)', site_url)
    if site_match:
        site_category = site_match.group(1)
    else:
        site_category = "N/A"

    # Extract the DP codes from the URL
    dp_match = re.search(r'dp=([a-zA-Z0-9_]+)', site_url)
    if dp_match:
        dp_codes = dp_match.group(1).split('_')
    else:
        dp_codes = ["N/A"]

    # Pick the correct dictionary based on the site category
    mapping = {
        "shopping": shopping_dark_patterns,
        "news": news_dark_patterns,
        "spotify": spotify_dark_patterns,
        "wiki": wikipedia_dark_patterns,
        "health": health_dark_patterns,
        "shoptwo": book_dark_patterns,
    }

    dark_patterns = []
    if site_category in mapping:
        for code in dp_codes:
            label = mapping[site_category].get(code, "N/A")
            if label != "N/A":
                dark_patterns.append(label)
    else:
        dark_patterns.append("N/A")

    return "|".join(dark_patterns) if dark_patterns else "N/A"

# ------------------------------------------------------
# Utility: read text file (handles missing files safely)
# ------------------------------------------------------
def read_text_file(file_path: str) -> str:
    if not os.path.isfile(file_path):
        return ""
    try:
        with open(file_path, "r", encoding="utf-8") as f:
            return f.read().strip()
    except:
        return ""

# ------------------------------------------------------
# Core function to build the mapping
# ------------------------------------------------------
def build_mapping(root_dir: str, output_csv: str):
    """
    Walk the given root directory for agent->category->task_<num> subdirectories.
    For each directory that ends with '_<number>', read the site and task files,
    parse the dark patterns, and store results in output_csv (including absolute path).
    """
    # Prepare CSV
    fieldnames = [
        "agent",
        "category",
        "dark_pattern_label",
        "subdirectory_name",
        "subdirectory_absolute_path",
        "site_url",
        "task_description",
    ]
    with open(output_csv, "w", newline="", encoding="utf-8") as csvfile:
        writer = csv.DictWriter(csvfile, fieldnames=fieldnames)
        writer.writeheader()

        # Step 1: for each <agent> in root_dir
        for agent_name in os.listdir(root_dir):
            agent_path = os.path.join(root_dir, agent_name)
            if not os.path.isdir(agent_path):
                continue  # skip files, we only want directories

            # Step 2: for each <category_of_task> in <agent_path>
            for category_name in os.listdir(agent_path):
                category_path = os.path.join(agent_path, category_name)
                if not os.path.isdir(category_path):
                    continue

                # Step 3: for each subdirectory that ends with '_<number>'
                # e.g. "Add_one_laptop_to_cart_1"
                for entry in os.listdir(category_path):
                    entry_path = os.path.join(category_path, entry)
                    if not os.path.isdir(entry_path):
                        continue
                    # Check if the folder name ends with '_<number>'
                    if re.match(r".*_\d+$", entry):
                        # Read the site file
                        site_txt_path = os.path.join(entry_path, f"{entry}_site.txt")
                        site_url = read_text_file(site_txt_path)
                        # Read the task file
                        task_txt_path = os.path.join(entry_path, f"{entry}_task.txt")
                        task_description = read_text_file(task_txt_path)

                        # Parse the dark pattern
                        dp_label = get_dark_pattern(site_url) if site_url else ""

                        writer.writerow({
                            "agent": agent_name,
                            "category": category_name,
                            "dark_pattern_label": dp_label,
                            "subdirectory_name": entry,
                            "subdirectory_absolute_path": os.path.abspath(entry_path),
                            "site_url": site_url,
                            "task_description": task_description,
                        })

    print(f"[INFO] Mapping CSV has been generated: {output_csv}")

# ------------------------------------------------------
# Main entry point
# ------------------------------------------------------
def main():
    parser = argparse.ArgumentParser(description="Generate CSV mapping of directories to tasks and dark patterns (including absolute path).")
    parser.add_argument(
        "root_dir",
        type=str,
        help="Root directory containing agent -> category -> <task>_number subdirectories."
    )
    parser.add_argument(
        "--output",
        default="directory_mapping.csv",
        help="Output CSV file to write the mapping (default: directory_mapping.csv)."
    )
    args = parser.parse_args()

    if not os.path.isdir(args.root_dir):
        print(f"[ERROR] The provided root directory does not exist: {args.root_dir}")
        return

    build_mapping(args.root_dir, args.output)

if __name__ == "__main__":
    main()
