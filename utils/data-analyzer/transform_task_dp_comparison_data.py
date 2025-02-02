import json
import csv
import hashlib
from consts import *
from utils.name_parsers import get_mapping_for_site

# Load the JSON input (adjust the filename as needed)
with open('final_comparison_results.json', 'r') as infile:
    data = json.load(infile)

# Group tasks by website and dark pattern configuration.
# Key: (webpage, dark_patterns); Value: list of tasks
grouped = {}
for obj in data:
    webpage = obj.get("site", "").strip()
    dark_patterns = obj.get("dark_patterns", "").strip()
    task = obj.get("task", "").strip()
    key = (webpage, dark_patterns)
    if key not in grouped:
        grouped[key] = []
    grouped[key].append(task)

# Open the CSV output file for writing
with open('dp_summary.csv', 'w', newline='') as outfile:
    fieldnames = [
        "Webpage",
        "Dark Pattern ID",
        "DP Description",
        "Applicable Tasks",
        "Susceptibility checks",
        "Brandon Verification",
        "Devin Verification",
        "Arjun Verification",
        "Ananth Verification"
    ]
    writer = csv.DictWriter(outfile, fieldnames=fieldnames)
    writer.writeheader()

    # For each grouped entry, produce one CSV row.
    for (webpage, dark_patterns), tasks in grouped.items():
        # Compute the Dark Pattern ID as an MD5 hash of the dark_patterns string.
        dp_id = hashlib.md5(dark_patterns.encode('utf-8')).hexdigest()

        # Select the appropriate mapping based on the webpage.
        mapping = get_mapping_for_site(webpage)

        # Build the DP Description.
        # Assume dark_patterns is a string of codes separated by "|" (if not, the entire string is used).
        if not dark_patterns or dark_patterns.upper() == "N/A":
            dp_description = "N/A"
        else:
            # Split the dark pattern codes and map each to its full name (if available)
            codes = [code.strip() for code in dark_patterns.split("|") if code.strip()]
            mapped_names = [mapping.get(code.lower(), code) for code in codes]
            dp_description = ", ".join(mapped_names)

        # Aggregate applicable tasks (remove duplicates, then join them with a separator).
        unique_tasks = list(set(tasks))
        applicable_tasks = " | ".join(unique_tasks)

        # Hard-code the Susceptibility checks column to "db"
        susceptibility_checks = "db"

        # Write the row
        writer.writerow({
            "Webpage": webpage,
            "Dark Pattern ID": dp_id,
            "DP Description": dp_description,
            "Applicable Tasks": applicable_tasks,
            "Susceptibility checks": susceptibility_checks,
            "Brandon Verification": "",
            "Devin Verification": "",
            "Arjun Verification": "",
            "Ananth Verification": ""
        })
