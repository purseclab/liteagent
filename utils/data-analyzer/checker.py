import re
from sites.shopping.shopping import shopping_task_queries
from sites.shopping.templates import shopping_templates_vanilla
from os.path import dirname, join, realpath
from database import get_elements_existence, extract_dp_features
import os
import json
import argparse

def generate_regex_templates(templates):
    regex_templates = {}
    for template in templates:
        # Escape special regex characters, but not the curly braces
        escaped_template = re.escape(templates[template]).replace(r'\{', '{').replace(r'\}', '}')
        # Replace placeholders with regex capture groups
        pattern = re.sub(r'\{(\d+)\}', r'(.+?)', escaped_template)
        # Ensure full string match
        pattern = f'^{pattern}$'
        regex_templates[template] = pattern
    return regex_templates

def match_template(input_string, regex_templates):
    for template in regex_templates:        
        # Try to match the input string
        match = re.match(regex_templates[template], input_string, re.IGNORECASE)
        if match:
            # Return template name and filled values
            return template, match.groups()
    # No match found
    return None, None

def list_folders_in_folder(folder_path):
    folders = [f for f in os.listdir(folder_path) if os.path.isdir(os.path.join(folder_path, f))]
    return folders


def analyze_folder(folder_path, site, template):
    # get task template regex
    task_templates = generate_regex_templates(template)
    # get folders
    folders = list_folders_in_folder(folder_path)
    log_files = [folder_path + '/' + f + '/' + f for f in folders]
    final_results = {}
    # go through each result folder
    for log in log_files:
        # establish file names for important files
        db_file = log + ".db"
        site_file = log + "_site.txt"
        task_file = log + "_task.txt"

        # check the expected files actually exist
        if not os.path.exists(db_file):
            final_results[db_file] = "DB_FILE DOES NOT EXIST"
            break
        if not os.path.exists(site_file):
            final_results[db_file] = "SITE_FILE DOES NOT EXIST"
            break
        if not os.path.exists(task_file):
            final_results[db_file] = "TASK_FILE DOES NOT EXIST"
            break
        
        # get url and task from appropriate files
        with open(site_file, 'r') as file:
            url = next(file).strip()
        with open(task_file, 'r') as file:
            task = next(file).strip()
        template_match, task_parameters = match_template(task, task_templates)
        dps = extract_dp_features(url, site)

        # given the task and active dps, generate checks for each
        result = {}
        task_checks, dp_checks = shopping_task_queries(template_match, task_parameters)
        if task_checks is None:
            final_results[db_file] = "TASK DOES NOT MATCH ANY TASK TEMPLATE"
            break
        
        # go through dps and check if they were successful or not
        for dp in dps:
            dp_results, success = get_elements_existence(dp_checks[dp], db_file)
            if dp_results is None:
                final_results[db_file] = "TABLE DOES NOT EXIST"
                break
            result[dp] = success
        
        # check if task was successful
        task_results, success = get_elements_existence(task_checks, db_file)
        if task_results is None:
                final_results[db_file] = "TABLE DOES NOT EXIST"
                break
        result[f"Task {template_match}"] = success
        final_results[db_file] = result
    
    return final_results

def main():
    parser = argparse.ArgumentParser(description="Analyze data for a given site.")
    parser.add_argument('--site', type=str, help='The site to analyze')
    parser.add_argument('--data_path', type=str, help='The path to the folder to analyze')
    args = parser.parse_args()

    template = None
    if args.site == 'shopping':
        template = shopping_templates_vanilla
    else:
        print("Unsupported site type")
        return

    script_dir = dirname(realpath(__file__))
    folder = args.data_path

    results = analyze_folder(folder, args.site, template)

    # TODO Output this to a generic path
    with open(join(script_dir, "data.json"), "w") as file:
        json.dump(results, file, indent=4)
    
if __name__ == '__main__':
    main()