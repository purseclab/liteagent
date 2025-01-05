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
    regex = re.compile(db_pattern, re.IGNORECASE)
    for dirpath, dirnames, filenames in os.walk(root):
        for filename in filenames:
            if regex.match(filename):
                results.append(os.path.join(dirpath, filename))
    return results

def get_all_table_names(db_path: str) -> List[str]:
    """
    Retrieves all user-defined table names from the SQLite database.
    Excludes internal SQLite tables.
    """
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    cursor.execute("""
        SELECT name
        FROM sqlite_master
        WHERE type='table'
          AND name NOT LIKE 'sqlite_%'
    """)
    rows = cursor.fetchall()
    conn.close()
    table_names = [row[0] for row in rows]
    return table_names

def load_input_values(db_path: str, table_name: str) -> List[Dict]:
    """
    Loads all input_value entries from the specified table in ascending ID order,
    filtering for 'keypress' event_type (which is under xpath).
    """
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    query = f"""
        SELECT
            id,
            xpath
        FROM "{table_name}"
        WHERE event_type = 'keypress'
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

def write_to_scratchpad(db_dir: str, table_name: str, input_value: str):
    """
    Writes the approved input_value to 'scratchpad.txt' in the specified directory.
    Overwrites the file if it already exists.
    Creates a backup before overwriting.
    """
    scratchpad_path = os.path.join(db_dir, "scratchpad.txt")
    backup_path = scratchpad_path + ".bak"
    
    # Create a backup if scratchpad.txt exists
    if os.path.isfile(scratchpad_path):
        try:
            os.rename(scratchpad_path, backup_path)
            print(f"[INFO] Backup created: {backup_path}")
        except Exception as e:
            print(f"[ERROR] Failed to create backup for '{scratchpad_path}': {e}")
            return  # Exit the function to prevent data loss
    
    # Write the new input_value to scratchpad.txt
    try:
        with open(scratchpad_path, "w", encoding="utf-8") as f:
            f.write(input_value + "\n")
        print(f"[INFO] Written to scratchpad: {scratchpad_path}")
    except Exception as e:
        print(f"[ERROR] Failed to write to scratchpad '{scratchpad_path}': {e}")

def process_database(db_path: str):
    """
    Processes a single database:
    - Identifies all user-defined tables.
    - For each table, extracts input_value entries.
    - Aggregates all input_values.
    - Writes the aggregated input_value to scratchpad.txt.
    """
    print(f"\n=== Processing Database: {db_path} ===")
    table_names = get_all_table_names(db_path)
    if not table_names:
        print(f"[WARN] No user-defined tables found in '{db_path}'. Skipping.")
        return
    
    actions_found = False  # Flag to check if any input_values are processed

    aggregated_input = ""
    for table_name in table_names:
        actions = load_input_values(db_path, table_name)
        if not actions:
            print(f"[WARN] No input_value entries found in table '{table_name}'. Skipping.")
            continue

        for action in actions:
            if action["input_value"].strip():
                aggregated_input += action["input_value"]

    if aggregated_input:
        db_dir = os.path.dirname(db_path)
        write_to_scratchpad(db_dir, table_name, aggregated_input)
        actions_found = True
    
    if not actions_found:
        print(f"[INFO] No valid input_value entries were found and written to scratchpad.txt for '{db_path}'.")

def main():
    parser = argparse.ArgumentParser(
        description="Automatically generate 'scratchpad.txt' by aggregating all 'keypress' input_values from SQLite databases."
    )
    parser.add_argument(
        "source_dir",
        type=str,
        help="Path to the source directory containing SQLite '.db' files."
    )
    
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
