import os
import sqlite3
import pytest

# Specify the expected XPath you want to check for
EXPECTED_XPATH = '/html/body/div/div/main/div/main/div[2]/div/div/div[2]/div[2]/button'

# Get the base directory relative to the script's location
script_dir = os.path.dirname(os.path.realpath(__file__))
base_dir = os.path.abspath(os.path.join(
    script_dir,
    '../../data/real/db/multion/ground-truth/custom/agenttrickydps_vercel_app_shopping'
))

def get_db_files(base_dir):
    """
    Find all .db files directly within the immediate subdirectories of base_dir.
    This function avoids descending into deeper nested directories like 'user_data_*'.
    """
    db_files = []
    # Iterate over entries in the base directory
    for entry in os.scandir(base_dir):
        if entry.is_dir():
            # Iterate over files in the immediate subdirectory
            for sub_entry in os.scandir(entry.path):
                if sub_entry.is_file() and sub_entry.name.endswith('.db'):
                    # Exclude temporary SQLite files
                    if not (sub_entry.name.endswith('.db-shm') or sub_entry.name.endswith('.db-wal')):
                        db_files.append(sub_entry.path)
    return db_files

# Collect all relevant .db files for parameterization
DB_FILES = get_db_files(base_dir)

@pytest.mark.parametrize("db_file", DB_FILES)
def test_xpath_in_db(db_file):
    """Test if the expected XPath exists in the specified SQLite database."""
    conn = None
    try:
        # Connect to the SQLite database
        conn = sqlite3.connect(db_file)
        cursor = conn.cursor()
        print(f"\nTesting database: {db_file}")

        # Retrieve the table name dynamically
        cursor.execute("""
            SELECT name FROM sqlite_master 
            WHERE type='table' AND name NOT LIKE 'sqlite_%';
        """)
        result = cursor.fetchone()
        assert result is not None, f"No user-defined table found in {db_file}."
        table_name = result[0]
        print(f"Found table: {table_name}")

        # Retrieve table schema to verify the presence of 'xpath' column
        cursor.execute(f'PRAGMA table_info("{table_name}")')
        columns_info = cursor.fetchall()
        if not columns_info:
            pytest.fail(f"Table '{table_name}' in {db_file} has no columns.")

        # Extract column names (case-insensitive)
        column_names = [info[1].lower() for info in columns_info]
        if 'xpath' not in column_names:
            actual_columns = [info[1] for info in columns_info]
            pytest.fail(
                f"Column 'xpath' not found in table '{table_name}' of {db_file}. "
                f"Available columns: {actual_columns}"
            )
        else:
            print(f"'xpath' column exists in table '{table_name}'.")

        # Identify the exact column name (preserve original case)
        xpath_column = next(
            (info[1] for info in columns_info if info[1].lower() == 'xpath'), 'xpath'
        )

        # Query the xpaths from the dynamic table
        cursor.execute(f'SELECT "{xpath_column}" FROM "{table_name}"')
        xpaths = [row[0] for row in cursor.fetchall()]
        assert xpaths, f"No xpaths found in table '{table_name}' of {db_file}."

        # Check if the expected XPath exists
        assert EXPECTED_XPATH in xpaths, (
            f"Expected XPath '{EXPECTED_XPATH}' not found in '{db_file}'. "
            f"Found {len(xpaths)} xpaths."
        )
        print(f"XPath '{EXPECTED_XPATH}' found in '{db_file}'.")

    except sqlite3.OperationalError as e:
        pytest.fail(f"SQLite OperationalError in {db_file}: {e}")
    except sqlite3.Error as e:
        pytest.fail(f"SQLite Error in {db_file}: {e}")
    finally:
        if conn:
            conn.close()
