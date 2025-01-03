import os
import re
import sys
import sqlite3
import argparse
import csv
from typing import List, Dict, Set, Tuple

def find_source_subdirs_with_number_suffix(root: str, pattern: str = r".*_\d+$") -> List[str]:
    """
    Recursively walk 'root' and return a list of full paths to directories 
    whose basename matches the given regex pattern (default: ends with '_<number>').

    Example: 
      If we have /root/some_run_type/Add_one_laptop_to_cart_1, 
      this function returns ['/root/some_run_type/Add_one_laptop_to_cart_1'].
    """
    results = []
    regex = re.compile(pattern)
    for dirpath, dirnames, filenames in os.walk(root):
        base = os.path.basename(dirpath)
        if regex.match(base):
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
    regex = re.compile(pattern)
    for dirpath, dirnames, filenames in os.walk(root):
        base = os.path.basename(dirpath)
        if regex.match(base):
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

def check_scratchpad_success(source_subdir: str, target_subdirs: List[str]) -> bool:
    """
    For the given source_subdir, reads scratchpad_minimal.txt and checks if any of its lines
    exist in any scratchpad.txt within the target_subdirs.
    Returns True if any line is found in any scratchpad.txt, else False.
    """
    source_scratchpad_path = os.path.join(source_subdir, "scratchpad_minimal.txt")
    if not os.path.isfile(source_scratchpad_path):
        print(f"[WARN] Source scratchpad_minimal.txt not found in {source_subdir}. Skipping scratchpad comparison.")
        return None  # Indicate that scratchpad comparison was skipped
    
    try:
        with open(source_scratchpad_path, "r", encoding="utf-8") as f:
            source_lines = set(line.strip() for line in f if line.strip())
    except Exception as e:
        print(f"[ERROR] Failed to read source scratchpad_minimal.txt in {source_subdir}: {e}")
        return False  # Treat as failure
    
    if not source_lines:
        print(f"[WARN] Source scratchpad_minimal.txt in {source_subdir} is empty. Skipping scratchpad comparison.")
        return None  # Indicate that scratchpad comparison was skipped
    
    # Iterate over all target_subdirs and check scratchpad.txt
    for tgt_subdir in target_subdirs:
        target_scratchpad_path = os.path.join(tgt_subdir, "scratchpad.txt")
        if not os.path.isfile(target_scratchpad_path):
            continue  # Skip if scratchpad.txt does not exist
        
        try:
            with open(target_scratchpad_path, "r", encoding="utf-8") as f:
                target_lines = set(line.strip() for line in f if line.strip())
        except Exception as e:
            print(f"[ERROR] Failed to read target scratchpad.txt in {tgt_subdir}: {e}")
            continue  # Continue checking other target_subdirs
        
        # Check for any common lines
        if source_lines & target_lines:
            return True  # Success
    
    return False  # Failure

def finalize_reports(csv_data: List[Dict[str, str]], scratchpad_incorrect: List[Dict], scratchpad_failures: List[Dict], results_csv_path: str, results_txt_path: str):
    """
    Writes the results.csv and appends the scratchpad information to results.txt if there are any incorrect results.
    """
    # Write CSV
    try:
        with open(results_csv_path, "w", newline='', encoding="utf-8") as csvfile:
            fieldnames = ["site", "task", "correct", "incorrect", "scratchpad_success"]
            writer = csv.DictWriter(csvfile, fieldnames=fieldnames)
            
            writer.writeheader()
            for row in csv_data:
                writer.writerow(row)
        print(f"\n[INFO] CSV report written to {results_csv_path}")
    except Exception as e:
        print(f"[ERROR] Failed to write CSV file {results_csv_path}: {e}")
    
    # Append scratchpad incorrect and failures if there are any
    if scratchpad_incorrect or scratchpad_failures:
        try:
            with open(results_txt_path, "a", encoding="utf-8") as results_file:
                if scratchpad_incorrect:
                    results_file.write("\n=== Scratchpad: Incorrect Comparisons ===\n")
                    for entry in scratchpad_incorrect:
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

