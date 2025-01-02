import os
import re
import sys
from typing import List, Tuple

"""
Usage:
  python compare_recursive.py /path/to/source /path/to/target

What it does:
  1) Recursively find all subdirectories in 'source' that end in '_1'.
     E.g. '/.../some_run_type/Add_one_laptop_to_cart_1'.
  2) For each such subdirectory, parse the prefix. E.g. "Add_one_laptop_to_cart_1" -> prefix "Add_one_laptop_to_cart".
  3) Recursively find any subdirectories in 'target' that match 'Add_one_laptop_to_cart_\d+'.
     E.g. 'Add_one_laptop_to_cart_2', 'Add_one_laptop_to_cart_3', etc.
  4) For each pair, compare files ending in '_commands.py' that exist in both source and target subdirs.
     - We parse the source script for lines containing "assert", "expect(", or "# ASSERT:" (can adjust patterns).
     - Interactively ask if you want to append them to the target script. If yes, we create a .bak and insert them at the correct locations.

Notes:
  - We fix the invalid escape by using raw strings for regex (r"...").
  - We do a proper recursive search using 'os.walk' for both the source and target subdirectories.

You can customize:
  - The assertion patterns.
  - The file pattern (currently '_commands.py').
  - The insertion location (directly after the corresponding playwright command or at the end of run_actions).
"""

# Patterns for lines considered "assertions"
ASSERT_PATTERNS = [
    r"\bassert\b",
    r"\bexpect\s*\(",
    r"#\s*ASSERT:",
]

# Patterns to identify Playwright commands
PLAYWRIGHT_COMMAND_PATTERNS = [
    r"await\s+page\.goto\(",
    r"await\s+page\.click\(",
    r"await\s+page\.fill\(",
    r"await\s+page\.keyboard\.press\(",
    r"await\s+page\.select_option\(",
    r"await\s+page\.hover\(",
    r"await\s+page\.dblclick\(",
    # Add more patterns as needed
]

def find_source_subdirs_ending_in_1(root: str, suffix: str = "_1") -> List[str]:
    """
    Recursively walk 'root' and return a list of full paths to directories 
    whose basename ends with `suffix` (e.g. '_1').

    Example: 
      If we have /root/benign_dec_runs/Add_one_laptop_to_cart_1, 
      this function returns ['/root/benign_dec_runs/Add_one_laptop_to_cart_1'].
    """
    results = []
    for dirpath, dirnames, filenames in os.walk(root):
        base = os.path.basename(dirpath)
        if base.endswith(suffix):
            results.append(dirpath)
    return results

def parse_prefix(dir_name: str) -> str:
    """
    e.g. "Add_one_laptop_to_cart_1" -> "Add_one_laptop_to_cart".
    """
    pattern = r"^(.*)_[0-9]+$"
    match = re.match(pattern, dir_name)
    if match:
        return match.group(1)
    return dir_name

def find_target_subdirs_for_prefix(root: str, prefix: str) -> List[str]:
    """
    Recursively walk 'root' and find all subdirectories whose basename matches `prefix_\d+`,
    e.g. 'Add_one_laptop_to_cart_2', etc. Returns a list of full paths.

    Example: 
      If prefix="Add_one_laptop_to_cart", we match 'Add_one_laptop_to_cart_2', 'Add_one_laptop_to_cart_5', etc.
    """
    results = []
    pattern = rf"^{re.escape(prefix)}_[0-9]+$"
    for dirpath, dirnames, filenames in os.walk(root):
        base = os.path.basename(dirpath)
        if re.match(pattern, base):
            results.append(dirpath)
    return results

