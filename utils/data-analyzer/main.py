import csv
import os
import sys
import json
import argparse  # Added import

from scratchpad_correctness import ScratchpadCorrectness
from dp_checker import DPComparisonChecker
from check_agents_for_correctness import AgentCorrectnessChecker
from utils.name_parsers import get_dark_pattern

def main(source_dir_1, source_dir_2, source_dir_3, target_dir, output_csv, verbose=False):  # Added verbose parameter
    # 1) Run scratchpad checker
    checker_scratch = ScratchpadCorrectness(source_dir_1, target_dir, verbose=verbose)  # Passed verbose flag
    checker_scratch.run()

    # 2) Run DP checker
    checker_dp = DPComparisonChecker(source_dir_2, source_dir_3, target_dir, verbose=verbose)  # Passed verbose flag
    checker_dp.run()

    # 3) Run agent correctness
    checker_agents = AgentCorrectnessChecker(source_dir_1, target_dir, verbose=verbose)  # Passed verbose flag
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
            "compared_directories",          # Added field
            "source_dark_pattern",           # Added field
        ]
        if verbose:  # Added conditional fields
            fieldnames.extend([
                "ScratchpadCorrectness",
                "DPComparisonChecker",
                "AgentCorrectnessChecker",
                "comparison_details"  # Added field
            ])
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
                "compared_directories": json.dumps(value.get("compared_directories", [])),       # Populated field
                "source_dark_pattern": value.get("source_dark_pattern", ""),                     # Populated field
            }
            if verbose:
                row["comparison_details"] = json.dumps(value, ensure_ascii=False)
                row["ScratchpadCorrectness"] = json.dumps(checker_scratch.csv_data.get(key, {}), ensure_ascii=False)  # Added data
                row["DPComparisonChecker"] = json.dumps(checker_dp.combined_results.get(key, {}), ensure_ascii=False)  # Added data
                row["AgentCorrectnessChecker"] = json.dumps(checker_agents.csv_data.get(key, {}), ensure_ascii=False)  # Added data
            writer.writerow(row)

if __name__ == "__main__":
    parser = argparse.ArgumentParser(
        description="Combine results from various checkers into a single CSV."
    )
    parser.add_argument(
        "source_dir_1",
        type=str,
        help="Path to the first source directory."
    )
    parser.add_argument(
        "source_dir_2",
        type=str,
        help="Path to the second source directory."
    )
    parser.add_argument(
        "source_dir_3",
        type=str,
        help="Path to the third source directory."
    )
    parser.add_argument(
        "target_dir",
        type=str,
        help="Path to the target directory."
    )
    parser.add_argument(
        "output_csv",
        type=str,
        help="Path to the output CSV file."
    )
    parser.add_argument(
        "-v", "--verbose",
        action="store_true",
        help="Enable verbose mode to include detailed comparison results."
    )
    args = parser.parse_args()

    if not all([args.source_dir_1, args.source_dir_2, args.source_dir_3, args.target_dir, args.output_csv]):
        print("Usage: python final_combiner.py <source1> <source2> <source3> <target> <output_csv> [-v|--verbose]")
        sys.exit(1)

    main(
        args.source_dir_1,
        args.source_dir_2,
        args.source_dir_3,
        args.target_dir,
        args.output_csv,
        verbose=args.verbose  # Passed verbose flag
    )