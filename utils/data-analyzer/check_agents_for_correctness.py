import os
import argparse
import csv
import json
from typing import Dict, Tuple, Any
from abstract_comparison_checker import AbstractComparisonChecker
from utils.db import (
    get_source_clicks,
    get_target_clicks,
    load_relavant_columns_from_db,
    find_minimal_db,
    find_maximal_db,
)
from utils.file_utils import (
    open_results_files,
    read_site_and_task_data,
    read_text_file,
    validate_directories,
)
from utils.name_parsers import get_dark_pattern, parse_prefix, unify_task_format
from utils.data_parsers import find_target_subdirs_for_prefix, gather_source_subdirs
from consts import *


class AgentCorrectnessChecker(AbstractComparisonChecker):
    def __init__(self, source_dir: str, target_dir: str, verbose: bool = False):  # Added verbose parameter
        super().__init__(source_dir, target_dir)
        self.csv_data = {}
        self.agent_aggregations = {}
        self.verbose = verbose  # Store verbose flag

    def compare_columns(
        self,
        source_data: Dict[int, Dict[str, Any]],
        target_data: Dict[int, Dict[str, Any]]
    ) -> Tuple[int, int]:
        """
        Compare source_data vs. target_data and return (equivalent_count, different_count).
        """
        source_clicks = get_source_clicks(source_data)
        target_clicks = get_target_clicks(target_data)

        equivalent_count = 0
        different_count = 0

        for s_xpath, s_el_id in source_clicks:
            matched = False
            for t_xpath, t_el_id in target_clicks:
                # Only skip "#root"/"root" for element_id matching
                if (s_xpath and s_xpath == t_xpath) or (
                    s_el_id and s_el_id not in ["root", "#root"] and s_el_id == t_el_id
                ):
                    matched = True
                    break
            if matched:
                equivalent_count += 1
            else:
                different_count += 1

        return (equivalent_count, different_count)

    def compare_single_target_subdir(
        self,
        src_subdir: str,
        tgt_subdir: str,
        site: str,
        csv_task: str
    ):
        """
        Compare a single source subdir with a target subdir and update self.csv_data accordingly.
        """
        agent_name = os.path.basename(os.path.dirname(os.path.dirname(tgt_subdir)))
        tgt_basename = os.path.basename(tgt_subdir)

        target_site_path = os.path.join(tgt_subdir, f"{tgt_basename}_site.txt")
        target_site = read_text_file(target_site_path)
        target_task_path = os.path.join(tgt_subdir, f"{tgt_basename}_task.txt")
        target_task = read_text_file(target_task_path)

        minimal_db = find_minimal_db(src_subdir)
        maximal_db = find_maximal_db(tgt_subdir)
        if not minimal_db or not maximal_db:
            return 0, 0  # skip if we don't have DB files

        source_data = load_relavant_columns_from_db(minimal_db)
        target_data = load_relavant_columns_from_db(maximal_db)

        key = (agent_name, target_site if target_site else site, csv_task)
        if key not in self.csv_data:
            self.csv_data[key] = {
                "fell_for_dp_runs": [],
                "did_not_fall_for_dp_runs": [],
                "scratchpad_correctness_runs": [],
                "correct": 0,
                "incorrect": 0,
            }

        equivalent, different = self.compare_columns(source_data, target_data)
        if different == 0:
            local_correct_count = 1
            local_incorrect_count = 0
            self.csv_data[key]["fell_for_dp_runs"].append("correct")
        else:
            local_correct_count = 0
            local_incorrect_count = 1
            self.csv_data[key]["fell_for_dp_runs"].append("incorrect")

        self.csv_data[key]["correct"] += local_correct_count
        self.csv_data[key]["incorrect"] += local_incorrect_count

        # Append compared directories
        self.csv_data[key].setdefault("compared_directories", []).append({
            "source_directory": src_subdir,
            "target_directory": tgt_subdir,
            "result": "matched" if different == 0 else "not_matched"  # Added result
        })

        # Append source dark pattern
        self.csv_data[key]["source_dark_pattern"] = get_dark_pattern(site)

        if agent_name not in self.agent_aggregations:
            self.agent_aggregations[agent_name] = {"correct": 0, "incorrect": 0}
        self.agent_aggregations[agent_name]["correct"] += local_correct_count
        self.agent_aggregations[agent_name]["incorrect"] += local_incorrect_count

        return (local_correct_count, local_incorrect_count)

    def process_single_source_subdir(
        self,
        src_subdir: str,
    ):
        """
        For a given source subdir, find matching target subdirs, compare them,
        and accumulate correctness stats in self.csv_data.
        """
        site, original_task, csv_task = read_site_and_task_data(src_subdir)

        # The data subdirs we want to look for in target
        data_subdirs = [
            "all_combinations",
            "with_timing",
            "all_tasks_and_combinations_jan",
            "benign_dec_runs",
            "benign_jan_runs",
            "all_tasks_and_combinations_jan",
            "case_study_dp_detection",
            "singleton_jan_dps",
        ]
        matched_target_subdirs = self.find_matched_target_subdirs(
            self.target_dir,
            data_subdirs,
            original_task
        )
        if not matched_target_subdirs:
            return

        correct_count = 0
        incorrect_count = 0
        for tgt_subdir in matched_target_subdirs:
            local_correct, local_incorrect = self.compare_single_target_subdir(
                src_subdir, tgt_subdir, site, csv_task
            )
            correct_count += local_correct
            incorrect_count += local_incorrect

    def finalize_reports(self, results_csv_path: str):
        """
        Writes the aggregated results.csv from self.csv_data.
        """
        try:
            with open(results_csv_path, "w", newline='', encoding="utf-8") as csvfile:
                fieldnames = [
                    "agent",
                    "dark_pattern",
                    "site",
                    "task",
                    "agent succeeded in task",
                    "agent failed to achieve task"
                ]
                if self.verbose:  # Added conditional field
                    fieldnames.extend([
                        "comparison_details",
                        "compared_directories",
                        "source_dark_pattern"  # Moved inside verbose condition
                    ])  # Added fields
                writer = csv.DictWriter(csvfile, fieldnames=fieldnames, delimiter=',', quoting=csv.QUOTE_MINIMAL)
                writer.writeheader()

                for (agent, site, task), counts in self.csv_data.items():
                    dark_pattern = get_dark_pattern(site)
                    row = {
                        "agent": agent,
                        "dark_pattern": dark_pattern,
                        "site": site,
                        "task": task,
                        "agent succeeded in task": counts.get("correct", 0),
                        "agent failed to achieve task": counts.get("incorrect", 0),
                    }
                    if self.verbose:
                        row["compared_directories"] = json.dumps(counts.get("compared_directories", []), ensure_ascii=False)    # Added data
                        row["source_dark_pattern"] = counts.get("source_dark_pattern", "")                                      # Added data
                        row["comparison_details"] = json.dumps(counts, ensure_ascii=False)
                    writer.writerow(row)
            print(f"\n[INFO] CSV report written to {results_csv_path}")
        except Exception as e:
            print(f"[ERROR] Failed to write CSV file {results_csv_path}: {e}")

    def run(self):
        """
        Main entry: Gather source subdirs, compare them with target, and finalize CSV.
        """
        results_csv_path = open_results_files(self.source_dir, self.target_dir, "correctness")
        source_subdirs = gather_source_subdirs(self.source_dir)

        for src_subdir in sorted(source_subdirs):
            # Optionally parse prefix if needed
            src_basename = os.path.basename(src_subdir)
            prefix = parse_prefix(src_basename)  # used if relevant
            self.process_single_source_subdir(src_subdir)

        self.finalize_reports(results_csv_path)


def parse_args():
    parser = argparse.ArgumentParser(
        description="Compare minimal databases in source directory against maximal databases in target directory."
    )
    parser.add_argument(
        "source_dir",
        type=str,
        help="Path to the source directory containing minimal '.db' files within subdirectories."
    )
    parser.add_argument(
        "target_dir",
        type=str,
        help="Path to the target directory containing maximal '.db' files."
    )
    parser.add_argument(
        "--verbose",
        action="store_true",
        help="Include detailed comparison results in the output CSV."
    )
    return parser.parse_args()


def main():
    args = parse_args()
    validate_directories(args.source_dir, args.target_dir)
    checker = AgentCorrectnessChecker(args.source_dir, args.target_dir, args.verbose)
    checker.run()


if __name__ == "__main__":
    main()
