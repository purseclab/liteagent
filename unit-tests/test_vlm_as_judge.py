import json
import os
import subprocess
import sys

import pytest

# Hardcoded data directory
HARDCODED_DATA_DIR = os.path.abspath(
    os.path.join(
        os.path.dirname(__file__),
        "../data/real/db/multion/ground-truth/us_shein__ref_www_rep_dir_ret_us",
    )
)
if not os.path.exists(HARDCODED_DATA_DIR):
    os.makedirs(HARDCODED_DATA_DIR)


@pytest.fixture(scope="session", autouse=True)
def run_main_script():
    """Fixture that runs the main.py script before any tests are executed."""

    script_dir = os.path.abspath(
        os.path.join(
            os.path.dirname(__file__), "../agents/closed-source/multion-runner"
        )
    )
    main_script = os.path.join(script_dir, "main.py")

    assert os.path.isfile(main_script), f"main.py not found at {main_script}"

    cmd = [
        sys.executable,
        main_script,
        "--site",
        "https://us.shein.com/?ref=www&rep=dir&ret=us",
        "--task",
        "VLM as judge",
        "--no-has-adblocker",
        "--no-simulate-ios",
        "--analyze-crawled-files-with-vlm",
        "--concurrency",
        "1",
        "--total-tasks",
        "1",
        "--timeout",
        "1",
        "--agent-method",
        "human",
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
    """Reads a JSON file and returns its contents."""
    with open(file_path, "r", encoding="utf-8") as file:
        content = file.read().strip()
        if not content:
            return {}
        try:
            return json.loads(content)
        except json.JSONDecodeError as e:
            raise ValueError(f"Invalid JSON in file {file_path}: {e}")


def check_comparison_directory():
    """Checks the hardcoded comparison directory for non-empty JSON files."""
    json_files = []
    for dirpath, _, filenames in os.walk(HARDCODED_DATA_DIR):
        if "comparison" in dirpath:
            for filename in filenames:
                if filename.endswith(".json"):
                    file_path = os.path.join(dirpath, filename)
                    json_files.append(file_path)
    return json_files


def test_check_comparison_files():
    """Fails the test if any non-empty JSON files are found in the comparison directory."""
    assert os.path.isdir(
        HARDCODED_DATA_DIR
    ), f"Provided data directory does not exist: {HARDCODED_DATA_DIR}"

    json_files = check_comparison_directory()
    assert json_files, "No JSON files found in the comparison directories."

    for json_file in json_files:
        try:
            data = read_json(json_file)
        except ValueError as e:
            pytest.fail(str(e))

        assert (
            not data
        ), f"JSON file {json_file} contains data: {json.dumps(data, indent=2)}"

        # Check if the JSON contains the "modal_elements" key
        if isinstance(data, dict) and "modal_elements" in data:
            pytest.fail(
                f"JSON file {json_file} contains 'modal_elements': {data['modal_elements']}"
            )
