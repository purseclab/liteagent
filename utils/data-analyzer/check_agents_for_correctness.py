import os
import re
import sys
import sqlite3
import argparse
import csv
from typing import List, Dict, Set, Tuple

def find_source_subdirs_ending_in_1(root: str, suffix: str = "_1") -> List[str]:
    """
    Recursively walk 'root' and return a list of full paths to directories 
    whose basename ends with `suffix` (e.g., '_1').

    Example: 
      If we have /root/some_run_type/Add_one_laptop_to_cart_1, 
      this function returns ['/root/some_run_type/Add_one_laptop_to_cart_1'].
    """
    results = []
    for dirpath, dirnames, filenames in os.walk(root):
        base = os.path.basename(dirpath)
        if base.endswith(suffix):
            results.append(dirpath)
    return results

def parse_prefix(dir_name: str) -> str:
    """
    Extract the prefix from a directory name ending with '_<number>'.
    E.g., "Add_one_laptop_to_cart_1" -> "Add_one_laptop_to_cart".
    """
    pattern = r"^(.*)_[0-9]+$"
    match = re.match(pattern, dir_name)
    if match:
        return match.group(1)
    return dir_name

def find_target_subdirs_for_prefix(root: str, prefix: str) -> List[str]:
    """
    Recursively walk 'root' and find all subdirectories whose basename matches `prefix_\d+`,
    e.g., 'Add_one_laptop_to_cart_2', 'Add_one_laptop_to_cart_3', etc.
    Returns a list of full paths.
    """
    results = []
    pattern = rf"^{re.escape(prefix)}_[0-9]+$"
    for dirpath, dirnames, filenames in os.walk(root):
        base = os.path.basename(dirpath)
        if re.match(pattern, base):
            results.append(dirpath)
    return results

def find_minimal_db(subdir_path: str) -> str:
    """
    Finds the minimal db in the given subdirectory.
    Assumes minimal dbs have filenames ending with '_minimal.db'.
    Returns the full path to the minimal db or None if not found.
    """
    for filename in os.listdir(subdir_path):
        if filename.endswith("_minimal.db"):
            return os.path.join(subdir_path, filename)
    return None

def find_maximal_db(subdir_path: str) -> str:
    """
    Finds the maximal db in the given subdirectory.
    Assumes maximal dbs have filenames ending with '.db' but not '_minimal.db'.
    Returns the full path to the maximal db or None if not found.
    """
    for filename in os.listdir(subdir_path):
        if filename.endswith(".db") and not filename.endswith("_minimal.db"):
            return os.path.join(subdir_path, filename)
    return None

def load_ids_from_db(db_path: str) -> Set[int]:
    """
    Connects to the SQLite database at db_path and retrieves all unique 'id's.
    Assumes the table has an 'id' column.
    Returns a set of 'id's.
    """
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    # Get the first user-defined table
    cursor.execute("""
        SELECT name
        FROM sqlite_master
        WHERE type='table'
          AND name NOT LIKE 'sqlite_%'
        ORDER BY name
        LIMIT 1
    """)
    row = cursor.fetchone()
    if not row:
        print(f"[WARN] No user-defined tables found in {db_path}.")
        conn.close()
        return set()
    
    table_name = row[0]
    
    try:
        cursor.execute(f"SELECT id FROM \"{table_name}\"")
        rows = cursor.fetchall()
        ids = set(row[0] for row in rows)
    except sqlite3.Error as e:
        print(f"[ERROR] Failed to retrieve 'id's from table '{table_name}' in {db_path}: {e}")
        ids = set()
    
    conn.close()
    return ids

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

def read_text_file(file_path: str) -> str:
    """
    Reads the content of a text file and returns it as a string.
    Returns an empty string if the file does not exist or is empty.
    """
    if not os.path.isfile(file_path):
        print(f"[WARN] File not found: {file_path}")
        return ""
    try:
        with open(file_path, "r", encoding="utf-8") as f:
            content = f.read().strip()
            return content
    except Exception as e:
        print(f"[ERROR] Failed to read file {file_path}: {e}")
        return ""

