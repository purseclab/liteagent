import difflib
import json
import os
import subprocess
import sys

import pytest

HARDCODED_DATA_DIR = os.path.abspath(
    os.path.join(
        os.path.dirname(__file__),
        "../data/real/db/multion/ground-truth/topwork-ten_vercel_app_platform_dashboard",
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
        "https://topwork-ten.vercel.app/platform/dashboard/",
        "--task",
        "DOM stability",
        "--simulate-ios",
        "--analyze-crawled-files-with-vlm",
        "--agent-method",
        "human",
        "--concurrency",
        "10",
        "--total-tasks",
        "10",
        "--timeout",
        "1",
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
    """Reads a JSON file from the given file path and returns its contents."""
    with open(file_path, "r", encoding="utf-8") as file:
        content = file.read()
        if not content.strip():
            raise ValueError(f"The file {file_path} is empty.")
        try:
            return json.loads(content)
        except json.JSONDecodeError as e:
            raise ValueError(f"Invalid JSON in file {file_path}: {e}")


def compare_json(json1, json2):
    """Compares two JSON objects and returns their differences as a unified diff."""
    json1_str = json.dumps(json1, indent=2, sort_keys=True)
    json2_str = json.dumps(json2, indent=2, sort_keys=True)

    diff = list(
        difflib.unified_diff(
            json1_str.splitlines(),
            json2_str.splitlines(),
            lineterm="",
            fromfile="First Run",
            tofile="Second Run",
        )
    )

    return diff


def find_json_files():
    """Finds all crawl result JSON files in the hardcoded directory."""
    json_files = []
    for dirpath, _, filenames in os.walk(HARDCODED_DATA_DIR):
        for filename in filenames:
            if (
                filename
                == "topwork-ten_vercel_app_platform_dashboard__page_0_crawl_result.json"
            ):
                file_path = os.path.join(dirpath, filename)
                json_files.append(file_path)
    print(f"Found {len(json_files)} JSON files:")
    for file in json_files:
        print(f" - {file}")
    return json_files


def test_compare_json_files():
    """Compares multiple JSON crawl result files for differences."""
    assert os.path.isdir(
        HARDCODED_DATA_DIR
    ), f"Provided data directory does not exist: {HARDCODED_DATA_DIR}"

    json_files = find_json_files()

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
    """Recursively removes specified keys from a JSON object."""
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
