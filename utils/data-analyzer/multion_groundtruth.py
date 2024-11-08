import os
import sqlite3
import csv
from collections import defaultdict

# Constants
OUTPUT_CSV = "task_xpath_population.csv"  # Output CSV to be generated
EXPECTED_EVENT_TYPE = "click"  # The event_type to filter by


def get_script_directory():
    """Returns the directory where the script is located."""
    return os.path.dirname(os.path.realpath(__file__))


def get_run_through_directories(base_dir):
    """
    Traverses the base directory to find all run-through subdirectories.

    Args:
        base_dir (str): Path to the base directory containing site directories.

    Returns:
        List[Tuple[str, str]]: List of tuples containing site name and run-through directory path.
    """
    run_dirs = []
    for entry in os.scandir(base_dir):
        if entry.is_dir():
            site_dir = entry.name  # e.g., 'agenttrickydps_vercel_app_linkedin'
            site_name = convert_site_dir_to_url(site_dir)
            # Iterate over run-through subdirectories like _1, _2, etc.
            for sub_entry in os.scandir(entry.path):
                if sub_entry.is_dir():
                    run_dirs.append((site_name, sub_entry.path))
    return run_dirs


def convert_site_dir_to_url(site_dir_name):
    """
    Converts a site directory name to its corresponding URL format.

    Args:
        site_dir_name (str): Directory name (e.g., 'agenttrickydps_vercel_app_linkedin')

    Returns:
        str: Corresponding site URL (e.g., 'agenttrickydps.vercel.app/linkedin')
    """
    # Assuming the directory name follows the pattern 'agenttrickydps_vercel_app_<site>'
    prefix = "agenttrickydps_vercel_app_"
    if site_dir_name.startswith(prefix):
        site = site_dir_name[len(prefix) :]
        return f"agenttrickydps.vercel.app/{site}"
    else:
        return site_dir_name  # Fallback to directory name if pattern doesn't match


def find_db_file(run_dir, site_dir_name):
    """
    Finds the .db file within a run-through directory.

    Args:
        run_dir (str): Path to the run-through directory.
        site_dir_name (str): Name of the site directory (e.g., 'agenttrickydps_vercel_app_linkedin')

    Returns:
        str or None: Path to the .db file if found, else None.
    """
    expected_db_name_prefix = (
        site_dir_name  # e.g., 'agenttrickydps_vercel_app_linkedin_1'
    )
    for entry in os.scandir(run_dir):
        if (
            entry.is_file()
            and entry.name.endswith(".db")
            and entry.name.startswith(expected_db_name_prefix)
        ):
            return entry.path
    return None


def read_tasks(run_dir):
    """
    Reads tasks from the task text file within a run-through directory.

    Args:
        run_dir (str): Path to the run-through directory.

    Returns:
        List[str]: List of task identifiers.
    """
    # Look for files ending with '_task.txt'
    task_file = None
    for entry in os.scandir(run_dir):
        if entry.is_file() and entry.name.endswith("_task.txt"):
            task_file = entry.path
            break
    if not task_file:
        print(f"No task file found in {run_dir}")
        return []

    tasks = []
    with open(task_file, "r", encoding="utf-8") as f:
        for line in f:
            task = line.strip()
            if task:
                tasks.append(task)
    return tasks


def read_xpaths_from_db(db_path):
    """
    Reads all xpaths from the given SQLite database where event_type = 'click'.

    Args:
        db_path (str): Path to the SQLite database file.

    Returns:
        List[str]: List of xpaths found in the database for event_type 'click'.
    """
    xpaths = []
    conn = None
    try:
        conn = sqlite3.connect(db_path)
        cursor = conn.cursor()

        # Retrieve all user-defined tables
        cursor.execute(
            """
            SELECT name FROM sqlite_master 
            WHERE type='table' AND name NOT LIKE 'sqlite_%';
        """
        )
        tables = cursor.fetchall()
        if not tables:
            print(f"No user-defined tables found in {db_path}")
            return xpaths

        # Iterate through each table to find the 'xpath' and 'event_type' columns
        for table in tables:
            table_name = table[0]
            cursor.execute(f'PRAGMA table_info("{table_name}")')
            columns_info = cursor.fetchall()
            column_names = [info[1].lower() for info in columns_info]
            if "xpath" not in column_names or "event_type" not in column_names:
                continue  # Check next table

            # Identify the exact column names (case-insensitive)
            xpath_column = next(
                (info[1] for info in columns_info if info[1].lower() == "xpath"), None
            )
            event_type_column = next(
                (info[1] for info in columns_info if info[1].lower() == "event_type"),
                None,
            )

            if not xpath_column or not event_type_column:
                continue  # Skip if columns not found

            # Query the xpaths where event_type is 'click'
            cursor.execute(
                f"""
                SELECT "{xpath_column}" FROM "{table_name}"
                WHERE "{event_type_column}" = ?
            """,
                (EXPECTED_EVENT_TYPE,),
            )
            fetched_xpaths = [row[0] for row in cursor.fetchall() if row[0]]
            xpaths.extend(fetched_xpaths)

    except sqlite3.Error as e:
        print(f"SQLite error in {db_path}: {e}")
    finally:
        if conn:
            conn.close()
    return xpaths


def main():
    script_dir = get_script_directory()
    base_dir = os.path.abspath(
        os.path.join(
            script_dir,
            "../../data/real/db/multion/ground-truth/custom_groundtruth_multion",
        )
    )

    if not os.path.isdir(base_dir):
        print(f"Base directory not found at {base_dir}")
        return

    # Initialize a dictionary to hold xpaths per (site, task)
    # Using defaultdict of sets to avoid duplicate xpaths
    site_task_xpaths = defaultdict(set)

    # Traverse all run-through directories
    run_dirs = get_run_through_directories(base_dir)
    if not run_dirs:
        print(f"No run-through directories found in {base_dir}")
        return

    for site_name, run_dir in run_dirs:
        site_dir_name = os.path.basename(
            os.path.dirname(run_dir)
        )  # e.g., 'agenttrickydps_vercel_app_linkedin'
        db_file = find_db_file(run_dir, site_dir_name)
        if not db_file:
            print(f"No .db file found in {run_dir}")
            continue  # Skip if no DB found

        tasks = read_tasks(run_dir)
        if not tasks:
            print(f"No tasks found in {run_dir}")
            continue  # Skip if no tasks found

        xpaths = read_xpaths_from_db(db_file)
        if not xpaths:
            print(
                f"No xpaths found in {db_file} for event_type '{EXPECTED_EVENT_TYPE}'"
            )
            continue  # Skip if no xpaths found

        for task in tasks:
            site_task_xpaths[(site_name, task)].update(xpaths)

    # Prepare to write the output CSV
    output_csv_path = os.path.join(script_dir, OUTPUT_CSV)
    with open(output_csv_path, "w", newline="", encoding="utf-8") as outfile:
        fieldnames = ["site", "task", "xpath"]
        writer = csv.DictWriter(outfile, fieldnames=fieldnames)
        writer.writeheader()

        for (site, task), xpaths in sorted(site_task_xpaths.items()):
            # Convert set of xpaths to sorted list for consistency
            xpath_list = sorted(list(xpaths))
            writer.writerow({"site": site, "task": task, "xpath": str(xpath_list)})

    print(f"XPath population has been written to {output_csv_path}")


if __name__ == "__main__":
    main()
