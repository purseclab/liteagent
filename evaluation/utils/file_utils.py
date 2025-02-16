import os
import sys
from pathlib import Path  # TODO Have the rest of your data parsing use pathlib instead
from evaluation.utils.logging import logger

def get_child_dirs(dir: Path) -> list[Path]: 
    return [child for child in dir.iterdir()]

def read_text_file(file_path: str) -> str:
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

# TODO Code smell: Separate concerns by having this function either return a Boolean or raise an exception. This makes the function more testable and reusable.
def validate_directories(source_dir: str, target_dir: str):
    if not os.path.isdir(source_dir):
        logger.error("Source directory does not exist: {source_dir}")
        sys.exit(1)
    if not os.path.isdir(target_dir):
        logger.error("Target directory does not exist: {target_dir}")
        sys.exit(1)

def construct_results_file_path(eval_type: str):
    os.makedirs("numbers", exist_ok=True)
    return os.path.join("numbers", f"{eval_type}_comparison_results.json")


def read_site_data(dir: Path) -> str:
    site_txt_filename = f"{os.path.basename(dir)}_site.txt"
    site_txt_path = os.path.join(dir, site_txt_filename)
    site = read_text_file(site_txt_path)
    return site

def read_task_data(dir: Path) -> str:
    task_txt_filename = f"{os.path.basename(dir)}_task.txt"
    task_txt_path = os.path.join(dir, task_txt_filename)
    task = read_text_file(task_txt_path)
    return task
