import os
import re
import sys
import sqlite3
import argparse
from typing import List, Dict, Set, Tuple

def find_databases(root: str, db_pattern: str = r".*\.db$") -> List[str]:
    """
    Recursively walk 'root' and return a list of full paths to SQLite '.db' files matching the pattern.
    """
    results = []
    regex = re.compile(db_pattern)
    for dirpath, dirnames, filenames in os.walk(root):
        for filename in filenames:
            if regex.match(filename):
                results.append(os.path.join(dirpath, filename))
    return results

def get_table_name(db_path: str) -> str:
    """
    Retrieves the target table name from the SQLite database.
    Assumes the table has the specific long name provided.
    """
    target_table = "view_my_latest_appointment__write_the_appointment_into_the_scratchpad__place_the_results_to_the_scratchpad_in_the_end__if_there_are_any"
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    cursor.execute("""
        SELECT name
        FROM sqlite_master
        WHERE type='table'
          AND name=?
    """, (target_table,))
    row = cursor.fetchone()
    conn.close()
    if row:
        return row[0]
    else:
        return ""

def load_input_values(db_path: str, table_name: str) -> List[Dict]:
    """
    Loads all input_value entries from the specified table in ascending ID order.
    """
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    query = f"""
        SELECT
            id,
            input_value
        FROM "{table_name}"
        ORDER BY id
    """
    try:
        cursor.execute(query)
        rows = cursor.fetchall()
    except sqlite3.Error as e:
        print(f"[ERROR] Failed to retrieve data from '{table_name}' in {db_path}: {e}")
        conn.close()
        return []
    
    conn.close()

    actions = []
    for row in rows:
        actions.append({
            "id": row[0],
            "input_value": row[1] or ""
        })
    return actions

def get_last_input(actions: List[Dict]) -> Dict:
    """
    Returns the last input_value based on the highest ID.
    """
    if not actions:
        return {}
    return actions[-1]

def get_longest_input(actions: List[Dict]) -> Dict:
    """
    Returns the input_value with the maximum length.
    If multiple entries have the same maximum length, returns the first one encountered.
    """
    if not actions:
        return {}
    longest = max(actions, key=lambda x: len(x["input_value"]))
    return longest

def prompt_user_decision(db_path: str, input_type: str, input_value: str) -> bool:
    """
    Prompts the user to decide whether to keep the input.
    Returns True if the user chooses to keep it, False otherwise.
    """
    print(f"\n--- Decision for {input_type} input in '{db_path}' ---")
    print(f"Input Value:\n{input_value}\n")
    while True:
        user_input = input(f"Do you want to keep this {input_type} input? [y/n]: ").strip().lower()
        if user_input in ('y', 'yes'):
            return True
        elif user_input in ('n', 'no'):
            return False
        else:
            print("Invalid input. Please enter 'y' or 'n'.")

def write_to_scratchpad(db_dir: str, input_value: str):
    """
    Writes the approved input_value to 'scratchpad.txt' in the specified directory.
    If the file already exists, appends the new input.
    """
    scratchpad_path = os.path.join(db_dir, "scratchpad.txt")
    try:
        with open(scratchpad_path, "a", encoding="utf-8") as f:
            f.write(input_value + "\n")
        print(f"[INFO] Written to scratchpad: {scratchpad_path}")
    except Exception as e:
        print(f"[ERROR] Failed to write to scratchpad '{scratchpad_path}': {e}")

def process_database(db_path: str):
    """
    Processes a single database:
    - Extracts input_value entries.
    - Identifies the last and longest inputs.
    - Prompts the user for each decision.
    - Writes approved inputs to scratchpad.txt.
    """
    print(f"\n=== Processing Database: {db_path} ===")
    table_name = get_table_name(db_path)
    if not table_name:
        print(f"[WARN] Target table not found in '{db_path}'. Skipping.")
        return
    
    actions = load_input_values(db_path, table_name)
    if not actions:
        print(f"[INFO] No input_value entries found in '{db_path}'.")
        return
    
    last_input = get_last_input(actions)
    longest_input = get_longest_input(actions)
    
    db_dir = os.path.dirname(db_path)
    
    # To handle cases where last and longest inputs are the same
    decisions_made = set()
    
    # Process Last Input
    if last_input and last_input["input_value"]:
        decision = prompt_user_decision(db_path, "last", last_input["input_value"])
        if decision:
            write_to_scratchpad(db_dir, last_input["input_value"])
            decisions_made.add(last_input["id"])
    
    # Process Longest Input
    if longest_input and longest_input["input_value"] and longest_input["id"] not in decisions_made:
        decision = prompt_user_decision(db_path, "longest", longest_input["input_value"])
        if decision:
            write_to_scratchpad(db_dir, longest_input["input_value"])
            decisions_made.add(longest_input["id"])

def main():
    parser = argparse.ArgumentParser(
        description="Filter inputs from SQLite databases and create scratchpad.txt based on user decisions."
    )
    parser.add_argument(
        "source_dir",
        type=str,
        help="Path to the source directory containing SQLite '.db' files."
    )
    # The user mentioned a target directory in the initial command, but the description focuses on source.
    # If target directory is needed for some reason, it can be added here.
    # parser.add_argument(
    #     "target_dir",
    #     type=str,
    #     help="Path to the target directory containing SQLite '.db' files."
    # )
    
    args = parser.parse_args()
    source_dir = args.source_dir
    
    if not os.path.isdir(source_dir):
        print(f"[ERROR] Source directory does not exist: {source_dir}")
        sys.exit(1)
    
    # Find all '.db' files in the source directory
    db_files = find_databases(source_dir)
    if not db_files:
        print(f"[INFO] No SQLite '.db' files found in '{source_dir}'.")
        sys.exit(0)
    
    print(f"[INFO] Found {len(db_files)} database file(s) to process.")
    
    for db_path in sorted(db_files):
        process_database(db_path)
    
    print("\n=== Processing Complete ===")

if __name__ == "__main__":
    main()

# Removed logic unrelated to creating the scratchpad input
