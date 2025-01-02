#!/usr/bin/env python3

import os
import re
import sys

"""
Usage:
  python add_assertions_interactive.py /path/to/source_dir

What it does:
  1) Recursively finds all files ending in "_commands.py" under `source_dir`.
  2) For each file, reads it line by line.
  3) For each "action line" (matching ACTION_PATTERN, e.g. "await page."),
     it asks if you'd like to insert an assertion line right after it.
  4) If yes, you type the assertion, and it is inserted into the new output.
  5) Original file is renamed with .bak, and we write the new file with your changes.

You can:
 - Adjust ACTION_PATTERN if you want to detect only certain calls (e.g. "click|goto|fill|press").
 - Modify the assertion insertion logic (indentation, etc.) to suit your style.
 - Remove backups or handle them differently.
"""

# We'll consider any line containing 'await page.' an "action line".
# If you only want specific calls, e.g. "await page.goto", "await page.click", etc.,
# you can do: ACTION_PATTERN = r"await\s+page\.(goto|click|fill|press)\("
ACTION_PATTERN = r"await\s+page\."

def find_commands_files(root: str):
    """
    Recursively walk `root` and return a list of all files whose name ends with "_commands.py".
    That means we capture any nesting levels.
    """
    matches = []
    for dirpath, dirnames, filenames in os.walk(root):
        for fn in filenames:
            if fn.endswith("_commands.py"):
                full_path = os.path.join(dirpath, fn)
                matches.append(full_path)
    return matches

def process_file(file_path: str):
    """
    Read the lines from file_path. For each line that matches our ACTION_PATTERN,
    ask if user wants to insert an assertion. If yes, prompt them for the assertion text
    and insert it right after the action line. 
    Then rename the old file to .bak, write out the new version with inserted assertions.
    """
    if not os.path.isfile(file_path):
        print(f"[WARN] Not a file: {file_path}")
        return

    print(f"\n=== Processing {file_path} ===")
    with open(file_path, "r", encoding="utf-8") as f:
        original_lines = f.readlines()

    new_lines = []
    changed = False  # track if we've actually inserted anything

    for line in original_lines:
        # Always copy the current line.
        new_lines.append(line)

        # Check if it matches our "action" pattern.
        stripped = line.strip()
        if re.search(ACTION_PATTERN, stripped):
            # Found an action line, e.g. 'await page.click("...")'.
            print(f"\nAction line detected:\n  {stripped}")
            answer = input("Insert an assertion after this line? [y/n] ").strip().lower()
            if answer == "y":
                # Ask for the assertion text
                assertion_text = input("Enter your assertion (e.g. 'assert page.url == \"...\"'): ")

                # Determine how many leading spaces to keep indentation consistent
                leading_spaces = len(line) - len(line.lstrip())
                # Build the inserted line 
                inserted_line = " " * leading_spaces + assertion_text + "\n"

                new_lines.append(inserted_line)
                print("Assertion inserted.")
                changed = True

    if not changed:
        print("No changes made to this file.")
        return

    # If we've changed something, rename old file to .bak
    backup_path = file_path + ".bak"
    os.rename(file_path, backup_path)
    print(f"[INFO] Backup created: {backup_path}")

    # Write the new lines to the original path
    with open(file_path, "w", encoding="utf-8") as f:
        f.writelines(new_lines)

    print(f"[INFO] Updated file with inserted assertions: {file_path}")

def main():
    if len(sys.argv) < 2:
        print("Usage: python add_assertions_interactive.py /path/to/source_dir")
        sys.exit(1)

    source_dir = sys.argv[1]
    if not os.path.isdir(source_dir):
        print(f"[ERROR] Not a directory: {source_dir}")
        sys.exit(1)

    # 1) Recursively find files named "*_commands.py"
    commands_files = find_commands_files(source_dir)
    if not commands_files:
        print("[INFO] No '_commands.py' files found in the given directory.")
        return

    print(f"[INFO] Found {len(commands_files)} '_commands.py' files to process:")
    for fpath in commands_files:
        print("  " + fpath)

    # 2) Process each file
    for fpath in sorted(commands_files):
        process_file(fpath)

if __name__ == "__main__":
    main()
