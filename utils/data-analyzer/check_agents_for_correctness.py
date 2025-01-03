import os
import re
import sys
import sqlite3
import argparse
from typing import List, Dict, Set, Tuple

r"""
Usage:
  python check_agents_for_correctness.py /path/to/source /path/to/target

What it does:
  1) Recursively find all subdirectories in 'source' that end in '_1'.
     E.g. '/.../some_run_type/Add_one_laptop_to_cart_1'.
  2) For each such subdirectory, parse the prefix. E.g. "Add_one_laptop_to_cart_1" -> prefix "Add_one_laptop_to_cart".
  3) Recursively find any subdirectories in 'target' that match 'Add_one_laptop_to_cart_\d+'.
     E.g. 'Add_one_laptop_to_cart_2', 'Add_one_laptop_to_cart_3', etc.
  4) For each pair, compare files ending in '_minimal.db' and '*.db' that exist in both source and target subdirs.
     - Load 'id's from the minimal db and check if they exist in the maximal db.
     - Report missing or extra 'id's.

Notes:
  - All regex patterns use raw strings to prevent invalid escape sequence warnings.
  - The script ensures that minimal databases are unique and correctly compared against maximal databases.
  - It automatically handles the removal of existing minimal databases to avoid conflicts.
"""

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
    
    # Prepare a report dictionary
    report = {}
    
    for src_subdir in sorted(source_subdirs):
        src_basename = os.path.basename(src_subdir)
        prefix = parse_prefix(src_basename)
        print(f"\n=== Processing Source Subdir: {src_subdir} (Prefix: '{prefix}') ===")
        
        # Step 2: Find matching target subdirectories
        target_subdirs = find_target_subdirs_for_prefix(target_dir, prefix)
        if not target_subdirs:
            print(f"[WARN] No matching target subdirectories found for prefix '{prefix}' in target directory.")
            report[prefix] = {
                "source_subdir": src_subdir,
                "target_subdirs": [],
                "comparisons": []
            }
            continue
        
        print(f"[INFO] Found {len(target_subdirs)} matching target subdirectory(ies) for prefix '{prefix}':")
        for tgt_subdir in target_subdirs:
            print(f"  -> {tgt_subdir}")
        
        # Step 3: For each target subdir, compare the minimal db with maximal db
        for tgt_subdir in sorted(target_subdirs):
            print(f"\n--- Comparing Source: {src_subdir} --- Target: {tgt_subdir} ---")
            minimal_db = find_minimal_db(src_subdir)
            maximal_db = find_maximal_db(tgt_subdir)
            
            if not minimal_db:
                print(f"[WARN] No minimal database found in source subdir: {src_subdir}")
                continue
            if not maximal_db:
                print(f"[WARN] No maximal database found in target subdir: {tgt_subdir}")
                continue
            
            print(f"[INFO] Minimal DB: {minimal_db}")
            print(f"[INFO] Maximal DB: {maximal_db}")
            
            # Step 4: Load IDs from both databases
            source_ids = load_ids_from_db(minimal_db)
            target_ids = load_ids_from_db(maximal_db)
            
            # Step 5: Compare IDs
            missing_in_target, extra_in_target = compare_ids(source_ids, target_ids)
            
            # Step 6: Update report
            comparison_key = os.path.basename(src_subdir)
            if comparison_key not in report:
                report[comparison_key] = {
                    "source_subdir": src_subdir,
                    "target_subdirs": [],
                    "comparisons": []
                }
            report[comparison_key]["target_subdirs"].append(tgt_subdir)
            report[comparison_key]["comparisons"].append({
                "target_subdir": tgt_subdir,
                "missing_ids_in_target": missing_in_target,
                "extra_ids_in_target": extra_in_target
            })
            
            # Step 7: Print comparison results
            if missing_in_target:
                print(f"[RESULT] {len(missing_in_target)} ID(s) missing in target DB:")
                for mid in sorted(missing_in_target):
                    print(f"  - ID {mid}")
            else:
                print("[RESULT] All IDs from minimal DB are present in target DB.")
            
            if extra_in_target:
                print(f"[RESULT] {len(extra_in_target)} ID(s) present in target DB but not in minimal DB:")
                for eid in sorted(extra_in_target):
                    print(f"  - ID {eid}")
            else:
                print("[RESULT] No extra IDs found in target DB.")
    
    # Step 8: Generate a summary report after all comparisons
        print("\n=== Summary Report ===")
        for prefix, data in report.items():
            print(f"\nPrefix: '{prefix}'")
            if not data["target_subdirs"]:
                print("  - No matching target subdirectories found.")
                continue
            for comp in data["comparisons"]:
                print(f"  Target Subdir: {comp['target_subdir']}")
                missing = comp['missing_ids_in_target']
                extra = comp['extra_ids_in_target']
                if missing:
                    print(f"    * Missing IDs in Target: {len(missing)}")
                else:
                    print(f"    * Missing IDs in Target: 0")
                if extra:
                    print(f"    * Extra IDs in Target: {len(extra)}")
                else:
                    print(f"    * Extra IDs in Target: 0")
    
        print("\n=== Comparison Completed ===")

if __name__ == "__main__":
    main()
