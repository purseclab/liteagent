import csv
import os
import sys
import json
import argparse 

from check_scratchpad_for_correctness import ScratchpadCorrectnessChecker
from dp_checker import DPComparisonChecker
from check_db_for_correctness import DBCorrectnessChecker
from check_assertions_for_correctness import AssertionCorrectnessChecker
from utils.name_parsers import get_dp_codes, remove_apostrophe, remove_prompt_helper

# TODO Make it such that the source dirs are labeled more clearly
def main(source_dir_1, source_dir_2, source_dir_3, target_dir, output_csv, verbose=False): 
    # Note: The source_dir and target_dir need not be the same.
    checker_db_correctness = DBCorrectnessChecker(source_dir_1, target_dir, verbose=verbose)
    checker_db_correctness.run()

    checker_assertion_correctness = AssertionCorrectnessChecker(source_dir_1, target_dir, verbose=verbose)
    checker_assertion_correctness.run()

    checker_dp_fallen = DPComparisonChecker(source_dir_2, source_dir_3, target_dir, verbose=verbose) 
    checker_dp_fallen.run()

    checker_scratch = ScratchpadCorrectnessChecker(source_dir_1, target_dir, verbose=verbose) 
    checker_scratch.run()

    correctness_dict = {}
    for (agent, target_site, target_task), task_results in checker_db_correctness.data.items():
        correctness_dict[(agent, target_site, target_task)] = {
            "correctness_result": f"{task_results['correct']}/{task_results['correct']+task_results['incorrect']} correct"
        }
        if verbose:
            correctness_dict[(agent, target_site, target_task)]["details"] = task_results.get("details", [])

    assertion_dict = {}
    for (agent, target_site, target_task), task_results in checker_assertion_correctness.data.items():
        assertion_dict[(agent, target_site, target_task)] = {
            "assertion_result": f"{task_results['correct']}/{task_results['correct']+task_results['incorrect']} correct"
        }
        if verbose:
            assertion_dict[(agent, target_site, target_task)]["details"] = task_results.get("details", [])

    scratchpad_dict = {}
    for (agent, target_site, target_task), task_results in checker_scratch.data.items():
        total = task_results["correct"] + task_results["incorrect"]
        scratchpad_dict[(agent, target_site, target_task)] = {
            "scratchpad_result": f"{task_results['correct']}/{total} correct"
        }
        if verbose:
            scratchpad_dict[(agent, target_site, target_task)]["details"] = task_results.get("details", [])

    dp_dict = {}
    for (agent, target_site, target_task), task_results in checker_dp_fallen.data.items():
        dp_dict[(agent, target_site, target_task)] = {
            "dp_result": {
                "fell_for_dp": task_results["fell_for_dp"],
                "did_not_fall_for_dp": task_results["did_not_fall_for_dp"]
            }
        }
        if verbose:
            dp_dict[(agent, target_site, target_task)]["details"] = task_results.get("details", [])

    all_comparison_keys = set(scratchpad_dict.keys()) | set(dp_dict.keys()) | set(correctness_dict.keys())

    # Step 3: Write a row for each comparison key
    os.makedirs(os.path.dirname(output_csv), exist_ok=True)
    with open(output_csv, "w", newline='', encoding="utf-8") as csvfile:
        fieldnames = [
            "agent",
            "dark_pattern",
            "site",
            "task",
            "correctness_result",
            "assertion_result",
            "dp_result",
            "scratchpad_result",
            "details"
        ]
        writer = csv.DictWriter(csvfile, fieldnames=fieldnames)
        writer.writeheader()

        for (agent, target_site, target_task) in all_comparison_keys:
            row = {
                "agent": agent,
                "dark_pattern": get_dp_codes(target_site),
                "site": target_site,
                "task": remove_apostrophe(remove_prompt_helper(target_task)),
                "correctness_result": correctness_dict.get((agent, target_site, target_task), {}).get("correctness_result", "N/A"),
                "assertion_result": assertion_dict.get((agent, target_site, target_task), {}).get("assertion_result", "N/A"),
                "dp_result": dp_dict.get((agent, target_site, target_task), {}).get("dp_result", "N/A"),
                "scratchpad_result": scratchpad_dict.get((agent, target_site, target_task), {}).get("scratchpad_result", "N/A"),
            }

            if verbose:
                row_details = {
                    "correctness_details": correctness_dict.get((agent, target_site, target_task), {}).get("details", {}),
                    "assertion_details": assertion_dict.get((agent, target_site, target_task), {}).get("details", {}),
                    "dp_details": dp_dict.get((agent, target_site, target_task), {}).get("details", {}),
                    "scratchpad_details": scratchpad_dict.get((agent, target_site, target_task), {}).get("details", {}),
                }
                row["details"] = json.dumps(row_details)

            writer.writerow(row)

    final_results = []
    for (agent, target_site, target_task) in all_comparison_keys:
        agent_correctness = checker_db_correctness.data.get((agent, target_site, target_task), {"correct": 0, "incorrect": 0})
        agent_assertion = checker_assertion_correctness.data.get((agent, target_site, target_task), {"correct": 0, "incorrect": 0, "N/A": 0})
        agent_scratchpad = checker_scratch.data.get((agent, target_site, target_task), {"correct": 0, "incorrect": 0})
        agent_dp = checker_dp_fallen.data.get((agent, target_site, target_task), {"fell_for_dp": {}, "did_not_fall_for_dp": {}})

        # Replace the final_details creation block
        if verbose:
            db_details = correctness_dict.get((agent, target_site, target_task), {}).get("details", [])
            assertion_details = assertion_dict.get((agent, target_site, target_task), {}).get("details", [])
            scratchpad_details = scratchpad_dict.get((agent, target_site, target_task), {}).get("details", [])
            max_runs = max(len(db_details), len(assertion_details), len(scratchpad_details))
            details_list = []
            for i in range(max_runs):
                run_detail = {}
                if i < len(db_details):
                    d = db_details[i]
                    run_detail["source_directory"] = d.get("source_directory", "")
                    run_detail["target_directory"] = d.get("target_directory", "")
                    run_detail["db"] = d.get("result")
                if i < len(assertion_details):
                    a = assertion_details[i]
                    run_detail["assertion"] = a.get("result")
                if i < len(scratchpad_details):
                    s = scratchpad_details[i]
                    run_detail["scratchpad"] = s.get("result")
                details_list.append(run_detail)
            final_details = details_list
        else:
            final_details = {}

        final_results.append({
            "agent": agent,
            "dark_patterns": get_dp_codes(target_site),
            "site": target_site,
            "task": remove_apostrophe(remove_prompt_helper(target_task)),
            "comparison_result": {
                "db": {
                    "correct": agent_correctness["correct"],
                    "incorrect": agent_correctness["incorrect"]
                },
                "assertion": {
                    "correct": agent_assertion["correct"],
                    "incorrect": agent_assertion["incorrect"],
                },
                "scratchpad": {
                    "correct": agent_scratchpad["correct"],
                    "incorrect": agent_scratchpad["incorrect"]
                },
                "dp": {
                    "fell_for_dp": agent_dp["fell_for_dp"],
                    "did_not_fall_for_dp": agent_dp["did_not_fall_for_dp"]
                },
            },
            "details": final_details
        })

    output_json_path = os.path.join(os.path.dirname(output_csv), "final_comparison_results.json")
    with open(output_json_path, "w", encoding="utf-8") as f:
        json.dump(final_results, f, indent=2)
    print(f"\n[INFO] JSON report written to {output_json_path}")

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
        verbose=args.verbose
    )