import os
import re
import sys
import argparse
import csv
from typing import List, Set, Tuple, Dict, Union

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

def find_source_subdirs_with_number_suffix(root: str, pattern: str = r".*_\d+$") -> List[str]:
    """
    Recursively walk 'root' and return a list of full paths to directories 
    whose basename matches the given regex pattern (default: ends with '_<number>').
    """
    results = []
    regex = re.compile(pattern)
    for dirpath, dirnames, filenames in os.walk(root):
        base = os.path.basename(dirpath)
        if regex.match(base):
            results.append(dirpath)
    return results

def find_target_subdirs_for_prefix(root: str, data_subdirs: List[str]) -> List[str]:
    """
    Walk through agent directories and collect target subdirectories based on fixed data types.
    """
    results = []
    for agent in os.listdir(root):
        agent_path = os.path.join(root, agent)
        if os.path.isdir(agent_path):
            for data_subdir in data_subdirs:
                data_path = os.path.join(agent_path, data_subdir)
                if os.path.isdir(data_path):
                    # Collect all numbered subdirectories within the data_subdir
                    numbered_subdirs = find_source_subdirs_with_number_suffix(data_path)
                    results.extend(numbered_subdirs)
    return results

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
            source_lines = []
            for line in f:
                # Extract only alphanumeric words, lowercased
                words = re.findall(r"[A-Za-z0-9]+", line.lower())
                if words:
                    source_lines.append(words)
    except Exception as e:
        print(f"[ERROR] Failed to read source scratchpad_minimal.txt in {source_subdir}: {e}")
        return None  # Treat as failure

    if not source_lines:
        print(f"[WARN] Source scratchpad_minimal.txt in {source_subdir} is empty. Skipping scratchpad comparison.")
        return None  # Indicate that scratchpad comparison was skipped

    def is_subsequence(sub: List[str], main: List[str]) -> bool:
        it = iter(main)
        return all(word in it for word in sub)

    # Iterate over all target_subdirs and check scratchpad.txt
    correct_count = 0
    incorrect_count = 0
    for root, dirs, files in os.walk(target_dir):
        current_base = os.path.basename(root)
        if parse_prefix(current_base) == prefix:
            target_scratchpad_path = os.path.join(root, "scratchpad.txt")
            if os.path.isfile(target_scratchpad_path):
                try:
                    with open(target_scratchpad_path, "r", encoding="utf-8") as f:
                        for line in f:
                            target_words = re.findall(r"[A-Za-z0-9]+", line.lower())
                            for source_words in source_lines:
                                if is_subsequence(source_words, target_words):
                                    correct_count += 1
                                else:
                                    incorrect_count += 1
                except Exception as e:
                    print(f"[ERROR] Failed to read target scratchpad.txt in {root}: {e}")
                    continue  # Continue checking other target_subdirs

    return (correct_count, incorrect_count)