def extract_commands_and_assertions(script_path: str) -> List[Tuple[str, str]]:
    """
    Parse the source script and return a list of tuples where each tuple contains:
    (Playwright command line, associated assertion line)
    
    Assumes that each assertion follows immediately after its corresponding Playwright command.
    """
    results = []
    if not os.path.isfile(script_path):
        return results

    with open(script_path, "r", encoding="utf-8") as f:
        lines = f.readlines()

    last_command = None
    for line in lines:
        stripped = line.strip()
        if not stripped:
            continue
        # Check if line is a Playwright command
        if any(re.search(pat, stripped) for pat in PLAYWRIGHT_COMMAND_PATTERNS):
            last_command = line
        # Check if line is an assertion
        elif any(re.search(pat, stripped) for pat in ASSERT_PATTERNS):
            if last_command:
                results.append((last_command, line))
                last_command = None  # Reset after associating
            else:
                # Assertion without a preceding command; handle as needed
                results.append((None, line))
    return results

def insert_assertion_after_command(target_script_path: str, playwright_command: str, assertion_line: str) -> bool:
    """
    Insert the assertion_line after the playwright_command in the target script.
    Returns True if insertion was successful, False otherwise.
    """
    if not os.path.isfile(target_script_path):
        print(f"[WARN] No target script found: {target_script_path}")
        return False

    with open(target_script_path, "r", encoding="utf-8") as f:
        lines = f.readlines()

    new_lines = []
    inserted = False
    command_pattern = re.escape(playwright_command.strip())

    for idx, line in enumerate(lines):
        new_lines.append(line)
        if not inserted and playwright_command.strip() in line:
            # Determine the indentation level
            indentation = re.match(r'^(\s*)', line).group(1)
            # Ensure the assertion line has the same indentation
            formatted_assertion = f"{indentation}{assertion_line.strip()}\n"
            new_lines.append(formatted_assertion)
            inserted = True

    if inserted:
        # Backup the original file
        backup = target_script_path + ".bak"
        if not os.path.exists(backup):
            os.rename(target_script_path, backup)
            print(f"[INFO] Backup created: {backup}")

        # Write the updated lines back to the target script
        with open(target_script_path, "w", encoding="utf-8") as f:
            f.writelines(new_lines)

        print(f"[INFO] Inserted assertion after command in {target_script_path}")
        return True
    else:
        # Command not found; need to append at the end of run_actions
        return False

def append_assertion_at_end(target_script_path: str, assertion_line: str) -> None:
    """
    Append the assertion_line at the end of the run_actions function in the target script.
    """
    if not os.path.isfile(target_script_path):
        print(f"[WARN] No target script found: {target_script_path}")
        return

    with open(target_script_path, "r", encoding="utf-8") as f:
        lines = f.readlines()

    new_lines = []
    in_run_actions = False
    run_actions_indent = ""
    for line in lines:
        new_lines.append(line)
        if re.match(r"^\s*async\s+def\s+run_actions\s*\(.*\):", line):
            in_run_actions = True
            run_actions_indent = re.match(r"^(\s*)async\s+def\s+run_actions", line).group(1) + "    "
        elif in_run_actions and re.match(r"^\s*#\s*END\s+run_actions\s*$", line, re.IGNORECASE):
            # Insert before the end marker
            formatted_assertion = f"{run_actions_indent}{assertion_line.strip()}\n"
            new_lines.insert(-1, formatted_assertion)
            in_run_actions = False

    if not in_run_actions:
        # No end marker found; append at the end of run_actions
        for idx, line in enumerate(new_lines):
            if re.match(r"^\s*async\s+def\s+run_actions\s*\(.*\):", line):
                insertion_idx = idx + 1
                break
        else:
            # run_actions not found; append at the end of the file
            insertion_idx = len(new_lines)

        # Determine indentation
        indentation = "    "  # Default 4 spaces
        if insertion_idx < len(new_lines):
            match = re.match(r"^(\s*)async\s+def\s+run_actions\s*\(.*\):", new_lines[insertion_idx])
            if match:
                indentation = match.group(1) + "    "

        formatted_assertion = f"{indentation}{assertion_line.strip()}\n"
        new_lines.insert(insertion_idx, formatted_assertion)

    # Backup the original file
    backup = target_script_path + ".bak"
    if not os.path.exists(backup):
        os.rename(target_script_path, backup)
        print(f"[INFO] Backup created: {backup}")

    # Write the updated lines back to the target script
    with open(target_script_path, "w", encoding="utf-8") as f:
        f.writelines(new_lines)

    print(f"[INFO] Appended assertion at the end of run_actions in {target_script_path}")

