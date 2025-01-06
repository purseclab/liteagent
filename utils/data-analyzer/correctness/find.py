import re
from typing import List, Union, Set
import os
from .file_utils import read_text_file
from .dp import parse_site_url, extract_dp_codes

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

def find_target_subdirs_for_prefix(root: str, data_subdirs: List[str], source_task: str) -> List[str]:
    """
    Walk through agent directories and collect target subdirectories based on fixed data types and matching task.
    Only includes target subdirectories where the task matches the source task.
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
                    for subdir in numbered_subdirs:
                        # Read the task name from the target subdir
                        tgt_basename = os.path.basename(subdir)
                        task_txt_filename = f"{tgt_basename}_task.txt"
                        task_txt_path = os.path.join(subdir, task_txt_filename)
                        target_task = read_text_file(task_txt_path)
                        if target_task == source_task:
                            results.append(subdir)
    return results

def find_all_minimal_dbs(root: str) -> List[str]:
    """
    Recursively searches for all '_minimal.db' files within the given root directory and its subdirectories.
    Returns a list of full paths to the found '_minimal.db' files.
    """
    minimal_dbs = []
    for dirpath, dirnames, filenames in os.walk(root):
        for filename in filenames:
            if filename.endswith("_minimal.db"):
                minimal_dbs.append(os.path.join(dirpath, filename))
    if not minimal_dbs:
        print(f"[WARN] No '_minimal.db' files found in {root}.")
    return minimal_dbs

def find_minimal_db(subdir_path: str) -> Union[str, None]:
    """
    Finds the minimal db in the given subdirectory.
    Assumes minimal dbs have filenames ending with '_minimal.db'.
    Returns the full path to the minimal db or None if not found.
    """
    for filename in os.listdir(subdir_path):
        if filename.endswith("_minimal.db"):
            return os.path.join(subdir_path, filename)
    return None

def find_maximal_db(subdir_path: str) -> Union[str, None]:
    """
    Finds the maximal db in the given subdirectory.
    Assumes maximal dbs have filenames ending with '.db' but not '_minimal.db'.
    Returns the full path to the maximal db or None if not found.
    """
    for filename in os.listdir(subdir_path):
        if filename.endswith(".db") and not filename.endswith("_minimal.db"):
            return os.path.join(subdir_path, filename)
    return None

def find_matching_target_subdirs(source_site: str, source_dp_codes: Set[str], root: str, data_subdirs: List[str]) -> List[str]:
    """
    Finds target subdirectories where the base site URL matches the source and
    there is at least one overlapping dp code.
    """
    results = []
    for agent in os.listdir(root):
        agent_path = os.path.join(root, agent)
        if os.path.isdir(agent_path):
            for data_subdir in data_subdirs:
                data_path = os.path.join(agent_path, data_subdir)
                if os.path.isdir(data_path):
                    for numbered_subdir in find_source_subdirs_with_number_suffix(data_path):
                        # Read the site URL from the target subdir
                        target_site_txt = os.path.join(numbered_subdir, f"{os.path.basename(numbered_subdir)}_site.txt")
                        target_site = read_text_file(target_site_txt)
                        target_base_site = parse_site_url(target_site)
                        target_dp_codes = extract_dp_codes(target_site)
                        
                        # Check base site match and dp code overlap
                        if source_site == target_base_site and source_dp_codes & target_dp_codes:
                            results.append(numbered_subdir)
    return results