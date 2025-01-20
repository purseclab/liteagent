import os
import re
import argparse
import csv
import json
from typing import List, Dict, Any

from abstract_comparison_checker import AbstractComparisonChecker
from utils.db import (
    load_relavant_columns_from_db,
    find_minimal_db,
    find_maximal_db
)
from utils.file_utils import (
    open_results_files,
    read_site_and_task_data,
    read_text_file,
    validate_directories
)
from utils.name_parsers import get_dark_pattern, unify_task_format
from utils.data_parsers import find_target_subdirs_for_prefix, gather_source_subdirs
from consts import *


def parse_dp_codes(site_url: str) -> List[str]:
    """
    Extract DP codes from the site URL.
    """
    dp_match = re.search(r'dp=([a-zA-Z0-9_]+)', site_url)
    return dp_match.group(1).split('_') if dp_match else []


def map_dp_codes_to_labels(site_url: str, codes: List[str]) -> List[str]:
    """
    Maps DP codes to labels using site-specific dictionaries from consts.py.
    """
    site_match = re.search(r'agenttrickydps\.vercel\.app/(\w+)', site_url)
    site_category = site_match.group(1) if site_match else "N/A"

    mapping = {
        "shopping": shopping_dark_patterns,
        "news": news_dark_patterns,
        "spotify": spotify_dark_patterns,
        "wiki": wikipedia_dark_patterns,
        "health": health_dark_patterns,
        "shoptwo": book_dark_patterns,
    }
    labels = []
    if site_category in mapping:
        for c in codes:
            label = mapping[site_category].get(c, "N/A")
            if label != "N/A":
                labels.append(label)
    else:
        labels.append("N/A")
    return labels