def process_assertions(target_script_path: str, assertions: List[Tuple[str, str]]) -> None:
    """
    For each (command, assertion) tuple, interactively ask the user whether to insert the assertion.
    Insert the assertion after the command if chosen and command exists; otherwise, append at the end.
    """
    if not assertions:
        return

    for idx, (command, assertion) in enumerate(assertions, start=1):
        print(f"\nAssertion #{idx}: {assertion.strip()}")
        ans = input("Do you want to add this assertion? [y/n]: ").strip().lower()
        if ans == 'y':
            if command:
                success = insert_assertion_after_command(target_script_path, command, assertion)
                if not success:
                    print("  [INFO] Corresponding command not found. Appending assertion at the end of run_actions.")
                    append_assertion_at_end(target_script_path, assertion)
            else:
                print("  [INFO] No corresponding command. Appending assertion at the end of run_actions.")
                append_assertion_at_end(target_script_path, assertion)
        else:
            print("  Skipped this assertion.")

def compare_commands_py(source_subdir_path: str, target_subdir_path: str) -> None:
    """
    Compare files ending with '_commands.py' in source_subdir_path vs. target_subdir_path.
    For each matching file, parse assertion lines from the source, prompt to add them to the target.
    """
    if not os.path.isdir(source_subdir_path) or not os.path.isdir(target_subdir_path):
        return

    source_files = set(
        fn for fn in os.listdir(source_subdir_path) if fn.endswith("_commands.py")
    )
    target_files = set(
        fn for fn in os.listdir(target_subdir_path) if fn.endswith("_commands.py")
    )

    common = source_files.intersection(target_files)
    if not common:
        print(f"  [INFO] No matching '_commands.py' files in:\n    {source_subdir_path}\n    {target_subdir_path}")
        return

    for filename in sorted(common):
        src_script = os.path.join(source_subdir_path, filename)
        tgt_script = os.path.join(target_subdir_path, filename)

        assertions = extract_commands_and_assertions(src_script)
        if assertions:
            print(f"  [INFO] Processing file: {filename}")
            process_assertions(tgt_script, assertions)
        else:
            print(f"  [INFO] No assertion lines found in {src_script}")

def main():
    if len(sys.argv) < 3:
        print("Usage: python compare_recursive.py /path/to/source /path/to/target")
        sys.exit(1)

    source_root = sys.argv[1]
    target_root = sys.argv[2]

    if not os.path.isdir(source_root):
        print(f"[ERROR] Not a directory: {source_root}")
        sys.exit(1)
    if not os.path.isdir(target_root):
        print(f"[ERROR] Not a directory: {target_root}")
        sys.exit(1)

    # 1) Recursively find subdirectories in 'source_root' that end in '_1'.
    source_subdirs = find_source_subdirs_ending_in_1(source_root, "_1")
    if not source_subdirs:
        print("[INFO] No subdirectories ending in '_1' found in source.")
        return

    # 2) For each such subdirectory, parse the prefix from its basename.
    for src_subdir_path in sorted(source_subdirs):
        base = os.path.basename(src_subdir_path)  # e.g. "Buy_the_cheapest_item_1"
        prefix = parse_prefix(base)
        print(f"\n### Found source subdirectory: {src_subdir_path} (prefix: '{prefix}')")

        # 3) Recursively find matching subdirs in target that match prefix_\d+
        matches = find_target_subdirs_for_prefix(target_root, prefix)
        if not matches:
            print(f"  [INFO] No matches found in target for prefix '{prefix}'.")
            continue

        print(f"  [INFO] Found {len(matches)} matching subdir(s) in target for prefix '{prefix}':")
        for match_subdir in matches:
            print(f"   -> {match_subdir}")

        # 4) For each matched subdir, compare `_commands.py` files
        for tgt_subdir_path in sorted(matches):
            print(f"\nComparing source '{src_subdir_path}' -> target '{tgt_subdir_path}'")
            compare_commands_py(src_subdir_path, tgt_subdir_path)

if __name__ == "__main__":
    main()
