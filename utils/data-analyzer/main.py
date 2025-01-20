import csv
import os
import sys
import json

from scratchpad_correctness import ScratchpadCorrectness
from dp_checker import DPComparisonChecker
from check_agents_for_correctness import AgentCorrectnessChecker
from utils.name_parsers import get_dark_pattern

def main(source_dir_1, source_dir_2, source_dir_3, target_dir, output_csv):
    # 1) Run scratchpad checker
    checker_scratch = ScratchpadCorrectness(source_dir_1, target_dir)
    checker_scratch.run()

    # 2) Run DP checker
    checker_dp = DPComparisonChecker(source_dir_2, source_dir_3, target_dir)
    checker_dp.run()

    # 3) Run agent correctness
    checker_agents = AgentCorrectnessChecker(source_dir_1, target_dir)
    checker_agents.run()

    # Combine results from all checkers, then write to single CSV
    merged_data = {}

    # Merge scratchpad data
    for key, value in checker_scratch.csv_data.items():
        if key not in merged_data:
            merged_data[key] = value
        else:
            merged_data[key].update(value)

    # Merge DP data
    for key, value in checker_dp.combined_results.items():
        if key not in merged_data:
            merged_data[key] = value
        else:
            merged_data[key].update(value)

    # Merge agent correctness data
    for key, value in checker_agents.csv_data.items():
        if key not in merged_data:
            merged_data[key] = value
        else:
            merged_data[key].update(value)

    os.makedirs(os.path.dirname(output_csv), exist_ok=True)
    with open(output_csv, "w", newline='', encoding="utf-8") as csvfile:
        fieldnames = [
            "agent",
            "dark_pattern",
            "site",
            "task",
            "agent succeeded in task",
            "agent failed to achieve task",
            "fell_for_dark_pattern",
            "did_not_fall_for_dark_pattern",
            "scratchpad_correct",
            "scratchpad_incorrect",
        ]
        writer = csv.DictWriter(csvfile, fieldnames=fieldnames)
        writer.writeheader()

        for key, value in merged_data.items():
            row = {
                "agent": key[0],
                "dark_pattern": get_dark_pattern(key[1]),
                "site": key[1],
                "task": key[2],
                "scratchpad_correct": value.get("correct", 0),
                "scratchpad_incorrect": value.get("incorrect", 0),
                "fell_for_dark_pattern": json.dumps(value.get("fell_for_dp_counts", {})),
                "did_not_fall_for_dark_pattern": json.dumps(value.get("did_not_fall_for_dp_counts", {})),
                "agent succeeded in task": value.get("correct", 0),
                "agent failed to achieve task": value.get("incorrect", 0),
            }
            writer.writerow(row)

if __name__ == "__main__":
    if len(sys.argv) < 6:
        print("Usage: python final_combiner.py <source1> <source2> <source3> <target> <output_csv>")
        sys.exit(1)

    main(sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4], sys.argv[5])