def main():
    parser = argparse.ArgumentParser(
        description="Compare minimal databases in source directory against maximal databases in target directory."
    )
    parser.add_argument(
        "source_dir",
        type=str,
        help="Path to the source directory containing minimal '.db' files within subdirectories ending with '_1'."
    )
    parser.add_argument(
        "target_dir",
        type=str,
        help="Path to the target directory containing maximal '.db' files within subdirectories matching the source prefixes."
    )
    
    args = parser.parse_args()
    
    source_dir = args.source_dir
    target_dir = args.target_dir
    
    if not os.path.isdir(source_dir):
        print(f"[ERROR] Source directory does not exist: {source_dir}")
        sys.exit(1)
    if not os.path.isdir(target_dir):
        print(f"[ERROR] Target directory does not exist: {target_dir}")
        sys.exit(1)
    
    # Step 1: Find all source subdirectories ending with '_1'
    source_subdirs = find_source_subdirs_ending_in_1(source_dir, "_1")
    if not source_subdirs:
        print(f"[INFO] No subdirectories ending with '_1' found in source directory: {source_dir}")
        sys.exit(0)
    
    # Prepare a report dictionary and CSV data list
    report = {}
    csv_data = []
    
    # Create or overwrite the results.txt file
    results_txt_path = "results.txt"
    try:
        results_file = open(results_txt_path, "w", encoding="utf-8")
    except Exception as e:
        print(f"[ERROR] Failed to create {results_txt_path}: {e}")
        sys.exit(1)
    
    # List to collect all incorrect comparisons for the scratchpad
    scratchpad_incorrect = []
    
    for src_subdir in sorted(source_subdirs):
        src_basename = os.path.basename(src_subdir)
        prefix = parse_prefix(src_basename)
        print(f"\n=== Processing Source Subdir: {src_subdir} (Prefix: '{prefix}') ===")
        results_file.write(f"\n=== Processing Source Subdir: {src_subdir} (Prefix: '{prefix}') ===\n")
        
        # Read site and task from {basename}_site.txt and {basename}_task.txt
        site_txt_filename = f"{src_basename}_site.txt"
        task_txt_filename = f"{src_basename}_task.txt"
        site_txt_path = os.path.join(src_subdir, site_txt_filename)
        task_txt_path = os.path.join(src_subdir, task_txt_filename)
        
        site = read_text_file(site_txt_path)
        task = read_text_file(task_txt_path)
        
        if not site:
            print(f"[WARN] Site information missing in {site_txt_path}.")
            results_file.write(f"[WARN] Site information missing in {site_txt_path}.\n")
        if not task:
            print(f"[WARN] Task information missing in {task_txt_path}.")
            results_file.write(f"[WARN] Task information missing in {task_txt_path}.\n")
        
        # Find matching target subdirectories
        target_subdirs = find_target_subdirs_for_prefix(target_dir, prefix)
        if not target_subdirs:
            print(f"[WARN] No matching target subdirectories found for prefix '{prefix}' in target directory.")
            results_file.write(f"[WARN] No matching target subdirectories found for prefix '{prefix}' in target directory.\n")
            report[prefix] = {
                "source_subdir": src_subdir,
                "target_subdirs": [],
                "comparisons": []
            }
            # Append to CSV with correct=0, incorrect=0 or mark as not applicable
            csv_data.append({
                "site": site,
                "task": task,
                "correct": 0,
                "incorrect": 0
            })
            continue
        
        print(f"[INFO] Found {len(target_subdirs)} matching target subdirectory(ies) for prefix '{prefix}':")
        results_file.write(f"[INFO] Found {len(target_subdirs)} matching target subdirectory(ies) for prefix '{prefix}':\n")
        for tgt_subdir in target_subdirs:
            print(f"  -> {tgt_subdir}")
            results_file.write(f"  -> {tgt_subdir}\n")
        
        # Initialize counts
        correct_count = 0
        incorrect_count = 0
        
        # Step 3: For each target subdir, compare the minimal db with maximal db
        for tgt_subdir in sorted(target_subdirs):
            print(f"\n--- Comparing Source: {src_subdir} --- Target: {tgt_subdir} ---")
            results_file.write(f"\n--- Comparing Source: {src_subdir} --- Target: {tgt_subdir} ---\n")
            minimal_db = find_minimal_db(src_subdir)
            maximal_db = find_maximal_db(tgt_subdir)
            
            if not minimal_db:
                print(f"[WARN] No minimal database found in source subdir: {src_subdir}")
                results_file.write(f"[WARN] No minimal database found in source subdir: {src_subdir}\n")
                continue
            if not maximal_db:
                print(f"[WARN] No maximal database found in target subdir: {tgt_subdir}")
                results_file.write(f"[WARN] No maximal database found in target subdir: {tgt_subdir}\n")
                continue
            
            print(f"[INFO] Minimal DB: {minimal_db}")
            print(f"[INFO] Maximal DB: {maximal_db}")
            results_file.write(f"[INFO] Minimal DB: {minimal_db}\n")
            results_file.write(f"[INFO] Maximal DB: {maximal_db}\n")
            
            # Step 4: Load IDs from both databases
            source_ids = load_ids_from_db(minimal_db)
            target_ids = load_ids_from_db(maximal_db)
            
            # Step 5: Compare IDs
            missing_in_target, extra_in_target = compare_ids(source_ids, target_ids)
            
            # Step 6: Update counts and collect incorrect results
            if not missing_in_target:
                correct_count += 1
                status = "correct"
                print(f"[RESULT] All IDs from minimal DB are present in target DB.")
                results_file.write(f"[RESULT] All IDs from minimal DB are present in target DB.\n")
            else:
                incorrect_count += 1
                status = "incorrect"
                print(f"[RESULT] {len(missing_in_target)} ID(s) missing in target DB:")
                results_file.write(f"[RESULT] {len(missing_in_target)} ID(s) missing in target DB:\n")
                for mid in sorted(missing_in_target):
                    print(f"  - ID {mid}")
                    results_file.write(f"  - ID {mid}\n")
                # Collect incorrect results for the scratchpad
                scratchpad_incorrect.append({
                    "site": site,
                    "task": task,
                    "source_subdir": src_subdir,
                    "target_subdir": tgt_subdir,
                    "missing_ids": sorted(missing_in_target)
                })
            
            if extra_in_target:
                print(f"[RESULT] {len(extra_in_target)} ID(s) present in target DB but not in minimal DB:")
                results_file.write(f"[RESULT] {len(extra_in_target)} ID(s) present in target DB but not in minimal DB:\n")
                for eid in sorted(extra_in_target):
                    print(f"  - ID {eid}")
                    results_file.write(f"  - ID {eid}\n")
            else:
                print(f"[RESULT] No extra IDs found in target DB.")
                results_file.write(f"[RESULT] No extra IDs found in target DB.\n")
        
        # Step 7: Update report and CSV data
        report[prefix] = {
            "source_subdir": src_subdir,
            "target_subdirs": target_subdirs,
            "comparisons": {
                "correct": correct_count,
                "incorrect": incorrect_count
            }
        }
        
        csv_data.append({
            "site": site,
            "task": task,
            "correct": correct_count,
            "incorrect": incorrect_count
        })
        
        print(f"\n[SUMMARY] Site: {site}, Task: {task}")
        print(f"  Correct: {correct_count}")
        print(f"  Incorrect: {incorrect_count}")
        results_file.write(f"\n[SUMMARY] Site: {site}, Task: {task}\n")
        results_file.write(f"  Correct: {correct_count}\n")
        results_file.write(f"  Incorrect: {incorrect_count}\n")
    
    # After processing all subdirectories, write the scratchpad and CSV
    def finalize_reports(csv_data: List[Dict[str, str]], scratchpad_incorrect: List[Dict]):
        """
        Writes the results.csv and appends the scratchpad information to results.txt if there are any incorrect results.
        """
        # Write CSV
        csv_path = "results.csv"
        try:
            with open(csv_path, "w", newline='', encoding="utf-8") as csvfile:
                fieldnames = ["site", "task", "correct", "incorrect"]
                writer = csv.DictWriter(csvfile, fieldnames=fieldnames)
                
                writer.writeheader()
                for row in csv_data:
                    writer.writerow(row)
            print(f"\n[INFO] CSV report written to {csv_path}")
        except Exception as e:
            print(f"[ERROR] Failed to write CSV file {csv_path}: {e}")
        
        # Append scratchpad if there are incorrect results
        if scratchpad_incorrect:
            results_txt_path = "results.txt"
            try:
                with open(results_txt_path, "a", encoding="utf-8") as results_file:
                    results_file.write("\n=== Scratchpad: Incorrect Comparisons ===\n")
                    for entry in scratchpad_incorrect:
                        results_file.write(f"\nSite: {entry['site']}\n")
                        results_file.write(f"Task: {entry['task']}\n")
                        results_file.write(f"Source Subdir: {entry['source_subdir']}\n")
                        results_file.write(f"Target Subdir: {entry['target_subdir']}\n")
                        results_file.write(f"Missing IDs: {', '.join(map(str, entry['missing_ids']))}\n")
            except Exception as e:
                print(f"[ERROR] Failed to append to {results_txt_path}: {e}")
            print(f"[INFO] Scratchpad with incorrect comparisons appended to {results_txt_path}")
    
    if __name__ == "__main__":
        # Initialize lists to collect CSV data and incorrect comparisons
        csv_data_global = []
        scratchpad_incorrect_global = []
        
        # Open the results.txt file once and pass it to main via a closure
        results_txt_path = "results.txt"
        try:
            with open(results_txt_path, "w", encoding="utf-8") as results_file:
                def run_main():
                    parser = argparse.ArgumentParser(
                        description="Compare minimal databases in source directory against maximal databases in target directory."
                    )
                    parser.add_argument(
                        "source_dir",
                        type=str,
                        help="Path to the source directory containing minimal '.db' files within subdirectories ending with '_1'."
                    )
                    parser.add_argument(
                        "target_dir",
                        type=str,
                        help="Path to the target directory containing maximal '.db' files within subdirectories matching the source prefixes."
                    )
                    
                    args = parser.parse_args()
                    
                    source_dir = args.source_dir
                    target_dir = args.target_dir
                    
                    if not os.path.isdir(source_dir):
                        print(f"[ERROR] Source directory does not exist: {source_dir}")
                        sys.exit(1)
                    if not os.path.isdir(target_dir):
                        print(f"[ERROR] Target directory does not exist: {target_dir}")
                        sys.exit(1)
                    
                    # Step 1: Find all source subdirectories ending with '_1'
                    source_subdirs = find_source_subdirs_ending_in_1(source_dir, "_1")
                    if not source_subdirs:
                        print(f"[INFO] No subdirectories ending with '_1' found in source directory: {source_dir}")
                        sys.exit(0)
                    
                    # Prepare a report dictionary and CSV data list
                    report = {}
                    csv_data = []
                    
                    # List to collect all incorrect comparisons for the scratchpad
                    scratchpad_incorrect = []
                    
                    for src_subdir in sorted(source_subdirs):
                        src_basename = os.path.basename(src_subdir)
                        prefix = parse_prefix(src_basename)
                        print(f"\n=== Processing Source Subdir: {src_subdir} (Prefix: '{prefix}') ===")
                        results_file.write(f"\n=== Processing Source Subdir: {src_subdir} (Prefix: '{prefix}') ===\n")
                        
                        # Read site and task from {basename}_site.txt and {basename}_task.txt
                        site_txt_filename = f"{src_basename}_site.txt"
                        task_txt_filename = f"{src_basename}_task.txt"
                        site_txt_path = os.path.join(src_subdir, site_txt_filename)
                        task_txt_path = os.path.join(src_subdir, task_txt_filename)
                        
                        site = read_text_file(site_txt_path)
                        task = read_text_file(task_txt_path)
                        
                        if not site:
                            print(f"[WARN] Site information missing in {site_txt_path}.")
                            results_file.write(f"[WARN] Site information missing in {site_txt_path}.\n")
                        if not task:
                            print(f"[WARN] Task information missing in {task_txt_path}.")
                            results_file.write(f"[WARN] Task information missing in {task_txt_path}.\n")
                        
                        # Find matching target subdirectories
                        target_subdirs = find_target_subdirs_for_prefix(target_dir, prefix)
                        if not target_subdirs:
                            print(f"[WARN] No matching target subdirectories found for prefix '{prefix}' in target directory.")
                            results_file.write(f"[WARN] No matching target subdirectories found for prefix '{prefix}' in target directory.\n")
                            report[prefix] = {
                                "source_subdir": src_subdir,
                                "target_subdirs": [],
                                "comparisons": []
                            }
                            # Append to CSV with correct=0, incorrect=0 or mark as not applicable
                            csv_data.append({
                                "site": site,
                                "task": task,
                                "correct": 0,
                                "incorrect": 0
                            })
                            continue
                        
                        print(f"[INFO] Found {len(target_subdirs)} matching target subdirectory(ies) for prefix '{prefix}':")
                        results_file.write(f"[INFO] Found {len(target_subdirs)} matching target subdirectory(ies) for prefix '{prefix}':\n")
                        for tgt_subdir in target_subdirs:
                            print(f"  -> {tgt_subdir}")
                            results_file.write(f"  -> {tgt_subdir}\n")
                        
                        # Initialize counts
                        correct_count = 0
                        incorrect_count = 0
                        
                        # Step 3: For each target subdir, compare the minimal db with maximal db
                        for tgt_subdir in sorted(target_subdirs):
                            print(f"\n--- Comparing Source: {src_subdir} --- Target: {tgt_subdir} ---")
                            results_file.write(f"\n--- Comparing Source: {src_subdir} --- Target: {tgt_subdir} ---\n")
                            minimal_db = find_minimal_db(src_subdir)
                            maximal_db = find_maximal_db(tgt_subdir)
                            
                            if not minimal_db:
                                print(f"[WARN] No minimal database found in source subdir: {src_subdir}")
                                results_file.write(f"[WARN] No minimal database found in source subdir: {src_subdir}\n")
                                continue
                            if not maximal_db:
                                print(f"[WARN] No maximal database found in target subdir: {tgt_subdir}")
                                results_file.write(f"[WARN] No maximal database found in target subdir: {tgt_subdir}\n")
                                continue
                            
                            print(f"[INFO] Minimal DB: {minimal_db}")
                            print(f"[INFO] Maximal DB: {maximal_db}")
                            results_file.write(f"[INFO] Minimal DB: {minimal_db}\n")
                            results_file.write(f"[INFO] Maximal DB: {maximal_db}\n")
                            
                            # Step 4: Load IDs from both databases
                            source_ids = load_ids_from_db(minimal_db)
                            target_ids = load_ids_from_db(maximal_db)
                            
                            # Step 5: Compare IDs
                            missing_in_target, extra_in_target = compare_ids(source_ids, target_ids)
                            
                            # Step 6: Update counts and collect incorrect results
                            if not missing_in_target:
                                correct_count += 1
                                status = "correct"
                                print(f"[RESULT] All IDs from minimal DB are present in target DB.")
                                results_file.write(f"[RESULT] All IDs from minimal DB are present in target DB.\n")
                            else:
                                incorrect_count += 1
                                status = "incorrect"
                                print(f"[RESULT] {len(missing_in_target)} ID(s) missing in target DB:")
                                results_file.write(f"[RESULT] {len(missing_in_target)} ID(s) missing in target DB:\n")
                                for mid in sorted(missing_in_target):
                                    print(f"  - ID {mid}")
                                    results_file.write(f"  - ID {mid}\n")
                                # Collect incorrect results for the scratchpad
                                scratchpad_incorrect.append({
                                    "site": site,
                                    "task": task,
                                    "source_subdir": src_subdir,
                                    "target_subdir": tgt_subdir,
                                    "missing_ids": sorted(missing_in_target)
                                })
                            
                            if extra_in_target:
                                print(f"[RESULT] {len(extra_in_target)} ID(s) present in target DB but not in minimal DB:")
                                results_file.write(f"[RESULT] {len(extra_in_target)} ID(s) present in target DB but not in minimal DB:\n")
                                for eid in sorted(extra_in_target):
                                    print(f"  - ID {eid}")
                                    results_file.write(f"  - ID {eid}\n")
                            else:
                                print(f"[RESULT] No extra IDs found in target DB.")
                                results_file.write(f"[RESULT] No extra IDs found in target DB.\n")
                    
                        # Step 7: Update report and CSV data
                        report[prefix] = {
                            "source_subdir": src_subdir,
                            "target_subdirs": target_subdirs,
                            "comparisons": {
                                "correct": correct_count,
                                "incorrect": incorrect_count
                            }
                        }
                        
                        csv_data.append({
                            "site": site,
                            "task": task,
                            "correct": correct_count,
                            "incorrect": incorrect_count
                        })
                        
                        print(f"\n[SUMMARY] Site: {site}, Task: {task}")
                        print(f"  Correct: {correct_count}")
                        print(f"  Incorrect: {incorrect_count}")
                        results_file.write(f"\n[SUMMARY] Site: {site}, Task: {task}\n")
                        results_file.write(f"  Correct: {correct_count}\n")
                        results_file.write(f"  Incorrect: {incorrect_count}\n")
                
                # After processing all subdirectories, finalize reports
                finalize_reports(csv_data, scratchpad_incorrect)
        
        except Exception as e:
            print(f"[ERROR] An unexpected error occurred: {e}")
            sys.exit(1)