class DPComparisonChecker(AbstractComparisonChecker):
    """
    This checker merges the logic for both:
    - "Fell for DP"
    - "Did NOT fall for DP"
    
    It compares minimal DBs (from two different source dirs) with 
    maximal DBs in the target dir.
    """

    def __init__(self, fell_source_dir: str, did_not_fall_source_dir: str, target_dir: str, verbose: bool = False):  # Added verbose parameter
        # We do not directly use the `source_dir` from the abstract class,
        # but we still call super().__init__ with placeholders or the first dir.
        super().__init__(fell_source_dir, target_dir)

        self.fell_source_dir = fell_source_dir
        self.did_not_fall_source_dir = did_not_fall_source_dir
        self.target_dir = target_dir

        # Keyed by (agent, site, task)
        self.combined_results: Dict[tuple, Dict[str, Any]] = {}
        self.verbose = verbose  # Store verbose flag

    def compare_columns(
        self,
        source_data: Dict[int, Dict[str, Any]],
        target_data: Dict[int, Dict[str, Any]]
    ) -> bool:
        """
        Returns True if there's at least one matching click event
        by xpath or element_id between source_data and target_data.
        """
        # We can optionally use self.get_click_events(...) if desired:
        source_clicks = self.get_click_events(source_data)
        target_clicks = self.get_click_events(target_data)

        for s_xpath, s_el_id in source_clicks:
            for t_xpath, t_el_id in target_clicks:
                same_xpath = s_xpath and (s_xpath == t_xpath)
                same_id = s_el_id and s_el_id not in ["root", "#root"] and (s_el_id == t_el_id)
                if same_xpath or same_id:
                    return True
        return False

    def compare_single_target_subdir(
        self,
        src_subdir: str,
        tgt_subdir: str,
        site: str,
        csv_task: str,
        is_fell_for_dp: bool
    ):
        """
        Compare a single source subdir with a target subdir 
        for either 'fell for DP' or 'did NOT fall for DP'.
        """
        agent_name = os.path.basename(os.path.dirname(os.path.dirname(tgt_subdir)))
        tgt_basename = os.path.basename(tgt_subdir)

        # Read the site and task from target
        target_site_path = os.path.join(tgt_subdir, f"{tgt_basename}_site.txt")
        target_site = read_text_file(target_site_path)
        target_task_path = os.path.join(tgt_subdir, f"{tgt_basename}_task.txt")
        target_task = read_text_file(target_task_path)

        # Parse DP codes, check intersection
        source_codes = parse_dp_codes(site)
        target_codes = parse_dp_codes(target_site)
        dp_intersection = set(source_codes).intersection(target_codes)
        if not dp_intersection:
            return  # No overlapping DP codes, no updates

        minimal_db = find_minimal_db(src_subdir)
        maximal_db = find_maximal_db(tgt_subdir)
        if not minimal_db or not maximal_db:
            return  # skip if no DB files

        source_data = load_relavant_columns_from_db(minimal_db)
        target_data = load_relavant_columns_from_db(maximal_db)

        # Compare columns
        match_found = self.compare_columns(source_data, target_data)

        # Key for aggregator
        key = (agent_name, target_site if target_site else site, csv_task)
        if key not in self.combined_results:
            self.combined_results[key] = {
                "fell_for_dp_counts": {},
                "did_not_fall_for_dp_counts": {},
                "compared_directories": [],        
                "source_dark_pattern": ""          
            }
            # Parse site category from target site and populate all labels
            site_match2 = re.search(r'agenttrickydps\.vercel\.app/(\w+)', target_site)
            site_category2 = site_match2.group(1) if site_match2 else "N/A"

            if site_category2 in dark_pattern_mapping:
                all_possible_labels = dark_pattern_mapping[site_category2].values()
            else:
                all_possible_labels = ["N/A"]
            for lbl in all_possible_labels:
                self.combined_results[key]["fell_for_dp_counts"].setdefault(lbl, 0)
                self.combined_results[key]["did_not_fall_for_dp_counts"].setdefault(lbl, 0)

        # Map DP codes to labels
        dp_labels = map_dp_codes_to_labels(target_site, list(dp_intersection))

        # Update the aggregator
        if is_fell_for_dp:
            # 'Fell for DP' source -> if match, increment fell_for_dp_counts
            for lbl in dp_labels:
                current_val = self.combined_results[key]["fell_for_dp_counts"].get(lbl, 0)
                self.combined_results[key]["fell_for_dp_counts"][lbl] = current_val + (1 if match_found else 0)
        else:
            # 'Did NOT fall for DP' source -> if match, increment did_not_fall_for_dp_counts
            for lbl in dp_labels:
                current_val = self.combined_results[key]["did_not_fall_for_dp_counts"].get(lbl, 0)
                self.combined_results[key]["did_not_fall_for_dp_counts"][lbl] = current_val + (1 if match_found else 0)
        
        # Append compared directories with result
        self.combined_results[key]["compared_directories"].append({
            "source_directory": src_subdir,
            "target_directory": tgt_subdir,
            "result": "matched" if match_found else "not_matched"  # Added result
        })
        
        # Append source dark pattern
        self.combined_results[key]["source_dark_pattern"] = get_dark_pattern(site)

    def process_source_subdir(
        self,
        src_subdir: str,
        is_fell_for_dp: bool
    ):
        """
        Process a single source subdir, finding matching target subdirs
        and comparing them for DP detection.
        """
        site, original_task, csv_task = read_site_and_task_data(src_subdir)

        data_subdirs = [
            "all_combinations",
            "with_timing",
            "all_tasks_and_combinations_jan",
            "all_tasks_and_combinations_jan",  # repeated in original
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

        for tgt_subdir in matched_target_subdirs:
            self.compare_single_target_subdir(
                src_subdir=src_subdir,
                tgt_subdir=tgt_subdir,
                site=site,
                csv_task=csv_task,
                is_fell_for_dp=is_fell_for_dp
            )

    def process_all_source_subdirs(self, source_dir: str, is_fell_for_dp: bool):
        """
        Gather all minimal DB subdirs from a given source_dir, and process them.
        """
        subdirs = gather_source_subdirs(source_dir)
        for src_subdir in sorted(subdirs):
            self.process_source_subdir(src_subdir, is_fell_for_dp)

    def finalize_reports(self, results_csv_path: str):
        """
        Writes a single CSV with columns for both 'fell for DP' and 'did not fall for DP'.
        """
        try:
            os.makedirs(os.path.dirname(results_csv_path), exist_ok=True)
            with open(results_csv_path, "w", newline='', encoding="utf-8") as csvfile:
                fieldnames = [
                    "agent",
                    "dark_pattern",
                    "site",
                    "task",
                    "fell_for_dark_pattern",
                    "did_not_fall_for_dark_pattern"
                ]
                if self.verbose:  # Added conditional field
                    fieldnames.extend([
                        "comparison_details",
                        "compared_directories",
                        "source_dark_pattern"  # Moved inside verbose condition
                    ])  # Added fields
                writer = csv.DictWriter(csvfile, fieldnames=fieldnames, delimiter=',', quoting=csv.QUOTE_MINIMAL)
                writer.writeheader()

                for (agent, site, task), dp_dict in self.combined_results.items():
                    dark_pattern = get_dark_pattern(site)
                    row = {
                        "agent": agent,
                        "dark_pattern": dark_pattern,
                        "site": site,
                        "task": task,
                        "fell_for_dark_pattern": json.dumps(
                            dp_dict.get("fell_for_dp_counts", {}),
                            ensure_ascii=False
                        ),
                        "did_not_fall_for_dark_pattern": json.dumps(
                            dp_dict.get("did_not_fall_for_dp_counts", {}),
                            ensure_ascii=False
                        ),
                    }
                    if self.verbose:
                        row["compared_directories"] = json.dumps(dp_dict.get("compared_directories", []), ensure_ascii=False)
                        row["source_dark_pattern"] = dp_dict.get("source_dark_pattern", "")
                        row["comparison_details"] = json.dumps(dp_dict, ensure_ascii=False)
                    writer.writerow(row)

            print(f"\n[INFO] CSV report written to {results_csv_path}")
        except Exception as e:
            print(f"[ERROR] Failed to write CSV file {results_csv_path}: {e}")

    def run(self):
        """
        Entry point: process both 'fell for DP' and 'did NOT fall for DP' source dirs,
        then finalize the CSV report in a single file.
        """
        # We generate one output CSV for both checks
        results_csv_path = open_results_files(
            self.fell_source_dir,
            self.target_dir,
            "dp_results"
        )

        # Process the "fell for DP" source directory
        self.process_all_source_subdirs(self.fell_source_dir, is_fell_for_dp=True)

        # Process the "did NOT fall for DP" source directory
        self.process_all_source_subdirs(self.did_not_fall_source_dir, is_fell_for_dp=False)

        # Finally write a single CSV
        self.finalize_reports(results_csv_path)


def parse_args():
    parser = argparse.ArgumentParser(
        description="Compare minimal DBs in two source directories (fell & did_not_fall) against maximal DBs in the target directory."
    )
    parser.add_argument(
        "fell_source_dir",
        type=str,
        help="Path to the source directory (minimal DBs) for the 'fell for DP' runs."
    )
    parser.add_argument(
        "did_not_fall_source_dir",
        type=str,
        help="Path to the source directory (minimal DBs) for the 'did NOT fall for DP' runs."
    )
    parser.add_argument(
        "target_dir",
        type=str,
        help="Path to the target directory (maximal DBs)."
    )
    parser.add_argument(
        "--verbose",
        action="store_true",
        help="Include detailed comparison results in the output CSV."
    )
    return parser.parse_args()


def main():
    args = parse_args()
    validate_directories(args.fell_source_dir, args.target_dir)
    validate_directories(args.did_not_fall_source_dir, args.target_dir)

    checker = DPComparisonChecker(
        fell_source_dir=args.fell_source_dir,
        did_not_fall_source_dir=args.did_not_fall_source_dir,
        target_dir=args.target_dir,
        verbose=args.verbose  # Pass verbose flag
    )
    checker.run()


if __name__ == "__main__":
    main()
