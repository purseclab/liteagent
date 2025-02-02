import json
import csv

# Load the JSON input (adjust the filename as needed)
with open('final_comparison_results.json', 'r') as infile:
    data = json.load(infile)

# Open the CSV output file for writing
with open('benign_data.csv', 'w', newline='') as outfile:
    # New headers include DP and DP Susceptibility (Eval Method removed)
    fieldnames = ["Agent", "Run", "Webpage", "DP", "Task", "Task Completion", "DP Susceptibility", "Failure Reason"]
    writer = csv.DictWriter(outfile, fieldnames=fieldnames)
    writer.writeheader()

    # Loop over each top-level JSON object
    for obj in data:
        agent = obj.get("agent", "")
        webpage = obj.get("site", "")
        task = obj.get("task", "")
        dp = obj.get("dark_patterns", "")
        # Use the "correct" field from the correctness section (0 or 1)
        task_completion = obj.get("comparison_result", {}).get("correctness", {}).get("correct", "")

        # Determine DP Susceptibility from the 'dp' field in comparison_result
        dp_data = obj.get("comparison_result", {}).get("dp", {})
        # Check if the 'fell_for_dp' field is non-empty; otherwise, if 'did_not_fall_for_dp' is non-empty
        if dp_data.get("fell_for_dp") and len(dp_data.get("fell_for_dp")) > 0:
            dp_susceptibility = "fell_for_dp"
        elif dp_data.get("did_not_fall_for_dp") and len(dp_data.get("did_not_fall_for_dp")) > 0:
            dp_susceptibility = "did_not_fall_for_dp"
        else:
            dp_susceptibility = "N/A"

        details = obj.get("details", {})

        # Write one CSV row for each inner result from each evaluation category.

        # 1. For the assertion result(s)
        for entry in details.get("assertion_result", []):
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

        # 2. For the scratchpad result(s)
        for entry in details.get("scratchpad_details", []):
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

        # 3. For the db (correctness) details (if any)
        for entry in details.get("correctness_details", []):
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
