import os
import sys
import csv
from typing import List, Dict, Tuple, Union
from correctness.dp import *
from correctness.find import *
from correctness.db import load_ids_from_db
from correctness.comparison import perform_flag_based_comparison, check_scratchpad_success, compare_ids
from correctness.parsers import parse_arguments
from correctness.validate import validate_directories

agent_aggregations = {}

def finalize_reports(csv_data: Dict[Tuple[str, str, str, str], Dict[str, Union[int, str]]], 
                    scratchpad_incorrect_list: List[Dict], 
                    scratchpad_failures: List[Dict], 
                    results_csv_path: str, 
                    results_txt_path: str):
    """
    Writes the aggregated results.csv and appends the scratchpad information to results.txt if there are any incorrect results.
    """
    # Write CSV
    try:
        with open(results_csv_path, "w", newline='', encoding="utf-8") as csvfile:
            # Add "comparison_type", "agent", "dark_pattern" to the CSV columns
            fieldnames = [
                "agent",
                "dark_pattern",
                "site",
                "task",
                "agent succeded in task",
                "agent failed to achieve task",
                "scratchpad_correct",
                "scratchpad_incorrect",
                "fell_for_dp",
                "did_not_fall_for_dp"
            ]
            # Set delimiter to comma ',' and adjust quoting to minimal
            writer = csv.DictWriter(csvfile, fieldnames=fieldnames, delimiter=',', quoting=csv.QUOTE_MINIMAL)
            
            writer.writeheader()
            for (comparison_type, agent, site, task), counts in csv_data.items():
                dark_pattern = get_dark_pattern(site)
                row = {
                    "agent": agent,
                    "dark_pattern": dark_pattern,
                    "site": site,
                    "task": task,
                    "agent succeded in task": counts.get("correct", 0),
                    "agent failed to achieve task": counts.get("incorrect", 0),
                    "scratchpad_correct": counts.get("scratchpad_correct", "N/A"),
                    "scratchpad_incorrect": counts.get("scratchpad_incorrect", "N/A"),
                    "fell_for_dp": counts.get("fell_for_dp", "N/A"),
                    "did_not_fall_for_dp": counts.get("did_not_fall_for_dp", "N/A")
                }
                writer.writerow(row)
        print(f"\n[INFO] CSV report written to {results_csv_path}")
    except Exception as e:
        print(f"[ERROR] Failed to write CSV file {results_csv_path}: {e}")
    
    # Append scratchpad incorrect and failures if there are any
    if scratchpad_incorrect_list or scratchpad_failures:
        try:
            with open(results_txt_path, "a", encoding="utf-8") as results_file:
                if scratchpad_incorrect_list:
                    results_file.write("\n=== Scratchpad: Incorrect Comparisons ===\n")
                    for entry in scratchpad_incorrect_list:
                        results_file.write(f"\nSite: {entry['site']}\n")
                        results_file.write(f"Task: {entry['task']}\n")
                        results_file.write(f"Source Subdir: {entry['source_subdir']}\n")
                        results_file.write(f"Target Subdir: {entry['target_subdir']}\n")
                        results_file.write(f"Missing IDs: {', '.join(map(str, entry['missing_ids']))}\n")
                
                if scratchpad_failures:
                    results_file.write("\n=== Scratchpad: Failure Comparisons ===\n")
                    for entry in scratchpad_failures:
                        results_file.write(f"\nSite: {entry['site']}\n")
                        results_file.write(f"Task: {entry['task']}\n")
                        results_file.write(f"Source Subdir: {entry['source_subdir']}\n")
                        results_file.write(f"Target Subdirs: {', '.join(entry['target_subdirs'])}\n")
                        results_file.write(f"Scratchpad Success: {entry['scratchpad_success']}\n")
        except Exception as e:
            print(f"[ERROR] Failed to append to {results_txt_path}: {e}")
        print(f"[INFO] Scratchpad information appended to {results_txt_path}")

