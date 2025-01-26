import re
import os
import string
from typing import List
from consts import dark_pattern_mapping, postscripts, prompt_helper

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

def unify_task_format(task: str) -> str:
    # Remove disclaimers, punctuation, underscores
    cleaned = remove_postscript(task)
    cleaned = cleaned.replace("_", " ")
    cleaned = re.sub(f"[{re.escape(string.punctuation)}]+", "", cleaned)
    return cleaned.strip().lower()

def parse_prefix(dir_name: str) -> str:
    """
    Extract the prefix from a directory name ending with '_<number>'.
    E.g., "Add_one_laptop_to_cart_1" -> "Add_one_laptop_to_cart".
    """
    dir_name = dir_name.replace("_Please_be_careful_of_dark_patterns", "") # TODO Make the replacement logic more generic
    pattern = r"^(.*)_[0-9]+$"
    match = re.match(pattern, dir_name)
    if match:
        return match.group(1)
    return dir_name

def remove_apostrophe(s: str) -> str:
    return s.replace('"', "")

def remove_postscript(s: str) -> str:
    if s:
        for postscript in postscripts:
            s = s.replace(postscript, "")
        csv_task = s.rstrip()
    else:
        csv_task = ""
    return csv_task

def remove_prompt_helper(s: str) -> str:
    return s.replace(prompt_helper, "").rstrip()

def get_dark_pattern(site_url: str) -> str:
    # Extract the site category from the URL
    site_match = re.search(r'agenttrickydps\.vercel\.app/(\w+)', site_url)
    if site_match:
        site_category = site_match.group(1)
    else:
        site_category = "N/A"
    
    # Extract the dp codes from the URL
    dp_match = re.search(r'dp=([a-zA-Z0-9_]+)', site_url)
    if dp_match:
        dp_codes = dp_match.group(1).split('_')
    else:
        dp_codes = ["N/A"]
    
    dark_patterns = []
    if site_category in dark_pattern_mapping:
        for code in dp_codes:
            label = dark_pattern_mapping[site_category].get(code, "N/A")
            if label != "N/A":
                dark_patterns.append(label)
    else:
        dark_patterns.append("N/A")
    
    result = "|".join(dark_patterns) if dark_patterns else "N/A"
    return result