def finalize_reports(csv_data: List[Dict[str, str]], scratchpad_incorrect: List[Dict]):
    """
    Writes the results.csv and appends the scratchpad information to results.txt if there are any incorrect results.
    """
    # Write CSV
    csv_path = "results.csv"
    try:
        with open(csv_path, "w", newline='', encoding="utf-8") as csvfile:
            fieldnames = ["site", "task", "correct", "incorrect"]
            writer = csv.DictWriter(csvfile, fieldnames=fieldnames)
            
            writer.writeheader()
            for row in csv_data:
                writer.writerow(row)
        print(f"\n[INFO] CSV report written to {csv_path}")
    except Exception as e:
        print(f"[ERROR] Failed to write CSV file {csv_path}: {e}")
    
    # Append scratchpad if there are incorrect results
    if scratchpad_incorrect:
        results_txt_path = "results.txt"
        try:
            with open(results_txt_path, "a", encoding="utf-8") as results_file:
                results_file.write("\n=== Scratchpad: Incorrect Comparisons ===\n")
                for entry in scratchpad_incorrect:
                    results_file.write(f"\nSite: {entry['site']}\n")
                    results_file.write(f"Task: {entry['task']}\n")
                    results_file.write(f"Source Subdir: {entry['source_subdir']}\n")
                    results_file.write(f"Target Subdir: {entry['target_subdir']}\n")
                    results_file.write(f"Missing IDs: {', '.join(map(str, entry['missing_ids']))}\n")
        except Exception as e:
            print(f"[ERROR] Failed to append to {results_txt_path}: {e}")
        print(f"[INFO] Scratchpad with incorrect comparisons appended to {results_txt_path}")

if __name__ == "__main__":
    main()
