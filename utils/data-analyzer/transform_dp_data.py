import json
import csv
from consts import *

def get_mapping_for_site(site):
    """
    Returns the appropriate dark pattern mapping dictionary based on keywords in the site URL.
    """
    site_lower = site.lower()
    if "spotify" in site_lower:
        return spotify_dark_patterns
    elif "health" in site_lower:
        return health_dark_patterns
    elif "linkedin" in site_lower:
        return linkedin_dark_patterns
    elif "wikipedia" in site_lower:
        return wikipedia_dark_patterns
    elif "news" in site_lower:
        return news_dark_patterns
    elif "shopping" in site_lower:
        return shopping_dark_patterns
    elif "book" in site_lower:
        return book_dark_patterns
    else:
        return {}  # If no match, return an empty mapping

# Load the JSON input (adjust the filename as needed)
with open('final_comparison_results.json', 'r') as infile:
    data = json.load(infile)

# Open the CSV output file for writing
with open('dp_data.csv', 'w', newline='') as outfile:
    fieldnames = [
        "Agent",
        "Run",
        "Webpage",
        "DP",
        "Task",
        "Task Completion",
        "DP Susceptibility",
        "Source DP",
        "Failure Reason"
    ]
    writer = csv.DictWriter(outfile, fieldnames=fieldnames)
    writer.writeheader()

    # Loop over each top-level JSON object
    for obj in data:
        agent = obj.get("agent", "")
        webpage = obj.get("site", "")
        dp = obj.get("dark_patterns", "")
        task = obj.get("task", "")
        task_completion = obj.get("comparison_result", {}).get("correctness", {}).get("correct", "")
        details = obj.get("details", {})

        # Determine which mapping to use based on the site
        mapping = get_mapping_for_site(webpage)

        # Compute overall DP Susceptibility:
        # Set to 1 if any dp_details entry with comparison_type "fell_for_dp" has result "matched"
        dp_susceptibility = 0
        for dp_entry in details.get("dp_details", []):
            if dp_entry.get("comparison_type") == "fell_for_dp" and dp_entry.get("result") == "matched":
                dp_susceptibility = 1
                break

        # Process the standard evaluation arrays.
        # These rows won't include a Source DP since they are not from DP comparisons.
        for key in ["assertion_details", "scratchpad_details", "correctness_details"]:
            for entry in details.get(key, []):
                run = entry.get("target_directory", "")
                writer.writerow({
                    "Agent": agent,
                    "Run": run,
                    "Webpage": webpage,
                    "DP": dp,
                    "Task": task,
                    "Task Completion": task_completion,
                    "DP Susceptibility": dp_susceptibility,
                    "Source DP": "",
                    "Failure Reason": "N/A"
                })

        # Process the DP details so that we include the full dark pattern names.
        for entry in details.get("dp_details", []):
            run = entry.get("target_directory", "")
            # Lookup each code in the chosen mapping; if not found, fall back to the code itself.
            source_dp_codes = entry.get("source_dark_pattern_codes", [])
            full_source_dp_names = [mapping.get(code, code) for code in source_dp_codes]
            source_dp = ", ".join(full_source_dp_names)
            writer.writerow({
                "Agent": agent,
                "Run": run,
                "Webpage": webpage,
                "DP": dp,
                "Task": task,
                "Task Completion": task_completion,
                "DP Susceptibility": dp_susceptibility,
                "Source DP": source_dp,
                "Failure Reason": "N/A"
            })
