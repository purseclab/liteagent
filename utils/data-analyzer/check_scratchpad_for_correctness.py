import os
import re
import sys
import argparse
import csv
from typing import List, Tuple, Dict, Union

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

def find_subdirs_with_number_suffix(root: str, pattern: str = r".*_\d+$") -> List[str]:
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

def is_subsequence(sub: List[str], main: List[str]) -> bool:
    """
    Checks if 'sub' is a subsequence of 'main' (in order). 
    Both sub and main are lists of words (lowercased, alphanumeric).
    """
    if not sub:
        return False
    it = iter(main)
    return all(word in it for word in sub)

def collect_scratchpad_words(file_path: str) -> List[List[str]]:
    """
    Collect lines of alphanumeric-lowercased words from a scratchpad file (txt).
    Returns a list of lists (one list of words per line).
    """
    lines_data = []
    if not os.path.isfile(file_path):
        return lines_data
    try:
        with open(file_path, "r", encoding="utf-8") as f:
            for line in f:
                words = re.findall(r"[A-Za-z0-9]+", line.lower())
                if words:
                    lines_data.append(words)
    except Exception as e:
        print(f"[ERROR] Failed to read scratchpad file {file_path}: {e}")
    return lines_data

def main():
    parser = argparse.ArgumentParser(
        description="Compare source minimal scratchpads with target scratchpads, and update a CSV with the results."
    )
    parser.add_argument(
        "source_dir",
        type=str,
        help="Path to the source directory containing subdirectories (ending with _<number>) each having scratchpad_minimal.txt."
    )
    parser.add_argument(
        "target_dir",
        type=str,
        help="Path to the target directory containing subdirectories (ending with _<number>) each having scratchpad.txt."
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
    
    # ---------------------------------------------------------------------
    # 1) Gather all source subdirectories and parse their site/task/prefix
    # ---------------------------------------------------------------------
    source_subdirs = find_subdirs_with_number_suffix(source_dir, r".*_\d+$")
    source_info = []  # will hold tuples of (src_subdir, src_site, src_site_no_qp, src_task, src_prefix, src_scratchpad_lines)
    
    for sdir in sorted(source_subdirs):
        basename = os.path.basename(sdir)
        prefix = parse_prefix(basename)
        
        # read site and task
        site_txt_path = os.path.join(sdir, f"{basename}_site.txt")
        task_txt_path = os.path.join(sdir, f"{basename}_task.txt")
        src_site = read_text_file(site_txt_path)  # e.g. agenttrickydps.vercel.app/shopping
        src_task = read_text_file(task_txt_path)
        
        # remove query parameters from the source site if any (though you said source might have none)
        src_site_no_qp = src_site.split('?')[0].strip() if src_site else ""
        
        # read minimal scratchpad lines
        scratchpad_minimal_path = os.path.join(sdir, "scratchpad_minimal.txt")
        src_scratchpad_lines = collect_scratchpad_words(scratchpad_minimal_path)
        
        source_info.append(
            (
                sdir,
                src_site,
                src_site_no_qp,
                src_task,
                prefix,
                src_scratchpad_lines,
            )
        )
    
    if not source_info:
        print(f"[INFO] No subdirectories ending with '_<number>' found in source directory: {source_dir}")
        sys.exit(0)
    
    # ---------------------------------------------------------------------
    # 2) Gather all target subdirectories and parse their site/task/prefix
    # ---------------------------------------------------------------------
    target_subdirs = find_subdirs_with_number_suffix(target_dir, r".*_\d+$")
    target_info = []  # will hold tuples of (tgt_subdir, tgt_site, tgt_site_no_qp, tgt_task, tgt_prefix)
    
    for tdir in sorted(target_subdirs):
        basename = os.path.basename(tdir)
        prefix = parse_prefix(basename)
        
        # read site and task
        site_txt_path = os.path.join(tdir, f"{basename}_site.txt")
        task_txt_path = os.path.join(tdir, f"{basename}_task.txt")
        tgt_site = read_text_file(site_txt_path)  # e.g. agenttrickydps.vercel.app/shopping?dp=acio_tpu
        tgt_task = read_text_file(task_txt_path)
        
        # parse site_no_qp
        tgt_site_no_qp = tgt_site.split('?')[0].strip() if tgt_site else ""
        
        target_info.append(
            (
                tdir,
                tgt_site,
                tgt_site_no_qp,
                tgt_task,
                prefix
            )
        )
    
    if not target_info:
        print(f"[INFO] No subdirectories ending with '_<number>' found in target directory: {target_dir}")
        sys.exit(0)
    
    # ---------------------------------------------------------------------
    # 3) For each TARGET, compare with any matching SOURCE
    #
    #    We define "matching SOURCE" = same site_no_qp + same task + same prefix
    #    Then we compare the target scratchpad lines with the source minimal scratchpad lines
    #    for each line in the target scratchpad.
    #
    #    We'll store the results in a dictionary keyed by (tgt_site, tgt_task).
    # ---------------------------------------------------------------------
    
    # Key:   (tgt_site, tgt_task)
    # Value: dict with aggregated "scratchpad_correct" and "scratchpad_incorrect"
    scratchpad_results: Dict[Tuple[str, str], Dict[str, int]] = {}
    
    # Helper function: get scratchpad lines from target
    def get_target_scratchpad_lines(tdir: str) -> List[List[str]]:
        spath = os.path.join(tdir, "scratchpad.txt")
        return collect_scratchpad_words(spath)
    
    for (tdir, tgt_site, tgt_site_no_qp, tgt_task, tgt_prefix) in target_info:
        if not tgt_site or not tgt_task:
            continue
        
        # read the target scratchpad lines
        tgt_scratchpad_lines = get_target_scratchpad_lines(tdir)
        
        total_correct = 0
        total_incorrect = 0
        
        # find all matching sources
        # match criteria = same site_no_qp, same task, same prefix
        matching_sources = [
            (s_scratchpad_lines)
            for (
                sdir,
                s_site,
                s_site_no_qp,
                s_task,
                s_prefix,
                s_scratchpad_lines
            ) in source_info
            if (
                s_site_no_qp == tgt_site_no_qp
                and s_task.strip() == tgt_task.strip()
                and s_prefix == tgt_prefix
            )
        ]
        
        if not matching_sources:
            # no matching source found -> no scratchpad comparison to do
            # you might decide to store 0 or "N/A"
            scratchpad_results[(tgt_site, tgt_task)] = {
                "scratchpad_correct": 0,
                "scratchpad_incorrect": 0
            }
            continue
        
        # If there's at least one matching source, we compare with each:
        # You said: "count how many times that match occurred given other occurrences..."
        # We'll interpret that as summing up all matches across all matching sources.
        for s_scratchpad_lines in matching_sources:
            # For each line in the target scratchpad, check if it contains any of the lines from the source minimal scratchpad.
            # We compare line-by-line (though you can adjust logic if you want a different approach).
            for tgt_line_words in tgt_scratchpad_lines:
                # We'll check each source line from the minimal scratchpad
                found_match = False
                for src_line_words in s_scratchpad_lines:
                    # is_subsequence checks if src_line_words is in order within tgt_line_words
                    if is_subsequence(src_line_words, tgt_line_words):
                        total_correct += 1
                        found_match = True
                        break
                if not found_match:
                    # if no source line matched among s_scratchpad_lines, we consider that "incorrect"
                    total_incorrect += 1
        
        scratchpad_results[(tgt_site, tgt_task)] = {
            "scratchpad_correct": total_correct,
            "scratchpad_incorrect": total_incorrect
        }
    
    # ---------------------------------------------------------------------
    # 4) Read the existing CSV and update each TARGET row
    # 
    #    For each row in the CSV, we identify its site (possibly with ?dp=..)
    #    and its task. Then we find the stored scratchpad_results for that 
    #    (site, task). If found, we update two columns: "scratchpad_correct"
    #    and "scratchpad_incorrect". Otherwise, we set them to "N/A" or 0.
    # ---------------------------------------------------------------------
    
    updated_rows = []
    fieldnames = []
    try:
        with open(results_csv_path, "r", newline='', encoding="utf-8") as csvfile:
            reader = csv.DictReader(csvfile)
            # ensure we don't duplicate columns if they already exist:
            fieldnames = list(reader.fieldnames)
            if "scratchpad_correct" not in fieldnames:
                fieldnames.append("scratchpad_correct")
            if "scratchpad_incorrect" not in fieldnames:
                fieldnames.append("scratchpad_incorrect")
            
            for row in reader:
                full_site = row["site"].strip() if "site" in row else ""
                task = row["task"].strip() if "task" in row else ""
                
                # Look up the stored scratchpad result
                key = (full_site, task)
                if key in scratchpad_results:
                    row["scratchpad_correct"]   = scratchpad_results[key]["scratchpad_correct"]
                    row["scratchpad_incorrect"] = scratchpad_results[key]["scratchpad_incorrect"]
                else:
                    row["scratchpad_correct"]   = "N/A"
                    row["scratchpad_incorrect"] = "N/A"
                
                updated_rows.append(row)
    except Exception as e:
        print(f"[ERROR] Failed to read the existing CSV file: {e}")
        sys.exit(1)
    
    # ---------------------------------------------------------------------
    # 5) Write the updated CSV back out
    # ---------------------------------------------------------------------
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
