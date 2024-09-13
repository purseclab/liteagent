import os
import json
import difflib
import pytest

def read_json(file_path):
    """Read a JSON file and return its contents."""
    with open(file_path, 'r', encoding='utf-8') as file:
        return json.load(file)

def compare_json(json1, json2):
    """Compare two JSON objects and return their differences."""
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
    """Find all crawl result JSON files in a directory tree."""
    json_files = []
    for dirpath, _, filenames in os.walk(data_dir):
        for filename in filenames:
            if filename.endswith("ten_vercel_app_platform_dashboard__page_0_crawl_result.json"):
                json_files.append(os.path.join(dirpath, filename))
    return json_files

@pytest.fixture
def data_dir(pytestconfig):
    """Fixture to retrieve the data directory from command-line arguments."""
    return pytestconfig.getoption("data_dir")

def test_compare_json_files(data_dir):
    """Test comparing multiple JSON crawl result files for differences."""
    
    # Ensure data_dir is provided
    assert data_dir, "No data directory provided! Use --data-dir to specify it."
    assert os.path.isdir(data_dir), f"Provided data directory does not exist: {data_dir}"

    # Find all relevant JSON files
    json_files = find_json_files(data_dir)
    
    assert len(json_files) >= 2, "Not enough JSON files to compare."

    json_files.sort()

    for i in range(len(json_files) - 1):
        json1 = read_json(json_files[i])
        json2 = read_json(json_files[i + 1])
        
        diff = compare_json(json1, json2)
        
        assert not diff, (
            f"Differences found between:\n"
            f"{json_files[i]}\n"
            f"{json_files[i + 1]}\n\n"
            f"{''.join(diff)}"
        )
