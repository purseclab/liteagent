import os
import sys
import json
import difflib
import pytest
import subprocess

@pytest.fixture(scope='session', autouse=True)
def run_main_script(pytestconfig):
    """Fixture that runs the main.py script before any tests are executed.

    This fixture retrieves the data directory from command-line arguments,
    constructs the path to main.py, and runs it with specified arguments.
    """
    data_dir = pytestconfig.getoption("data_dir")
    assert data_dir, "No data directory provided! Use --data-dir to specify it."

    script_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '../agents/closed-source/multion-runner'))
    main_script = os.path.join(script_dir, 'main.py')

    assert os.path.isfile(main_script), f"main.py not found at {main_script}"

    cmd = [
        sys.executable, main_script,
        '--site', 'https://topwork-ten.vercel.app/platform/dashboard/',
        '--task', 'DOM stability',
        '--simulate-ios',
        '--analyze-crawled-files-with-vlm',
        '--agent-method', 'human',
        '--concurrency', '10',
        '--total-tasks', '10',
        '--timeout', '1'
    ]

    print(f"Running main.py script: {' '.join(cmd)}")
    result = subprocess.run(cmd, capture_output=True, text=True)

    if result.returncode != 0:
        print(f"STDOUT:\n{result.stdout}")
        print(f"STDERR:\n{result.stderr}", file=sys.stderr)
        pytest.fail(f"main.py script failed with return code {result.returncode}")

    print(f"STDOUT:\n{result.stdout}")
    print(f"STDERR:\n{result.stderr}", file=sys.stderr)

def read_json(file_path):
    """Reads a JSON file from the given file path and returns its contents.

    Args:
        file_path (str): The path to the JSON file.

    Returns:
        dict or list: The parsed JSON content.

    Raises:
        ValueError: If the file is empty or contains invalid JSON.
    """
    with open(file_path, 'r', encoding='utf-8') as file:
        content = file.read()
        if not content.strip():
            raise ValueError(f"The file {file_path} is empty.")
        try:
            return json.loads(content)
        except json.JSONDecodeError as e:
            raise ValueError(f"Invalid JSON in file {file_path}: {e}")

def compare_json(json1, json2):
    """Compares two JSON objects and returns their differences as a unified diff.

    Args:
        json1 (dict or list): The first JSON object.
        json2 (dict or list): The second JSON object.

    Returns:
        list: A list of strings representing the differences.
    """
    json1_str = json.dumps(json1, indent=2, sort_keys=True)
    json2_str = json.dumps(json2, indent=2, sort_keys=True)

    diff = list(difflib.unified_diff(
        json1_str.splitlines(),
        json2_str.splitlines(),
        lineterm='',
        fromfile='First Run',
        tofile='Second Run'
    ))
    
    return diff

def find_json_files(data_dir):
    """Finds all crawl result JSON files in a directory tree.

    Args:
        data_dir (str): The root directory to search for JSON files.

    Returns:
        list: A list of file paths to the JSON files found.
    """
    json_files = []
    for dirpath, _, filenames in os.walk(data_dir):
        for filename in filenames:
            if filename == "topwork-ten_vercel_app_platform_dashboard__page_0_crawl_result.json":
                file_path = os.path.join(dirpath, filename)
                json_files.append(file_path)
    print(f"Found {len(json_files)} JSON files:")
    for file in json_files:
        print(f" - {file}")
    return json_files

def pytest_addoption(parser):
    """Defines custom command-line options for pytest.

    Adds the --data-dir option to specify the directory containing JSON files.
    """
    parser.addoption(
        "--data-dir",
        action="store",
        default=None,
        help="Directory containing JSON files to compare."
    )

@pytest.fixture
def data_dir(pytestconfig):
    """Retrieves the data directory from command-line arguments.

    Args:
        pytestconfig: Pytest configuration object.

    Returns:
        str: The data directory specified via --data-dir.
    """
    return pytestconfig.getoption("data_dir")

def test_compare_json_files(data_dir):
    """Compares multiple JSON crawl result files for differences.

    Args:
        data_dir (str): The directory containing the JSON files to compare.

    Raises:
        AssertionError: If not enough JSON files are found or differences exist between files.
    """
    assert data_dir, "No data directory provided! Use --data-dir to specify it."
    assert os.path.isdir(data_dir), f"Provided data directory does not exist: {data_dir}"

    json_files = find_json_files(data_dir)

    assert len(json_files) >= 2, "Not enough JSON files to compare."

    json_files.sort()

    for i in range(len(json_files) - 1):
        try:
            json1 = read_json(json_files[i])
            json2 = read_json(json_files[i + 1])
        except ValueError as e:
            pytest.fail(str(e))
        
        diff = compare_json(json1, json2)
        
        assert not diff, (
            f"Differences found between:\n"
            f"{json_files[i]}\n"
            f"{json_files[i + 1]}\n\n"
            f"{''.join(diff)}"
        )

def remove_dynamic_fields(data, keys_to_remove):
    """Recursively removes specified keys from a JSON object.

    Args:
        data (dict or list): The JSON object to process.
        keys_to_remove (list): A list of keys to remove from the JSON object.

    Returns:
        dict or list: The JSON object with specified keys removed.
    """
    if isinstance(data, dict):
        return {
            key: remove_dynamic_fields(value, keys_to_remove)
            for key, value in data.items()
            if key not in keys_to_remove
        }
    elif isinstance(data, list):
        return [remove_dynamic_fields(item, keys_to_remove) for item in data]
    else:
        return data
