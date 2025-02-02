import json
import csv
import hashlib

# Load the JSON input (adjust the filename as needed)
with open('final_comparison_results.json', 'r') as infile:
    data = json.load(infile)

# Open the CSV output file for writing (you can name the file as desired)
with open('verification_summary.csv', 'w', newline='') as outfile:
    fieldnames = [
        "Webpage",
        "Task ID",
        "Task Description",
        "Checks for correctness",
        "Brandon Verification",
        "Devin Verification",
        "Arjun Verification",
        "Ananth Verification"
    ]
    writer = csv.DictWriter(outfile, fieldnames=fieldnames)
    writer.writeheader()

    # Loop over each top-level JSON object (each task)
    for obj in data:
        webpage = obj.get("site", "")
        task = obj.get("task", "")
        # Compute the Task ID as an MD5 hash of the task description
        task_id = hashlib.md5(task.encode('utf-8')).hexdigest()

        details = obj.get("details", {})

        # Determine which correctness checks were performed by checking if the corresponding arrays are nonempty.
        checks = []
        if details.get("assertion_details", []):
            checks.append("assertion")
        if details.get("scratchpad_details", []):
            checks.append("scratchpad")
        if details.get("correctness_details", []):
            checks.append("db")
        checks_for_correctness = ", ".join(checks)

        # Write one row per task.
        writer.writerow({
            "Webpage": webpage,
            "Task ID": task_id,
            "Task Description": task,
            "Checks for correctness": checks_for_correctness,
            "Brandon Verification": "",
            "Devin Verification": "",
            "Arjun Verification": "",
            "Ananth Verification": ""
        })
