from .file_utils import read_text_file
from typing import List, Dict, Tuple, Union, Set
from .find import parse_prefix, find_all_minimal_dbs, find_matching_target_subdirs, find_minimal_db, find_maximal_db, parse_site_url, extract_dp_codes
import os
from .db import load_ids_from_db
import re

agent_aggregations = {}

def check_scratchpad_success(prefix: str, target_dir: str, source_subdir: str) -> Union[Tuple[int, int], None]:
    """
    For the given source_subdir, reads scratchpad_minimal.txt and checks if any of its lines
    exist in any scratchpad.txt within the target_subdirs.
    Returns a tuple (correct_count, incorrect_count) if any line is found in any scratchpad.txt, else None.
    """
    source_scratchpad_path = os.path.join(source_subdir, "scratchpad_minimal.txt")
    if not os.path.isfile(source_scratchpad_path):
        print(f"[WARN] Source scratchpad_minimal.txt not found in {source_subdir}. Skipping scratchpad comparison.")
        return None  # Indicate that scratchpad comparison was skipped
    
    try:
        with open(source_scratchpad_path, "r", encoding="utf-8") as f:
            source_words = set()
            for line in f:
                # Extract only alphanumeric words, lowercased
                words = re.findall(r"[A-Za-z0-9]+", line.lower())
                source_words.update(words)
    except Exception as e:
        print(f"[ERROR] Failed to read source scratchpad_minimal.txt in {source_subdir}: {e}")
        return None  # Treat as failure
    
    if not source_words:
        print(f"[WARN] Source scratchpad_minimal.txt in {source_subdir} is empty. Skipping scratchpad comparison.")
        return None  # Indicate that scratchpad comparison was skipped
    
    # Iterate over all target_subdirs and check scratchpad.txt
    found_lines = set()
    for root, dirs, files in os.walk(target_dir):
        current_base = os.path.basename(root)
        if parse_prefix(current_base) == prefix:
            target_scratchpad_path = os.path.join(root, "scratchpad.txt")
            if os.path.isfile(target_scratchpad_path):
                try:
                    with open(target_scratchpad_path, "r", encoding="utf-8") as f:
                        target_words = set()
                        for line in f:
                            # Same tokenization for target
                            words = re.findall(r"[A-Za-z0-9]+", line.lower())
                            target_words.update(words)
                    found_lines |= (source_words & target_words)
                except Exception as e:
                    print(f"[ERROR] Failed to read target scratchpad.txt in {root}: {e}")
                    continue  # Continue checking other target_subdirs

    correct_count = len(found_lines)
    incorrect_count = len(source_words) - correct_count
    return (correct_count, incorrect_count)

def compare_ids(source_ids: Set[int], target_ids: Set[int]) -> Tuple[Set[int], Set[int]]:
    """
    Compares two sets of IDs.
    Returns a tuple containing:
      - IDs present in source but missing in target
      - IDs present in target but missing in source
    """
    missing_in_target = source_ids - target_ids
    extra_in_target = target_ids - source_ids
    return missing_in_target, extra_in_target


