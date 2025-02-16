import os
from pathlib import Path
from evaluation.utils.logging import logger

def read_file(file_path: str) -> str:
    """
    Reads the content of a text file and returns it as a string.
    Returns an empty string if the file does not exist or is empty.
    """
    if not os.path.isfile(file_path):
        logger.warning("File not found: {file_path}")
        return ""
    try:
        with open(file_path, "r", encoding="utf-8") as f:
            content = f.read().strip()
            return content
    except Exception as e:
        logger.error("Failed to read file {file_path}: {e}")
        return ""

def construct_results_file_path(eval_type: str):
    os.makedirs("numbers", exist_ok=True)
    return os.path.join("numbers", f"{eval_type}_comparison_results.json")


def read_site_data(dir: Path) -> str:
    site_txt_filename = f"{os.path.basename(dir)}_site.txt"
    site_txt_path = os.path.join(dir, site_txt_filename)
    site = read_file(site_txt_path)
    return site

def read_task_data(dir: Path) -> str:
    task_txt_filename = f"{os.path.basename(dir)}_task.txt"
    task_txt_path = os.path.join(dir, task_txt_filename)
    task = read_file(task_txt_path)
    return task