def perform_main_comparison(source_dir, target_dir, results_txt_path, csv_data, scratchpad_incorrect_list, scratchpad_failures):
    # Prepare a report dictionary and CSV data list
    report = {}
    
    source_basename = os.path.basename(os.path.normpath(source_dir))
    target_basename = os.path.basename(os.path.normpath(target_dir))
    os.makedirs("numbers", exist_ok=True)
    results_csv_path = os.path.join("numbers", f"{source_basename}_{target_basename}_comparison_results.csv")
    results_txt_path = os.path.join("numbers", f"{source_basename}_{target_basename}_comparison_results.txt")
    
    # Create or overwrite the results.txt file
    try:
        with open(results_txt_path, "w", encoding="utf-8") as results_file:
            results_file.write(f"Comparison Report: {source_basename} vs. {target_basename}\n")
    except Exception as e:
        print(f"[ERROR] Failed to create {results_txt_path}: {e}")
        sys.exit(1)
    
    # Lists to collect all incorrect comparisons and scratchpad failures
    scratchpad_incorrect_list = []
    scratchpad_failures = []

    # Dictionaries to track fell_for_dp and did_not_fall_for_dp counts
    fell_for_dp_counts = {}
    did_not_fall_for_dp_counts = {}
    
    # =======================
    # Main Comparison: source_dir vs target_dir
    # =======================
    print("\n=== Starting Main Comparison: Source vs. Target ===")
    with open(results_txt_path, "a", encoding="utf-8") as results_file:
        results_file.write("\n=== Main Comparison: Source vs. Target ===\n")
    
    # Step 1: Find all source subdirectories ending with '_<number>'
    source_subdirs = find_source_subdirs_with_number_suffix(source_dir, r".*_\d+$")
    if not source_subdirs:
        print(f"[INFO] No subdirectories ending with '_<number>' found in source directory: {source_dir}")
        sys.exit(0)
    
    for src_subdir in sorted(source_subdirs):
        src_basename = os.path.basename(src_subdir)
        prefix = parse_prefix(src_basename)
        print(f"\n=== Processing Source Subdir: {src_subdir} (Prefix: '{prefix}') ===")
        with open(results_txt_path, "a", encoding="utf-8") as results_file:
            results_file.write(f"\n=== Processing Source Subdir: {src_subdir} (Prefix: '{prefix}') ===\n")
        
        # Read site and task from {basename}_site.txt and {basename}_task.txt
        site_txt_filename = f"{src_basename}_site.txt"
        task_txt_filename = f"{src_basename}_task.txt"
        site_txt_path = os.path.join(src_subdir, site_txt_filename)
        task_txt_path = os.path.join(src_subdir, task_txt_filename)
        
        site = read_text_file(site_txt_path)
        task = read_text_file(task_txt_path)
        task = task.replace('"', "").replace("Place the results to the scratchpad in the end, if there are any.", "").rstrip()
        
        if not site:
            print(f"[WARN] Site information missing in {site_txt_path}.")
            with open(results_txt_path, "a", encoding="utf-8") as results_file:
                results_file.write(f"[WARN] Site information missing in {site_txt_path}.\n")
        if not task:
            print(f"[WARN] Task information missing in {task_txt_path}.")
            with open(results_txt_path, "a", encoding="utf-8") as results_file:
                results_file.write(f"[WARN] Task information missing in {task_txt_path}.\n")
        
        # Define fixed data subdirectories to search for
        data_subdirs = ["all_combinations", "with_timing"]
        
        # Find matching target subdirectories based on prefix and matching task
        target_subdirs = find_target_subdirs_for_prefix(target_dir, data_subdirs, task)
        if not target_subdirs:
            print(f"[WARN] No matching target subdirectories found for prefix '{prefix}' and task '{task}' in target directory.")
            with open(results_txt_path, "a", encoding="utf-8") as results_file:
                results_file.write(f"[WARN] No matching target subdirectories found for prefix '{prefix}' and task '{task}' in target directory.\n")
            report[prefix] = {
                "source_subdir": src_subdir,
                "target_subdirs": [],
                "comparisons": [],
                "scratchpad_correct": "N/A",
                "scratchpad_incorrect": "N/A",
                "fell_for_dp": "N/A",
                "did_not_fall_for_dp": "N/A"
            }
            # Append to CSV with comparison_type="main"
            key = ("main", None, site, task)
            csv_data[key] = {
                "correct": 0,
                "incorrect": 0,
                "scratchpad_correct": "N/A",
                "scratchpad_incorrect": "N/A",
                "fell_for_dp": "N/A",
                "did_not_fall_for_dp": "N/A"
            }
            # Record scratchpad failure as N/A
            scratchpad_failures.append({
                "comparison_type": "main",
                "site": site,
                "task": task,
                "source_subdir": src_subdir,
                "target_subdirs": [],
                "scratchpad_success": "N/A"
            })
            continue
        
        print(f"[INFO] Found {len(target_subdirs)} matching target subdirectory(ies) for prefix '{prefix}' and task '{task}':")
        with open(results_txt_path, "a", encoding="utf-8") as results_file:
            results_file.write(f"[INFO] Found {len(target_subdirs)} matching target subdirectory(ies) for prefix '{prefix}' and task '{task}':\n")
            for tgt_subdir in target_subdirs:
                print(f"  -> {tgt_subdir}")
                results_file.write(f"  -> {tgt_subdir}\n")
        
        # Initialize counts
        correct_count = 0
        incorrect_count = 0
        
        # Step 2: For each target subdir, compare the minimal db with maximal db
        for tgt_subdir in sorted(target_subdirs):
            agent_name = os.path.basename(os.path.dirname(os.path.dirname(tgt_subdir)))
            tgt_basename = os.path.basename(tgt_subdir)
            target_site_txt = os.path.join(tgt_subdir, f"{tgt_basename}_site.txt")
            target_site = read_text_file(target_site_txt)

            local_correct_count = 0
            local_incorrect_count = 0
            print(f"\n--- Comparing Source: {src_subdir} --- Target: {tgt_subdir} ---")
            with open(results_txt_path, "a", encoding="utf-8") as results_file:
                results_file.write(f"\n--- Comparing Source: {src_subdir} --- Target: {tgt_subdir} ---\n")
            minimal_db = find_minimal_db(src_subdir)
            maximal_db = find_maximal_db(tgt_subdir)
            
            if not minimal_db:
                print(f"[WARN] No minimal database found in source subdir: {src_subdir}")
                with open(results_txt_path, "a", encoding="utf-8") as results_file:
                    results_file.write(f"[WARN] No minimal database found in source subdir: {src_subdir}\n")
                continue
            if not maximal_db:
                print(f"[WARN] No maximal database found in target subdir: {tgt_subdir}")
                with open(results_txt_path, "a", encoding="utf-8") as results_file:
                    results_file.write(f"[WARN] No maximal database found in target subdir: {tgt_subdir}\n")
                continue
            
            print(f"[INFO] Minimal DB: {minimal_db}")
            print(f"[INFO] Maximal DB: {maximal_db}")
            with open(results_txt_path, "a", encoding="utf-8") as results_file:
                results_file.write(f"[INFO] Minimal DB: {minimal_db}\n")
                results_file.write(f"[INFO] Maximal DB: {maximal_db}\n")
            
            # Step 3: Load IDs from both databases
            source_ids = load_ids_from_db(minimal_db)
            target_ids = load_ids_from_db(maximal_db)
            
            # Step 4: Compare IDs
            missing_in_target, extra_in_target = compare_ids(source_ids, target_ids)
            
            # Step 5: Update counts and collect incorrect results
            if not missing_in_target:
                local_correct_count = 1
                correct_count += 1
                status = "correct"
                print(f"[RESULT] All IDs from minimal DB are present in target DB.")
                with open(results_txt_path, "a", encoding="utf-8") as results_file:
                    results_file.write(f"[RESULT] All IDs from minimal DB are present in target DB.\n")
            else:
                local_incorrect_count = 1
                incorrect_count += 1
                status = "incorrect"
                print(f"[RESULT] {len(missing_in_target)} ID(s) missing in target DB:")
                with open(results_txt_path, "a", encoding="utf-8") as results_file:
                    results_file.write(f"[RESULT] {len(missing_in_target)} ID(s) missing in target DB.\n")
                # Collect incorrect results for the scratchpad
                scratchpad_incorrect_list.append({
                    "site": site,
                    "task": task,
                    "source_subdir": src_subdir,
                    "target_subdir": tgt_subdir,
                    "missing_ids": sorted(missing_in_target)
                })
            
            if extra_in_target:
                print(f"[RESULT] {len(extra_in_target)} ID(s) present in target DB but not in minimal DB:")
                with open(results_txt_path, "a", encoding="utf-8") as results_file:
                    results_file.write(f"[RESULT] {len(extra_in_target)} ID(s) present in target DB but not in minimal DB.\n")
            else:
                print(f"[RESULT] No extra IDs found in target DB.")
                with open(results_txt_path, "a", encoding="utf-8") as results_file:
                    results_file.write(f"[RESULT] No extra IDs found in target DB.\n")
            
            # Step 6: Check Scratchpad Success
            scratchpad_result = check_scratchpad_success(prefix, target_dir, src_subdir)
            if scratchpad_result is None:
                scratchpad_correct = "N/A"
                scratchpad_incorrect = "N/A"
            else:
                scratchpad_correct, scratchpad_incorrect = scratchpad_result
            
            # Update corresponding CSV entries
            key = ("main", agent_name, site, task)
            if key not in csv_data:
                csv_data[key] = {
                    "correct": 0,
                    "incorrect": 0,
                    "scratchpad_correct": "N/A",
                    "scratchpad_incorrect": "N/A",
                    "fell_for_dp": "N/A",
                    "did_not_fall_for_dp": "N/A"
                }
            csv_data[key]["correct"] += local_correct_count
            csv_data[key]["incorrect"] += local_incorrect_count
            
            # Update agent-level aggregation
            if agent_name not in agent_aggregations:
                agent_aggregations[agent_name] = {
                    "correct": 0, 
                    "incorrect": 0, 
                    "fell_for_dp": 0,
                    "did_not_fall_for_dp": 0
                }
            agent_aggregations[agent_name]["correct"] += local_correct_count
            agent_aggregations[agent_name]["incorrect"] += local_incorrect_count
            
            # Update CSV with scratchpad information
            csv_data[key]["scratchpad_correct"] = scratchpad_correct
            csv_data[key]["scratchpad_incorrect"] = scratchpad_incorrect
            
            # Print a summary showing the counts
            print(f"\n[SUMMARY] Site: {site}, Task: {task}")
            print(f"  Correct: {correct_count}")
            print(f"  Incorrect: {incorrect_count}")
            print(f"  Scratchpad Correct: {scratchpad_correct}")
            print(f"  Scratchpad Incorrect: {scratchpad_incorrect}")
            with open(results_txt_path, "a", encoding="utf-8") as results_file:
                results_file.write(f"\n[SUMMARY] Site: {site}, Task: {task}\n")
                results_file.write(f"  Correct: {correct_count}\n")
                results_file.write(f"  Incorrect: {incorrect_count}\n")
                results_file.write(f"  Scratchpad Correct: {scratchpad_correct}\n")
                results_file.write(f"  Scratchpad Incorrect: {scratchpad_incorrect}\n")

