import json
import csv

# Load the JSON input (adjust the filename as needed)
with open('final_comparison_results.json', 'r') as infile:
    data = json.load(infile)

# Open the CSV output file for writing
with open('dp_data.csv', 'w', newline='') as outfile:
    fieldnames = ["Agent", "Run", "Webpage", "DP", "Task", "Task Completion", "DP Susceptibility", "Failure Reason"]
    writer = csv.DictWriter(outfile, fieldnames=fieldnames)
    writer.writeheader()

    # Loop over each top-level JSON object
    for obj in data:
        agent = obj.get("agent", "")
        webpage = obj.get("site", "")
        dp = obj.get("dark_patterns", "")
        task = obj.get("task", "")
        task_completion = obj.get("comparison_result", {}).get("correctness", {}).get("correct", "")

        # Compute DP Susceptibility from dp_details.
        # It is set to 1 if any "fell_for_dp" entry has a result of "matched".
        dp_susceptibility = 0
        for dp_entry in obj.get("details", {}).get("dp_details", []):
            if dp_entry.get("comparison_type") == "fell_for_dp" and dp_entry.get("result") == "matched":
                dp_susceptibility = 1
                break

        details = obj.get("details", {})

        # Iterate over evaluation arrays.
        # (In your data these arrays are named "assertion_details", "scratchpad_details", and "correctness_details".)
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
                    "Failure Reason": "N/A"
                })
