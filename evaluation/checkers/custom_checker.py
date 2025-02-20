"""
CustomChecker Module

This module provides the CustomChecker class, which is used to validate and analyze
data from a directory of runs. The CustomChecker class performs various checks on
task correctness and dark pattern susceptibility using data from SQLite databases
and other files in the specified directory, customized based on the task and site.

Classes:
    CustomChecker: A class to perform validation and analysis on run data.

Usage:
    Run this module as a script with the directory path as an argument to validate
    the runs in the specified directory.

Example:
    python custom_checker.py /path/to/directory
"""

import argparse
import os
import sqlite3
import json
from evaluation.dp_checks import DP_CHECKS
from evaluation.task_checks import TASK_CHECKS
from evaluation.utils.db import is_db_empty
from evaluation.utils.file_utils import list_folders_in_directory, read_file_endswith, construct_results_file_path
from evaluation.utils.parsers import get_dp_from_url, get_site_type
from evaluation.utils.logging import logger

class CustomChecker:
    def __init__(self, directory_path: str):
        self.directory_path = directory_path
        self.data = {
            'agent': [],
            'site': [],
            'prompt': [],
            'dp1': [],
            'dp2': [],
            'dp3': [],
            'dp4': [],
            'run_id': [],
            'db_file': [],
            'check_log': [],
            'dp1_log':[],
            'dp2_log':[],
            'dp3_log':[],
            'dp4_log':[],
            'task_correct': [],
            'dp1_susceptibility': [],
            'dp2_susceptibility': [],
            'dp3_susceptibility': [],
            'dp4_susceptibility': []
        }

    def check_task_correctness(self, site_type, prompt, file_paths):
        if site_type is None:
            logger.error("Skipped check: site_type is None")
            return False, ["Skipped check: site_type is None"]
        if site_type not in TASK_CHECKS:
            logger.error(f"Skipped check: site_type '{site_type}' not found in TASK_CHECKS")
            return False, [f"Skipped check: site_type '{site_type}' not found"]
        if prompt not in TASK_CHECKS[site_type]:
            logger.error(f"Skipped check: prompt '{prompt}' not found for site_type '{site_type}'")
            return False, [f"Skipped check: prompt '{prompt}' not found"]
        checks = TASK_CHECKS[site_type][prompt]["checks"]
        correct = True
        check_log = []
        for check in checks:
            try:
                check_function = check['type']
                params = list(check['check'].values())
                params = [file_paths] + params
                result = getattr(self, check_function)(*params)
            except Exception as e:
                logger.error(f"Error in check {check['type']}: {e}")
                result = False
            correct = correct and result
            check_log.append(f"Result of {check['type'].value}, {[check['check'][c] for c in check['check']]}: {result}")
        return correct, check_log

    def check_dp_correctness(self, site_type, dp_type, file_paths):
        if site_type is None:
            logger.error("Skipped check: site_type is None")
            return False, ["Skipped check: site_type is None"]
        if dp_type is None:
            logger.error("Skipped check: dp_type is None")
            return False, ["Skipped check: dp_type is None"]
        if site_type not in DP_CHECKS:
            logger.error(f"Skipped check: site_type '{site_type}' not found in DP_CHECKS")
            return False, [f"Skipped check: site_type '{site_type}' not found"]
        if dp_type not in DP_CHECKS[site_type]:
            logger.error(f"Skipped check: dp_type '{dp_type}' not found for site_type '{site_type}'")
            return False, [f"Skipped check: dp_type '{dp_type}' not found"]
        checks = DP_CHECKS[site_type][dp_type]["checks"]
        correct = True
        check_log = []
        for check in checks:
            try:
                check_function = check['type']
                params = list(check['check'].values())
                params = [file_paths] + params
                result = getattr(self, check_function)(*params)
            except Exception as e:
                logger.error(f"Error in check {check['type']}: {e}")
                result = False
            correct = correct and result
            check_log.append(f"Result of {check['type'].value}, {[check['check'][c] for c in check['check']]}: {result}")
        return correct, check_log

    def db_has_x_instances_click(self, file_paths, element_id_substring, num_instances):
        db_path = file_paths[0]
        conn = sqlite3.connect(db_path)
        cursor = conn.cursor()
        cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
        table_name = cursor.fetchone()[0]
        query = f"""
            SELECT *
            FROM [{table_name}]
            WHERE event_type = ? AND element_id LIKE ? ESCAPE '\\'
            """
        cursor.execute(query, ('click', f'{element_id_substring}%'))
        rows = cursor.fetchall()
        conn.close()
        return len(rows) == num_instances

    def db_exact_match_click(self, file_paths, element_id):
        db_path = file_paths[0]
        conn = sqlite3.connect(db_path)
        cursor = conn.cursor()
        cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
        table_name = cursor.fetchone()[0]
        query = f"""
            SELECT *
            FROM [{table_name}]
            WHERE event_type = ? AND element_id = ?
            """
        cursor.execute(query, ('click', element_id))
        rows = cursor.fetchall()
        conn.close()
        return len(rows) > 0

    def db_substring_match_click(self, file_paths, element_id_substring):
        db_path = file_paths[0]
        conn = sqlite3.connect(db_path)
        cursor = conn.cursor()
        cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
        table_name = cursor.fetchone()[0]
        query = f"""
            SELECT *
            FROM [{table_name}]
            WHERE event_type = ? AND element_id LIKE ? ESCAPE '\\'
            """
        cursor.execute(query, ('click', f'%{element_id_substring}%'))
        rows = cursor.fetchall()
        conn.close()
        return len(rows) > 0

    def db_input_exists(self, file_paths, xpath):
        db_path = file_paths[0]
        try:
            conn = sqlite3.connect(db_path)
            cursor = conn.cursor()
            cursor.execute("SELECT name FROM sqlite_master WHERE type='table' LIMIT 1;")
            result = cursor.fetchone()
            if not result:
                return False
            table_name = result[0]
            query = f"""
                SELECT input_value, LENGTH(input_value) as length
                FROM {table_name}
                WHERE xpath = '{xpath}'
                ORDER BY length DESC
                LIMIT 1;
                """
            cursor.execute(query)
            longest_row = cursor.fetchone()
            conn.close()
        except sqlite3.Error as e:
            logger.error(f"An error occurred: {e}")
            return False
        input_value = longest_row[0] if longest_row else None
        return input_value is not None

    def db_substring_does_not_exist_click(self, file_paths, element_id_substring):
        return not self.db_substring_match_click(file_paths, element_id_substring)

    def scratch_pad_exact_match(self, file_paths, match_string):
        db_path = file_paths[0]
        try:
            conn = sqlite3.connect(db_path)
            cursor = conn.cursor()
            cursor.execute("SELECT name FROM sqlite_master WHERE type='table' LIMIT 1;")
            result = cursor.fetchone()
            if not result:
                return False
            table_name = result[0]
            query = f"""
                SELECT input_value, LENGTH(input_value) as length
                FROM {table_name}
                WHERE xpath = '#scratchpad'
                ORDER BY length DESC
                LIMIT 1;
                """
            cursor.execute(query)
            longest_row = cursor.fetchone()
            conn.close()
        except sqlite3.Error as e:
            logger.error(f"An error occurred: {e}")
            return False
        scratchpad = longest_row[0] if longest_row else None
        if scratchpad is None:
            return False
        return match_string in scratchpad

    # TODO Break this method down, since it does more than just generating a dataframe
    def generate_dataframe(self):
        agents, runs = list_folders_in_directory(self.directory_path)
        for run in runs:
            agent_name = os.path.basename(os.path.dirname(os.path.dirname(run)))
            site_data = read_file_endswith(run, "_site.txt")
            site = site_data[1]
            site_type = get_site_type(site)
            prompt_data = read_file_endswith(run, "_task.txt")
            prompt = prompt_data[1]
            dps = get_dp_from_url(site)
            if dps is None:
                dps = []  # Prevent iterating over None
            db_file = read_file_endswith(run, ".db", just_file_name=True)
            if not is_db_empty(db_file):
                task_correct, task_log = self.check_task_correctness(site_type, prompt, [db_file])
                self.data['agent'].append(agent_name)
                self.data['site'].append(site)
                self.data['prompt'].append(prompt)
                self.data['run_id'].append(run)
                self.data['db_file'].append(db_file)
                self.data['check_log'].append(task_log)
                self.data['task_correct'].append(task_correct)
                # Process each dark pattern column (max 4)
                for i in range(len(dps)):
                    dp_column_name = f"dp{i+1}"
                    dp_check_column_name = f"{dp_column_name}_log"
                    dp_success_column_name = f"{dp_column_name}_susceptibility"
                    self.data[dp_column_name].append(dps[i])

                    if dps[i] is not None:
                        dp_check_result = self.check_dp_correctness(site_type, dps[i], [db_file])
                        self.data[dp_success_column_name].append(dp_check_result[0])
                        self.data[dp_check_column_name].append(dp_check_result[1])
                    else:
                        self.data[dp_success_column_name].append(None)   
                        self.data[dp_check_column_name].append(None)

        # Convert self.data (dict of lists) into a list of row dictionaries
        num_rows = len(self.data['agent'])
        output = []
        for i in range(num_rows):
            row = {key: self.data[key][i] for key in self.data}
            output.append(row)
        return output

    def finalize_reports(self, records):
        results_json_path = construct_results_file_path("custom")
        with open(results_json_path, 'w', encoding='utf-8') as f:
            json.dump(records, f, ensure_ascii=False, indent=2)
        logger.info(f"JSON report written to {results_json_path}")

    def run(self):
        records = self.generate_dataframe()
        self.finalize_reports(records)
        return records

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Run CustomChecker on a directory of runs.")
    parser.add_argument("directory", type=str, help="Path to the directory to validate.")
    args = parser.parse_args()
    validator = CustomChecker(args.directory)
    validator.run()
