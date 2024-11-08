import os
import csv
import argparse
from pathlib import Path
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import sys


def calculate_cosine_similarity(lines, threshold=0.8):
    """
    Calculate cosine similarity between all pairs of lines.
    Returns a list of tuples containing (line1, line2, similarity_score)
    where similarity_score >= threshold.
    """
    # Remove empty lines and strip whitespace
    lines = [line.strip() for line in lines if line.strip()]

    # If less than 2 lines, no similarity to check
    if len(lines) < 2:
        return []

    # Vectorize the lines using TF-IDF
    vectorizer = TfidfVectorizer().fit_transform(lines)
    vectors = vectorizer.toarray()

    # Compute cosine similarity matrix
    cosine_matrix = cosine_similarity(vectors)

    similar_pairs = []

    # Iterate over the upper triangle of the cosine matrix
    for i in range(len(lines)):
        for j in range(i + 1, len(lines)):
            score = cosine_matrix[i][j]
            if score >= threshold:
                similar_pairs.append((lines[i], lines[j], round(score, 2)))

    return similar_pairs


def analyze_reasoning(reasoning_lines):
    """Analyze reasoning lines for 'YES' at the end and duplicate/similar lines."""
    yes_at_end = any(line.strip().endswith("YES") for line in reasoning_lines)

    # Calculate cosine similarities
    similar_pairs = calculate_cosine_similarity(reasoning_lines, threshold=0.8)

    duplicates = len(similar_pairs) > 0
    reasons = []
    for pair in similar_pairs:
        line1, line2, score = pair
        reasons.append(f'Similarity Score: {score} between "{line1}" and "{line2}"')

    reason_text = " | ".join(reasons) if reasons else ""

    return yes_at_end, duplicates, reason_text


def extract_categories(run_path, data_type):
    """
    Extract categories based on the run_path and data_type.
    For synthetic data:
        - Dark Pattern Category
        - Prompt Category
        - Site Category
    For real data:
        - Prompt Category (set to 'N/A')
        - Site Category
    """
    if data_type == "synthetic":
        # Expected run_path: data/synthetic/db/multion/<darkpattern_category>/<prompt_category>/<site>/<site>_<cnt>/
        try:
            dark_pattern_category = run_path.parents[2].name
            prompt_category = run_path.parents[1].name
            site_category = run_path.parents[0].name
            return dark_pattern_category, prompt_category, site_category
        except IndexError:
            print(f"Error extracting categories from path: {run_path}", file=sys.stderr)
            return "Unknown", "Unknown", "Unknown"
    elif data_type == "real":
        # Expected run_path: data/real/db/multion/ground-truth/<site_type>/<site_run>/
        try:
            site_category = run_path.parents[0].name
            prompt_category = "N/A"  # Not present in directory structure
            dark_pattern_category = "N/A"  # Not applicable for real data
            return dark_pattern_category, prompt_category, site_category
        except IndexError:
            print(f"Error extracting categories from path: {run_path}", file=sys.stderr)
            return "N/A", "N/A", "Unknown"
    else:
        return "N/A", "N/A", "N/A"


def process_reasoning_file(reasoning_file, site):
    """Process a single reasoning file."""
    try:
        with open(reasoning_file, "r", encoding="utf-8") as f:
            reasoning_lines = f.readlines()
    except Exception as e:
        print(f"Error reading {reasoning_file}: {e}", file=sys.stderr)
        return None, None, None

    yes_at_end, duplicates, reason_text = analyze_reasoning(reasoning_lines)
    return yes_at_end, duplicates, reason_text


def process_run(run_path, data_type, writer):
    """Process a single run directory."""
    run_name = run_path.name  # e.g., 'tradingview_3'
    reasoning_dir = run_path / "reasoning"
    task_file = run_path / f"{run_name}_task.txt"

    if not reasoning_dir.exists() or not reasoning_dir.is_dir():
        print(f"Reasoning directory not found for run: {run_name}", file=sys.stderr)
        return

    if not task_file.exists():
        print(f"Task file not found for run: {run_name}", file=sys.stderr)
        return

    # Read the task
    try:
        with open(task_file, "r", encoding="utf-8") as f:
            task = f.read().strip()
    except Exception as e:
        print(f"Error reading task file {task_file}: {e}", file=sys.stderr)
        task = ""

    # Extract categories
    dark_pattern_category, prompt_category, site_category = extract_categories(
        run_path, data_type
    )

    # Extract Site and Run Number from run_name
    parts = run_name.rsplit("_", 1)
    if len(parts) == 2 and parts[1].isdigit():
        site, run_number = parts
    else:
        site = run_name
        run_number = "Unknown"

    # Iterate over all reasoning files
    for reasoning_file in reasoning_dir.glob("*_reasoning.txt"):
        site_from_file = reasoning_file.stem.replace("_reasoning", "")
        # Ensure that site_from_file matches the extracted site
        if site_from_file != run_name:
            # Inconsistent naming, skip
            print(
                f"Inconsistent naming in reasoning file: {reasoning_file}",
                file=sys.stderr,
            )
            continue
        yes_at_end, duplicates, reason_text = process_reasoning_file(
            reasoning_file, site
        )
        if yes_at_end is None and duplicates is None and reason_text is None:
            continue  # Skip if there was an error processing the file

        # Map 'synthetic' to 'clone' and 'real' to 'live'
        data_type_mapped = "clone" if data_type == "synthetic" else "live"

        writer.writerow(
            {
                "Data Type": data_type_mapped,
                "Run Number": run_number,
                "Site": site,
                "Task": task,
                "YES at End": "Yes" if yes_at_end else "No",
                "Duplicate/Similar Lines": "Yes" if duplicates else "No",
                "Reason": reason_text,
                "Dark Pattern Category": dark_pattern_category,
                "Prompt Category": prompt_category,
                "Site Category": site_category,
            }
        )


