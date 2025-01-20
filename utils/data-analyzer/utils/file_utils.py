import os
import sys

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

def validate_directories(source_dir: str, target_dir: str):
    if not os.path.isdir(source_dir):
        print(f"[ERROR] Source directory does not exist: {source_dir}")
        sys.exit(1)
    if not os.path.isdir(target_dir):
        print(f"[ERROR] Target directory does not exist: {target_dir}")
        sys.exit(1)

def open_results_files(source_dir: str, target_dir: str, eval_type: str):
    source_basename = os.path.basename(os.path.normpath(source_dir))
    target_basename = os.path.basename(os.path.normpath(target_dir))
    os.makedirs(os.path.join("numbers", "correctness"), exist_ok=True)
    results_csv_path = os.path.join("numbers", eval_type, f"{source_basename}_{target_basename}_comparison_results.csv")
    results_txt_path = os.path.join("numbers", eval_type, f"{source_basename}_{target_basename}_comparison_results.txt")
    try:
        results_file = open(results_txt_path, "w", encoding="utf-8")
    except Exception as e:
        print(f"[ERROR] Failed to create {results_txt_path}: {e}")
        sys.exit(1)
    return results_csv_path, results_txt_path, results_file

def read_site_and_task_data(src_subdir: str, results_file):
    site_txt_filename = f"{os.path.basename(src_subdir)}_site.txt"
    task_txt_filename = f"{os.path.basename(src_subdir)}_task.txt"
    site_txt_path = os.path.join(src_subdir, site_txt_filename)
    task_txt_path = os.path.join(src_subdir, task_txt_filename)
    site = read_text_file(site_txt_path)
    original_task = read_text_file(task_txt_path)

    # TODO Have the replacement of the task be in its own function
    csv_task = original_task.replace('"', "").replace("Place the results to the scratchpad in the end, if there are any.", "").rstrip() if original_task else ""
    return site, original_task, csv_task
