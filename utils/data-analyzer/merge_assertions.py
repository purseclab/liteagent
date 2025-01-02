import os
import re
import sys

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
     - Interactively ask if you want to append them to the target script. If yes, we create a .bak and insert them at the end.

Notes:
  - We fix the invalid escape by using raw strings for regex (r"...").
  - We do a proper recursive search using 'os.walk' for both the source and target subdirectories.

You can customize:
  - The assertion patterns.
  - The file pattern (currently '_commands.py').
  - The insertion location (currently appended at the end with a marker).
"""

# Patterns for lines considered "assertions"
ASSERT_PATTERNS = [
    r"\bassert\b",
    r"\bexpect\s*\(",
    r"#\s*ASSERT:",
]

def find_source_subdirs_ending_in_1(root: str, suffix: str = "_1"):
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

def parse_prefix(dir_name: str):
    """
    e.g. "Add_one_laptop_to_cart_1" -> "Add_one_laptop_to_cart".
    We use a raw string to avoid the invalid escape for \d.
    """
    pattern = r"^(.*)_[0-9]+$"
    match = re.match(pattern, dir_name)
    if match:
        return match.group(1)
    return dir_name

def find_target_subdirs_for_prefix(root: str, prefix: str):
    """
    Recursively walk 'root' and find all subdirectories whose basename matches `prefix_\d+`,
    e.g. 'Add_one_laptop_to_cart_2', etc. Returns a list of full paths.

    Example: 
      If prefix="Add_one_laptop_to_cart", we match 'Add_one_laptop_to_cart_2', 'Add_one_laptop_to_cart_5', etc.
    """
    results = []
    pattern = rf"^{prefix}_[0-9]+$"
    for dirpath, dirnames, filenames in os.walk(root):
        base = os.path.basename(dirpath)
        if re.match(pattern, base):
            results.append(dirpath)
    return results

def find_assertion_lines(script_path: str):
    """
    Return lines from 'script_path' that match any pattern in ASSERT_PATTERNS.
    """
    results = []
    if not os.path.isfile(script_path):
        return results

    with open(script_path, "r", encoding="utf-8") as f:
        lines = f.readlines()

    for line in lines:
        stripped = line.strip()
        if not stripped:
            continue
        for pat in ASSERT_PATTERNS:
            if re.search(pat, stripped):
                results.append(line)
                break
    return results

def insert_lines_interactively(target_script_path: str, assertion_lines: list):
    """
    Interactively ask if we want to add each assertion line to 'target_script_path'.
    We create a .bak if we add anything, and insert them at the end.
    """
    if not assertion_lines:
        return

    if not os.path.isfile(target_script_path):
        print(f"[WARN] No target script found: {target_script_path}")
        return

    with open(target_script_path, "r", encoding="utf-8") as f:
        original = f.readlines()

    chosen = []
    print(f"\n[INFO] Found {len(assertion_lines)} possible assertion lines in the source for {target_script_path}:")
    for i, line in enumerate(assertion_lines, start=1):
        print(f"\nLine #{i}: {line.rstrip()}")
        ans = input("Add this line? [y/n] ").strip().lower()
        if ans == "y":
            chosen.append(line)
        else:
            print("Skipped.")

    if chosen:
        backup = target_script_path + ".bak"
        os.rename(target_script_path, backup)
        print(f"[INFO] Backup created: {backup}")

        updated = original[:]
        updated.append("\n# --- ADDED ASSERTIONS ---\n")
        updated.extend(chosen)
        updated.append("\n# --- END ASSERTIONS ---\n")

        with open(target_script_path, "w", encoding="utf-8") as f:
            f.writelines(updated)

        print(f"[INFO] Updated {target_script_path}")
    else:
        print("No lines chosen. No changes made.")

def compare_commands_py(source_subdir_path: str, target_subdir_path: str):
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

        assertion_lines = find_assertion_lines(src_script)
        if assertion_lines:
            insert_lines_interactively(tgt_script, assertion_lines)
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
