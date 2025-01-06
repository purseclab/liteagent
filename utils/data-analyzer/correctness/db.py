import sqlite3
import os
from typing import Set

def load_ids_from_db(db_path: str) -> Set[int]:
    """
    Connects to the SQLite database at db_path and retrieves all unique 'id's.
    Assumes the table has an 'id' column.
    Returns a set of 'id's.
    """
    if not os.path.isfile(db_path):
        print(f"[WARN] Database file does not exist: {db_path}")
        return set()
    
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    # Get the first user-defined table
    cursor.execute("""
        SELECT name
        FROM sqlite_master
        WHERE type='table'
          AND name NOT LIKE 'sqlite_%'
        ORDER BY name
        LIMIT 1
    """)
    row = cursor.fetchone()
    if not row:
        print(f"[WARN] No user-defined tables found in {db_path}.")
        conn.close()
        return set()
    
    table_name = row[0]
    
    try:
        cursor.execute(f"SELECT id FROM \"{table_name}\"")
        rows = cursor.fetchall()
        ids = set()
        for row in rows:
            try:
                ids.add(int(row[0]))
            except ValueError:
                print(f"[ERROR] Non-integer ID '{row[0]}' found in table '{table_name}' in {db_path}. Skipping.")
        conn.close()
        return ids
    except sqlite3.Error as e:
        print(f"[ERROR] Failed to retrieve 'id's from table '{table_name}' in {db_path}: {e}")
        conn.close()
        return set()

