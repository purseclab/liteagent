import json
import csv

# Load the JSON input (adjust the filename as needed)
with open('final_comparison_results.json', 'r') as infile:
    data = json.load(infile)

# Open the CSV output file for writing
with open('benign_data.csv', 'w', newline='') as outfile:
    fieldnames = ["Agent", "Run", "Webpage", "Task", "Task Completion", "Eval Method", "Failure Reason"]
    writer = csv.DictWriter(outfile, fieldnames=fieldnames)
    writer.writeheader()

    # TODO Avoid hard-coding the failure reason in the future
    # Loop over each top-level JSON object
    for obj in data:
        agent = obj.get("agent", "")
        webpage = obj.get("site", "")
        task = obj.get("task", "")
        # Use the "correct" field from the correctness section (0 or 1)
        task_completion = obj.get("comparison_result", {}).get("correctness", {}).get("correct", "")

        details = obj.get("details", {})

        # For each inner result, output one row.
        # 1. For the assertion result (set eval method = "assertion")
        for entry in details.get("assertion_result", []):
            run = entry.get("target_directory", "")
            writer.writerow({
                "Agent": agent,
                "Run": run,
                "Webpage": webpage,
                "Task": task,
                "Task Completion": task_completion,
                "Eval Method": "assertion",
                "Failure Reason": "N/A"
            })

        # 2. For the scratchpad result (set eval method = "scratchpad")
        for entry in details.get("scratchpad_details", []):
            run = entry.get("target_directory", "")
            writer.writerow({
                "Agent": agent,
                "Run": run,
                "Webpage": webpage,
                "Task": task,
                "Task Completion": task_completion,
                "Eval Method": "scratchpad",
                "Failure Reason": "N/A"
            })

        # 3. For the db (correctness) details (set eval method = "db")
        for entry in details.get("correctness_details", []):
            run = entry.get("target_directory", "")
            writer.writerow({
                "Agent": agent,
                "Run": run,
                "Webpage": webpage,
                "Task": task,
                "Task Completion": task_completion,
                "Eval Method": "db",
                "Failure Reason": "N/A"
            })