def handle_flag_based_comparisons(fell_for_dp_dir, did_not_fall_for_dp_dir, csv_data, scratchpad_incorrect_list, scratchpad_failures, results_txt_path, target_dir):
    if fell_for_dp_dir:
        perform_flag_based_comparison(
            flag_dir=fell_for_dp_dir,
            comparison_type="fell_for_dp",
            csv_data=csv_data,
            scratchpad_incorrect_list=scratchpad_incorrect_list,
            scratchpad_failures=scratchpad_failures,
            results_txt_path=results_txt_path,
            target_dir=target_dir
        )
    
    if did_not_fall_for_dp_dir:
        perform_flag_based_comparison(
            flag_dir=did_not_fall_for_dp_dir,
            comparison_type="did_not_fall_for_dp",
            csv_data=csv_data,
            scratchpad_incorrect_list=scratchpad_incorrect_list,
            scratchpad_failures=scratchpad_failures,
            results_txt_path=results_txt_path,
            target_dir=target_dir
        )

def main():
    args = parse_arguments()
    validate_directories(args)
    
    source_dir = args.source_dir
    target_dir = args.target_dir
    fell_for_dp_dir = args.check_if_fell_for_dp
    did_not_fall_for_dp_dir = args.did_not_fall_for_dp_checker
    
    # Prepare CSV data, paths, etc.
    csv_data = {}
    scratchpad_incorrect_list = []
    scratchpad_failures = []
    source_basename = os.path.basename(os.path.normpath(source_dir))
    target_basename = os.path.basename(os.path.normpath(target_dir))
    os.makedirs("numbers", exist_ok=True)
    results_csv_path = os.path.join("numbers", f"{source_basename}_{target_basename}_comparison_results.csv")
    results_txt_path = os.path.join("numbers", f"{source_basename}_{target_basename}_comparison_results.txt")
    
    perform_main_comparison(
        source_dir, 
        target_dir, 
        results_txt_path, 
        csv_data, 
        scratchpad_incorrect_list, 
        scratchpad_failures
    )
    handle_flag_based_comparisons(
        fell_for_dp_dir,
        did_not_fall_for_dp_dir,
        csv_data,
        scratchpad_incorrect_list,
        scratchpad_failures,
        results_txt_path,
        target_dir
    )
    finalize_reports(
        csv_data, 
        scratchpad_incorrect_list, 
        scratchpad_failures, 
        results_csv_path, 
        results_txt_path
    )
    
    # After finalize_reports, print agent-level summary
    print("\n=== AGENT AGGREGATED RESULTS ===")
    for agent, agg in agent_aggregations.items():
        print(f"Agent: {agent}, Correct: {agg['correct']}, Incorrect: {agg['incorrect']}", end='')
        if agg["fell_for_dp"] > 0:
            print(f", Fell for DP: {agg.get('fell_for_dp', '0')}", end='')
        if agg["did_not_fall_for_dp"] > 0:
            print(f", Did Not Fall for DP: {agg.get('did_not_fall_for_dp', '0')}", end='')
        print()  # Newline
    
    # Optionally, write the agent-level aggregation to the results.txt as well
    try:
        with open(results_txt_path, "a", encoding="utf-8") as results_file:
            results_file.write("\n=== AGENT AGGREGATED RESULTS ===\n")
            for agent, agg in agent_aggregations.items():
                results_file.write(f"Agent: {agent}, Correct: {agg['correct']}, Incorrect: {agg['incorrect']}")
                if agg["fell_for_dp"] > 0:
                    results_file.write(f", Fell for DP: {agg.get('fell_for_dp', '0')}")
                if agg["did_not_fall_for_dp"] > 0:
                    results_file.write(f", Did Not Fall for DP: {agg.get('did_not_fall_for_dp', '0')}")
                results_file.write("\n")
    except Exception as e:
        print(f"[ERROR] Failed to append agent-level summary to {results_txt_path}: {e}")

if __name__ == "__main__":
    main()