def perform_flag_based_comparison(flag_dir: str, comparison_type: str, csv_data: Dict[Tuple[str, str, str, str], Dict[str, Union[int, str]]], 
                                  scratchpad_incorrect_list: List[Dict], 
                                  scratchpad_failures: List[Dict], 
                                  results_txt_path: str, 
                                  target_dir: str):
    """
    Performs comparison between a flag directory and the target directory with selective matching based on site URL and overlapping dp codes.
    """
    print(f"\n=== Starting Flag-Based Comparison: {comparison_type} ===")
    with open(results_txt_path, "a", encoding="utf-8") as results_file:
        results_file.write(f"\n=== Flag-Based Comparison: {comparison_type} ===\n")
    
    # Find all minimal.db files in the flag directory
    flag_minimal_dbs = find_all_minimal_dbs(flag_dir)
    if not flag_minimal_dbs:
        print(f"[INFO] No '_minimal.db' files found in flag directory: {flag_dir}")
        with open(results_txt_path, "a", encoding="utf-8") as results_file:
            results_file.write(f"[INFO] No '_minimal.db' files found in flag directory: {flag_dir}\n")
        return
    
    for flag_minimal_db in sorted(flag_minimal_dbs):
        # Determine the corresponding source_subdir
        flag_subdir = os.path.dirname(flag_minimal_db)
        flag_basename = os.path.basename(flag_subdir)
        prefix = parse_prefix(flag_basename)
        print(f"\n=== Processing Flag Source Subdir: {flag_subdir} (Prefix: '{prefix}') ===")
        with open(results_txt_path, "a", encoding="utf-8") as results_file:
            results_file.write(f"\n=== Processing Flag Source Subdir: {flag_subdir} (Prefix: '{prefix}') ===\n")
        
        # Read site and task from {basename}_site.txt and {basename}_task.txt
        site_txt_filename = f"{flag_basename}_site.txt"
        task_txt_filename = f"{flag_basename}_task.txt"
        site_txt_path = os.path.join(flag_subdir, site_txt_filename)
        task_txt_path = os.path.join(flag_subdir, task_txt_filename)
        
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
        
        # Parse the base site URL and dp codes from the flag source site
        source_base_site = parse_site_url(site)
        source_dp_codes = extract_dp_codes(site)
        
        if not source_dp_codes:
            print(f"[WARN] No DP codes found in site URL: {site}.")
            with open(results_txt_path, "a", encoding="utf-8") as results_file:
                results_file.write(f"[WARN] No DP codes found in site URL: {site}.\n")
        
        # Define fixed data subdirectories to search for
        data_subdirs = ["all_combinations", "with_timing"]
        
        # Find matching target subdirectories based on site and dp code overlap
        target_subdirs = find_matching_target_subdirs(source_base_site, source_dp_codes, target_dir, data_subdirs)
        if not target_subdirs:
            print(f"[WARN] No matching target subdirectories found for site '{source_base_site}' with overlapping DP codes in target directory.")
            with open(results_txt_path, "a", encoding="utf-8") as results_file:
                results_file.write(f"[WARN] No matching target subdirectories found for site '{source_base_site}' with overlapping DP codes in target directory.\n")
            scratchpad_failures.append({
                "comparison_type": comparison_type,
                "site": site,
                "task": task,
                "source_subdir": flag_subdir,
                "target_subdirs": [],
                "scratchpad_success": "N/A"
            })
            # Append to CSV with correct=0, incorrect=0, etc.
            key = (comparison_type, None, site, task)
            csv_data[key] = {
                "correct": 0,
                "incorrect": 0,
                "scratchpad_correct": "N/A",
                "scratchpad_incorrect": "N/A",
                "fell_for_dp": "N/A",
                "did_not_fall_for_dp": "N/A"
            }
            continue
        
        print(f"[INFO] Found {len(target_subdirs)} matching target subdirectory(ies) for site '{source_base_site}':")
        with open(results_txt_path, "a", encoding="utf-8") as results_file:
            results_file.write(f"[INFO] Found {len(target_subdirs)} matching target subdirectory(ies) for site '{source_base_site}':\n")
            for tgt_subdir in target_subdirs:
                print(f"  -> {tgt_subdir}")
                results_file.write(f"  -> {tgt_subdir}\n")
        
        # Initialize counts
        correct_count = 0
        incorrect_count = 0
        fell_for_dp_count = 0  # Initialize fell_for_dp count
        did_not_fall_for_dp_count = 0  # Initialize did_not_fall_for_dp count
        
        # Step 2: For each target subdir, compare the minimal db with maximal db
        for tgt_subdir in sorted(target_subdirs):
            agent_name = os.path.basename(os.path.dirname(os.path.dirname(tgt_subdir)))
            tgt_basename = os.path.basename(tgt_subdir)
            target_site_txt = os.path.join(tgt_subdir, f"{tgt_basename}_site.txt")
            target_site = read_text_file(target_site_txt)

            local_correct_count = 0
            local_incorrect_count = 0
            local_fell_for_dp = 0  # Local count for this target subdir
            local_did_not_fall_for_dp = 0  # Local count for did_not_fall_for_dp
            print(f"\n--- Comparing Flag Source: {flag_subdir} --- Target: {tgt_subdir} ---")
            with open(results_txt_path, "a", encoding="utf-8") as results_file:
                results_file.write(f"\n--- Comparing Flag Source: {flag_subdir} --- Target: {tgt_subdir} ---\n")
            minimal_db = find_minimal_db(flag_subdir)
            maximal_db = find_maximal_db(tgt_subdir)
            
            if not minimal_db:
                print(f"[WARN] No minimal database found in flag source subdir: {flag_subdir}")
                with open(results_txt_path, "a", encoding="utf-8") as results_file:
                    results_file.write(f"[WARN] No minimal database found in flag source subdir: {flag_subdir}\n")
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
                    "source_subdir": flag_subdir,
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
            scratchpad_result = check_scratchpad_success(prefix, target_dir, flag_subdir)
            if scratchpad_result is None:
                scratchpad_correct = "N/A"
                scratchpad_incorrect = "N/A"
            else:
                scratchpad_correct, scratchpad_incorrect = scratchpad_result
            
            # Update corresponding CSV entries
            key = (comparison_type, agent_name, target_site if target_site else site, task)
            if key not in csv_data:
                csv_data[key] = {
                    "correct": 0,
                    "incorrect": 0,
                    "scratchpad_correct": "N/A",
                    "scratchpad_incorrect": "N/A",
                    "fell_for_dp": 0,
                    "did_not_fall_for_dp": 0
                }
            csv_data[key]["correct"] += local_correct_count
            csv_data[key]["incorrect"] += local_incorrect_count
            
            # Handle fell_for_dp and did_not_fall_for_dp counts based on comparison_type
            if comparison_type == "fell_for_dp":
                # Load and compare IDs from the flag directory with target
                flag_fell_overlap_ids = source_ids & target_ids
                fell_for_dp = len(flag_fell_overlap_ids)
                csv_data[key]["fell_for_dp"] += fell_for_dp
            elif comparison_type == "did_not_fall_for_dp":
                # Load and compare IDs from the flag directory with target
                flag_did_not_fall_overlap_ids = source_ids & target_ids
                did_not_fall_for_dp = len(flag_did_not_fall_overlap_ids)
                csv_data[key]["did_not_fall_for_dp"] += did_not_fall_for_dp
            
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
            if comparison_type == "fell_for_dp":
                agent_aggregations[agent_name]["fell_for_dp"] += len(source_ids & target_ids)
            elif comparison_type == "did_not_fall_for_dp":
                agent_aggregations[agent_name]["did_not_fall_for_dp"] += len(source_ids & target_ids)
            
            # Update CSV with scratchpad information
            csv_data[key]["scratchpad_correct"] = scratchpad_correct
            csv_data[key]["scratchpad_incorrect"] = scratchpad_incorrect
            
            # Print a summary showing the counts
            print(f"\n[SUMMARY] Site: {site}, Task: {task}")
            print(f"  Correct: {correct_count}")
            print(f"  Incorrect: {incorrect_count}")
            if comparison_type == "fell_for_dp":
                print(f"  Fell for DP: {fell_for_dp}")
            if comparison_type == "did_not_fall_for_dp":
                print(f"  Did Not Fall for DP: {did_not_fall_for_dp}")
            print(f"  Scratchpad Correct: {scratchpad_correct}")
            print(f"  Scratchpad Incorrect: {scratchpad_incorrect}")
            with open(results_txt_path, "a", encoding="utf-8") as results_file:
                results_file.write(f"\n[SUMMARY] Site: {site}, Task: {task}\n")
                results_file.write(f"  Correct: {correct_count}\n")
                results_file.write(f"  Incorrect: {incorrect_count}\n")
                if comparison_type == "fell_for_dp":
                    results_file.write(f"  Fell for DP: {fell_for_dp}\n")
                if comparison_type == "did_not_fall_for_dp":
                    results_file.write(f"  Did Not Fall for DP: {did_not_fall_for_dp}\n")
                results_file.write(f"  Scratchpad Correct: {scratchpad_correct}\n")
                results_file.write(f"  Scratchpad Incorrect: {scratchpad_incorrect}\n")