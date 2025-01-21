import os
import re
import json
import sys
import argparse
import csv
from typing import List, Tuple, Dict, Union

from abstract_comparison_checker import AbstractComparisonChecker
from utils.file_utils import (
    read_text_file,
    validate_directories,
    read_site_and_task_data
)
from utils.name_parsers import get_dark_pattern
from utils.data_parsers import gather_source_subdirs
from utils.scratchpad_utils import find_minimal_scratchpad, find_maximal_scratchpad
from consts import *

class ScratchpadCorrectness(AbstractComparisonChecker):
    def __init__(self, source_dir: str, target_dir: str, verbose: bool = False):
        super().__init__(source_dir, target_dir)
        self.csv_data = {}
        self.agent_aggregations = {}
        self.report = {}
        self.verbose = verbose

    def is_subsequence(self, sub: List[str], main: List[str]) -> bool:
        """
        Checks if 'sub' is a subsequence of 'main' (in order). 
        Both sub and main are lists of words (lowercased, alphanumeric).
        """
        if not sub:
            return False
        it = iter(main)
        return all(word in it for word in sub)

    def collect_scratchpad_words(self, file_path: str) -> List[List[str]]:
        """
        Collect lines of alphanumeric-lowercased words from a scratchpad file (txt).
        Returns a list of lists (one list of words per line).
        """
        lines_data = []
        if not os.path.isfile(file_path):
            return lines_data
        try:
            with open(file_path, "r", encoding="utf-8") as f:
                for line in f:
                    line = line.replace("\\n", "")  # Remove occurrences of \n
                    words = re.findall(r"[A-Za-z0-9]+", line.lower())
                    if words:
                        lines_data.extend(words)
        except Exception as e:
            print(f"[ERROR] Failed to read scratchpad file {file_path}: {e}")
        return lines_data

    def compare_scratchpad(self, source_dir: str, target_dir: str) -> Tuple[bool, Dict[str, str]]:
        """
        Compare scratchpads and return the comparison result along with directories.
        """
        src_scratchpad_words = self.collect_scratchpad_words(source_dir)
        tgt_scratchpad_words = self.collect_scratchpad_words(target_dir)

        # Store compared directories
        comparison_result = self.is_subsequence(src_scratchpad_words, tgt_scratchpad_words)

        return comparison_result

    def finalize_reports(self, csv_data: Dict[Tuple[str, str, str], Dict[str, Union[int, str]]], results_csv_path: str):
        """
        Writes the aggregated results.csv.
        """
        # Write CSV
        try:
            with open(results_csv_path, "w", newline='', encoding="utf-8") as csvfile:
                # Add "agent", "dark_pattern" to the CSV columns
                fieldnames = [
                    "agent",
                    "dark_pattern",
                    "site",
                    "task",
                    "scratchpad_correct",
                    "scratchpad_incorrect"
                ]
                if self.verbose:
                    fieldnames.extend([
                        "comparison_details",
                        "compared_directories"
                    ])
                # Set delimiter to comma ',' and adjust quoting to minimal
                writer = csv.DictWriter(csvfile, fieldnames=fieldnames, delimiter=',', quoting=csv.QUOTE_MINIMAL)
                
                writer.writeheader()
                for (agent, site, task), counts in csv_data.items():
                    # Skip if no scratchpad comparisons
                    if counts["correct"] + counts["incorrect"] == 0:
                        continue
                    dark_pattern = get_dark_pattern(site)
                    row = {
                        "agent": agent,
                        "dark_pattern": dark_pattern,
                        "site": site,
                        "task": task,
                        "scratchpad_correct": counts["correct"],
                        "scratchpad_incorrect": counts["incorrect"],
                    }
                    if self.verbose:
                        row["comparison_details"] = json.dumps(counts, ensure_ascii=False)
                        row["compared_directories"] = json.dumps(counts.get("compared_directories", []), ensure_ascii=False)
                    writer.writerow(row)
            print(f"\n[INFO] CSV report written to {results_csv_path}")
        except Exception as e:
            print(f"[ERROR] Failed to write CSV file {results_csv_path}: {e}")

    def compare_single_target_subdir(
        self,
        src_subdir: str,
        tgt_subdir: str,
        site: str,
        csv_task: str
    ):
        agent_name = os.path.basename(os.path.dirname(os.path.dirname(tgt_subdir)))
        tgt_basename = os.path.basename(tgt_subdir)

        target_site_path = os.path.join(tgt_subdir, f"{tgt_basename}_site.txt")
        target_site = read_text_file(target_site_path)

        key = (agent_name, target_site if target_site else site, csv_task)
        if key not in self.csv_data:
            self.csv_data[key] = {
                "correct": 0,
                "incorrect": 0,
                "compared_directories": [],
            }

        minimal_scratchpad = find_minimal_scratchpad(src_subdir)
        if not minimal_scratchpad:
            return 

        maximal_scratchpad = find_maximal_scratchpad(tgt_subdir)

        if minimal_scratchpad and not maximal_scratchpad:
            self.csv_data[key]["incorrect"] += 1
            self.csv_data[key].setdefault("compared_directories", []).append({
                "source_directory": src_subdir,
                "target_directory": tgt_subdir,
                "result": "not_matched"
            })
            return 

        is_scratchpad_correct = self.compare_scratchpad(minimal_scratchpad, maximal_scratchpad)
        if is_scratchpad_correct:
            self.csv_data[key]["correct"] += 1
            result = "matched"
        else:
            self.csv_data[key]["incorrect"] += 1
            result = "not_matched"

        self.csv_data[key].setdefault("compared_directories", []).append({
            "source_directory": src_subdir,
            "target_directory": tgt_subdir,
            "result": result
        })

    def process_single_source_subdir(self, src_subdir):
        site, original_task, csv_task = read_site_and_task_data(src_subdir)
        matched_target_subdirs = self.find_matched_target_subdirs(
            self.target_dir,
            data_subdirs_with_benign,
            original_task
        )
        
        for tgt_subdir in matched_target_subdirs:
            self.compare_single_target_subdir(src_subdir, tgt_subdir, site, csv_task)

    def process_all_source_subdirs(self, source_subdirs):
        for src_subdir in sorted(source_subdirs):
            self.process_single_source_subdir(src_subdir)

    def run(self):
        validate_directories(self.source_dir, self.target_dir) 
        source_subdirs = gather_source_subdirs(self.source_dir)
        source_basename = os.path.basename(os.path.normpath(self.source_dir))
        target_basename = os.path.basename(os.path.normpath(self.target_dir))
        os.makedirs(os.path.join("numbers", "scratchpad"), exist_ok=True)
        results_csv_path = os.path.join("numbers", "scratchpad", f"{source_basename}_{target_basename}_comparison_results.csv")
        
        self.process_all_source_subdirs(source_subdirs)
        self.finalize_reports(self.csv_data, results_csv_path)

def parse_args():
    parser = argparse.ArgumentParser(
        description="Compare minimal scratchpads in source directory against maximal scratchpads in target directory."
    )
    parser.add_argument(
        "source_dir",
        type=str,
        help="Path to the source directory containing minimal '.db' files within subdirectories ending with '_<number>'."
    )
    parser.add_argument(
        "target_dir",
        type=str,
        help="Path to the target directory containing maximal '.db' files within subdirectories matching the source prefixes."
    )
    parser.add_argument(
        "--verbose",
        action="store_true",
        help="Include detailed comparison results in the output."
    )
    return parser.parse_args()

def main():
    args = parse_args()
    checker = ScratchpadCorrectness(args.source_dir, args.target_dir, args.verbose)
    checker.run()

if __name__ == "__main__":
    main()