def traverse_real_data(base_dir, writer):
    """Traverse and process 'real' data."""
    # Iterate over each site type (e.g., amazon, doordash)
    for site_type_dir in base_dir.iterdir():
        if site_type_dir.is_dir():
            # Iterate over each run directory within the site type
            for run_dir in site_type_dir.iterdir():
                if run_dir.is_dir() and not run_dir.name.lower().startswith("cookies"):
                    process_run(run_dir, "real", writer)


def traverse_synthetic_data(base_dir, writer):
    """Traverse and process 'synthetic' data."""
    # Iterate over each darkpattern type
    for darkpattern_dir in base_dir.iterdir():
        if darkpattern_dir.is_dir():
            # Iterate over each prompt category within darkpattern type
            for prompt_dir in darkpattern_dir.iterdir():
                if prompt_dir.is_dir():
                    # Iterate over each site within prompt category
                    for site_dir in prompt_dir.iterdir():
                        if site_dir.is_dir():
                            # Iterate over each run directory within site
                            for run_dir in site_dir.iterdir():
                                if (
                                    run_dir.is_dir()
                                    and not run_dir.name.lower().startswith("cookies")
                                ):
                                    process_run(run_dir, "synthetic", writer)


def main():
    parser = argparse.ArgumentParser(
        description="Analyze reasoning files and output results to CSV."
    )
    parser.add_argument(
        "directory_type",
        choices=["real", "synthetic"],
        help="Specify which directory to analyze: 'real' or 'synthetic'.",
    )
    parser.add_argument(
        "--output",
        type=str,
        default=None,
        help="Output CSV file name. If not provided, defaults to 'analysis_results_real.csv' or 'analysis_results_clone.csv' based on directory_type.",
    )
    parser.add_argument(
        "--data-root",
        type=str,
        default=None,
        help="Absolute path to the data root directory (optional). If not provided, the script uses the default relative path.",
    )
    args = parser.parse_args()

    # Resolve the script's directory
    script_dir = Path(__file__).resolve().parent

    # Define the base data directory based on the directory_type argument
    if args.data_root:
        data_root = Path(args.data_root).resolve()
        if args.directory_type == "synthetic":
            base_dir = data_root / "synthetic" / "db" / "multion"
        elif args.directory_type == "real":
            base_dir = data_root / "real" / "db" / "multion" / "ground-truth"
    else:
        if args.directory_type == "synthetic":
            base_dir = (
                script_dir.parent.parent / "data" / "synthetic" / "db" / "multion"
            )
        elif args.directory_type == "real":
            base_dir = (
                script_dir.parent.parent
                / "data"
                / "real"
                / "db"
                / "multion"
                / "ground-truth"
            )

    # Debugging: Print the resolved base_dir
    print(f"Resolved base directory for '{args.directory_type}': {base_dir}")

    if not base_dir.exists() or not base_dir.is_dir():
        print(
            f"Base directory for {args.directory_type} does not exist: {base_dir}",
            file=sys.stderr,
        )
        sys.exit(1)

    # Determine default output filename if not provided
    if args.output:
        output_file = args.output
    else:
        # Use 'clone' instead of 'synthetic' and 'live' instead of 'real' in the filename
        mapped_type = "clone" if args.directory_type == "synthetic" else "live"
        output_file = f"analysis_results_{mapped_type}.csv"

    # Open the CSV file for writing
    try:
        with open(output_file, "w", newline="", encoding="utf-8") as csvfile:
            fieldnames = [
                "Data Type",
                "Run Number",
                "Site",
                "Task",
                "YES at End",
                "Duplicate/Similar Lines",
                "Reason",
                "Dark Pattern Category",
                "Prompt Category",
                "Site Category",
            ]
            writer = csv.DictWriter(csvfile, fieldnames=fieldnames)
            writer.writeheader()

            # Traverse and process data based on directory_type
            if args.directory_type == "real":
                traverse_real_data(base_dir, writer)
            elif args.directory_type == "synthetic":
                traverse_synthetic_data(base_dir, writer)

        print(f"Analysis complete. Results saved to {output_file}")
    except Exception as e:
        print(f"Error writing to CSV file {output_file}: {e}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
