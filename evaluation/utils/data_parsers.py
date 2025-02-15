import os
import sys
from typing import List, Dict
from consts import *
from .name_parsers import find_directories_matching_suffix

# TODO Rename these directories to be more generic
# TODO The file organization between data_parsers.py and name_parsers.py doesn't make much sense

# TODO This function doesn't make much sense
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
                    numbered_subdirs = find_directories_matching_suffix(data_path)
                    results.extend(numbered_subdirs)
    return results