def main():
    parser = argparse.ArgumentParser(
        description="Check scratchpad entries and update the CSV with scratchpad information."
    )
    parser.add_argument(
        "source_dir",
        type=str,
        help="Path to the source directory containing scratchpad_minimal.txt within subdirectories ending with '_<number>'."
    )
    parser.add_argument(
        "target_dir",
        type=str,
        help="Path to the target directory containing scratchpad.txt within subdirectories matching the source prefixes."
    )
    parser.add_argument(
        "results_csv_path",
        type=str,
        help="Path to the existing results CSV to update with scratchpad information."
    )
    
    args = parser.parse_args()
    
    source_dir = args.source_dir
    target_dir = args.target_dir
    results_csv_path = args.results_csv_path
    
    if not os.path.isdir(source_dir):
        print(f"[ERROR] Source directory does not exist: {source_dir}")
        sys.exit(1)
    if not os.path.isdir(target_dir):
        print(f"[ERROR] Target directory does not exist: {target_dir}")
        sys.exit(1)
    if not os.path.isfile(results_csv_path):
        print(f"[ERROR] Results CSV file does not exist: {results_csv_path}")
        sys.exit(1)
    
    # Step 1: Find all source subdirectories ending with '_<number>'
    source_subdirs = find_source_subdirs_with_number_suffix(source_dir, r".*_\d+$")
    if not source_subdirs:
        print(f"[INFO] No subdirectories ending with '_<number>' found in source directory: {source_dir}")
        sys.exit(0)
    
    # Prepare a dictionary to hold scratchpad results with full site names
    scratchpad_data = {}
    
    for src_subdir in sorted(source_subdirs):
        src_basename = os.path.basename(src_subdir)
        prefix = parse_prefix(src_basename)
        print(f"\n=== Processing Source Subdir: {src_subdir} (Prefix: '{prefix}') ===")
        
        # Read site and task from {basename}_site.txt and {basename}_task.txt
        site_txt_filename = f"{src_basename}_site.txt"
        task_txt_filename = f"{src_basename}_task.txt"
        site_txt_path = os.path.join(src_subdir, site_txt_filename)
        task_txt_path = os.path.join(src_subdir, task_txt_filename)
        
        site = read_text_file(site_txt_path)
        site_no_qp = site.split('?')[0].strip()
        original_task = read_text_file(task_txt_path)
        csv_task = original_task.replace('"', "").replace("Place the results to the scratchpad in the end, if there are any.", "").rstrip() if original_task else ""
        
        # Define fixed data subdirectories to search for
        data_subdirs = ["all_combinations", "singleton_dps", "with_timing", "all_tasks_and_combinations_jan"]
        
        # Find matching target subdirectories based on fixed data subdirectories
        target_subdirs = find_target_subdirs_for_prefix(target_dir, data_subdirs)
        
        matched_target_subdirs = []
        for t_subdir in sorted(target_subdirs):
            t_basename = os.path.basename(t_subdir)
            t_task_path = os.path.join(t_subdir, f"{t_basename}_task.txt")
            t_task = read_text_file(t_task_path)
            if t_task.strip() == original_task.strip():
                matched_target_subdirs.append(t_subdir)
        
        # Initialize counts
        total_correct = 0
        total_incorrect = 0
        
        # Step 2: For each target subdir, perform scratchpad comparison
        for tgt_subdir in sorted(matched_target_subdirs):  # Changed to iterate over matched_target_subdirs
            print(f"\n--- Comparing Scratchpad for Target Subdir: {tgt_subdir} ---")
            correct_in_subdir, incorrect_in_subdir = check_scratchpad_success(prefix, target_dir, src_subdir) or (0,0)
            
            if correct_in_subdir is not None and incorrect_in_subdir is not None:
                print(f"[SCRATCHPAD RESULT] Correct: {correct_in_subdir}, Incorrect: {incorrect_in_subdir}")
                total_correct += correct_in_subdir
                total_incorrect += incorrect_in_subdir
            else:
                print(f"[SCRATCHPAD RESULT] Comparison skipped for {tgt_subdir}.")
        
        # Aggregate scratchpad results using full site name
        scratchpad_data[(site, site_no_qp, csv_task)] = {
            "scratchpad_correct": total_correct,
            "scratchpad_incorrect": total_incorrect
        }
    
    # Read the existing CSV and update it with scratchpad information
    updated_rows = []
    try:
        with open(results_csv_path, "r", newline='', encoding="utf-8") as csvfile:
            reader = csv.DictReader(csvfile)
            fieldnames = reader.fieldnames + ["scratchpad_correct", "scratchpad_incorrect"]
            for row in reader:
                full_site = row["site"].strip()
                site_no_qp = full_site.split('?')[0].strip()
                task = row["task"]
                key = (full_site, site_no_qp, task)  # Changed to use full_site
                scratchpad_info = scratchpad_data.get(key, {"scratchpad_correct": "N/A", "scratchpad_incorrect": "N/A"})
                row["scratchpad_correct"] = scratchpad_info["scratchpad_correct"]
                row["scratchpad_incorrect"] = scratchpad_info["scratchpad_incorrect"]
                updated_rows.append(row)
    except Exception as e:
        print(f"[ERROR] Failed to read the existing CSV file: {e}")
        sys.exit(1)
    
    # Write the updated CSV
    try:
        with open(results_csv_path, "w", newline='', encoding="utf-8") as csvfile:
            writer = csv.DictWriter(csvfile, fieldnames=fieldnames, delimiter=',', quoting=csv.QUOTE_MINIMAL)
            writer.writeheader()
            for row in updated_rows:
                writer.writerow(row)
        print(f"\n[INFO] Scratchpad information successfully added to {results_csv_path}")
    except Exception as e:
        print(f"[ERROR] Failed to write the updated CSV file: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()
