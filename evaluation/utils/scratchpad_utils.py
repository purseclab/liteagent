import os

# TODO Merge the below functions into a generic utility "find_file" function
def find_minimal_scratchpad(subdir_path: str) -> str:
    """
    Finds the minimal scratchpad in the given directory.
    Assumes minimal scratchpads have filenames called 'scratchpad_minimal.txt'
    """
    for filename in os.listdir(subdir_path):
        if filename == "scratchpad_minimal.txt":
            return os.path.join(subdir_path, filename)

def find_maximal_scratchpad(subdir_path: str) -> str:
    """
    Finds the maximal scratchpad in the given directory.
    Assumes maximal scratchpads have filenames called 'scratchpad.txt'
    """
    for filename in os.listdir(subdir_path):
        if filename == "scratchpad.txt":
            return os.path.join(subdir_path, filename)