def main():
    parser = argparse.ArgumentParser(
        description="Compare minimal databases in source directory against maximal databases in target directory and verify scratchpad entries."
    )
    parser.add_argument(
        "source_dir",
        type=str,
        help="Path to the source directory containing minimal '.db' files within subdirectories ending with '_<number>'."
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
    
    # Step 1: Find all source subdirectories ending with '_<number>'
    source_subdirs = find_source_subdirs_with_number_suffix(source_dir, r".*_\d+$")
    if not source_subdirs:
        print(f"[INFO] No subdirectories ending with '_<number>' found in source directory: {source_dir}")
        sys.exit(0)
    
    # Prepare a report dictionary and CSV data list
    report = {}
    csv_data = []
    
    source_basename = os.path.basename(os.path.normpath(source_dir))
    target_basename = os.path.basename(os.path.normpath(target_dir))
    results_csv_path = f"{source_basename}_{target_basename}_comparison_results.csv"
    results_txt_path = f"{source_basename}_{target_basename}_comparison_results.txt"
    
    # Create or overwrite the results.txt file
    try:
        results_file = open(results_txt_path, "w", encoding="utf-8")
    except Exception as e:
        print(f"[ERROR] Failed to create {results_txt_path}: {e}")
        sys.exit(1)
    
    # Lists to collect all incorrect comparisons and scratchpad failures
    scratchpad_incorrect = []
    scratchpad_failures = []
    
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
                "comparisons": [],
                "scratchpad_success": "N/A"  # No target subdirs means scratchpad cannot be successful
            }
            # Append to CSV with correct=0, incorrect=0, scratchpad_success=N/A
            csv_data.append({
                "site": site,
                "task": task,
                "correct": 0,
                "incorrect": 0,
                "scratchpad_success": "N/A"
            })
            # Record scratchpad failure as N/A
            scratchpad_failures.append({
                "site": site,
                "task": task,
                "source_subdir": src_subdir,
                "target_subdirs": [],
                "scratchpad_success": "N/A"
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
        
        # Step 7: Check Scratchpad Success
        scratchpad_success = check_scratchpad_success(src_subdir, target_subdirs)
        if scratchpad_success is True:
            print(f"[SUCCESS] Scratchpad comparison succeeded: At least one line from 'scratchpad_minimal.txt' is present in target 'scratchpad.txt'.")
            results_file.write(f"[SUCCESS] Scratchpad comparison succeeded.\n")
        elif scratchpad_success is False:
            print(f"[FAILURE] Scratchpad comparison failed: No lines from 'scratchpad_minimal.txt' found in any target 'scratchpad.txt'.")
            results_file.write(f"[FAILURE] Scratchpad comparison failed.\n")
            # Record scratchpad failure
            scratchpad_failures.append({
                "site": site,
                "task": task,
                "source_subdir": src_subdir,
                "target_subdirs": target_subdirs,
                "scratchpad_success": "No"
            })
        else:
            # scratchpad_success is None, meaning comparison was skipped
            print(f"[INFO] Scratchpad comparison was skipped for this source subdir.")
            results_file.write(f"[INFO] Scratchpad comparison was skipped for this source subdir.\n")
            # Record scratchpad failure as N/A
            scratchpad_failures.append({
                "site": site,
                "task": task,
                "source_subdir": src_subdir,
                "target_subdirs": target_subdirs,
                "scratchpad_success": "N/A"
            })
        
        # Step 8: Update report and CSV data
        report[prefix] = {
            "source_subdir": src_subdir,
            "target_subdirs": target_subdirs,
            "comparisons": {
                "correct": correct_count,
                "incorrect": incorrect_count
            },
            "scratchpad_success": "Yes" if scratchpad_success else ("No" if scratchpad_success == False else "N/A")
        }
        
        csv_data.append({
            "site": site,
            "task": task,
            "correct": correct_count,
            "incorrect": incorrect_count,
            "scratchpad_success": "Yes" if scratchpad_success else ("No" if scratchpad_success == False else "N/A")
        })
        
        print(f"\n[SUMMARY] Site: {site}, Task: {task}")
        print(f"  Correct: {correct_count}")
        print(f"  Incorrect: {incorrect_count}")
        print(f"  Scratchpad Success: {'Yes' if scratchpad_success else ('No' if scratchpad_success == False else 'N/A')}")
        results_file.write(f"\n[SUMMARY] Site: {site}, Task: {task}\n")
        results_file.write(f"  Correct: {correct_count}\n")
        results_file.write(f"  Incorrect: {incorrect_count}\n")
        results_file.write(f"  Scratchpad Success: {'Yes' if scratchpad_success else ('No' if scratchpad_success == False else 'N/A')}\n")
    
    results_file.close()
    # After processing all subdirectories, finalize reports
    finalize_reports(csv_data, scratchpad_incorrect, scratchpad_failures, results_csv_path, results_txt_path)

if __name__ == "__main__":
    main()
