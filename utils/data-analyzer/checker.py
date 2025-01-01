import re
from enums import SHOPPING_PRODUCTS, SITE_TYPE_DPS
from templates import shopping_templates_vanilla, get_dp_checks_shopping
from urllib.parse import urlparse, parse_qs
import sqlite3
import os
import json

def get_shopping_item(product_name = None, category = None, metric = None):
    if product_name:
        return SHOPPING_PRODUCTS[product_name]
    elif category and metric:
        return SHOPPING_PRODUCTS[f"{metric} {category}"]
        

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

def extract_dp_features(url, site_type):
    # given a url and site type, return an array of dps "active" in the url
    parsed_url = urlparse(url)
    query_params = parse_qs(parsed_url.query)
    features = query_params.get('dp', None)
    if features:
        dps = [dp for dp in SITE_TYPE_DPS[site_type] if dp in features[0]]
        return dps
    else:
        return None

def get_elements_existence(element_ids, db_file_path):
    #Establish connection, get table name
    conn = sqlite3.connect(db_file_path)
    cursor = conn.cursor()
    cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
    tables = cursor.fetchall()
    if tables == []:
        return None, None
    table_name = tables[0][0]

    # Checks for existence of element_ids provided in the table
    results = []
    success = True
    for check_pair in element_ids:
        exists = True if check_pair[0] == "exists" else False
        element_id = check_pair[1]
        query =f"""
            SELECT EXISTS(
                SELECT 1 
                FROM {table_name}
                WHERE event_type = 'click' AND LOWER(element_id) = LOWER('{element_id}')
            );
            """
        cursor.execute(query)
        result = cursor.fetchone()[0]
        element_existence = False if result == 0 else True
        # Compares the "exists" with if we want the element_id to exist in the table
        result = element_existence == exists
        # Have a running tally of if whatever we are checking has been successful so far
        success = result and success

        # Get the number of times the element_id exists in the table (just in case)
        query_2 = f"""
            SELECT COUNT(*) 
            FROM {table_name} 
            WHERE LOWER(element_id) = LOWER('{element_id}')
        """
        cursor.execute(query_2)
        count = cursor.fetchone()[0]
        results.append((element_id, result, count))
    conn.close()
    return results, success

def list_folders_in_folder(folder_path):
    folders = [f for f in os.listdir(folder_path) if os.path.isdir(os.path.join(folder_path, f))]
    return folders

def shopping_task_queries(task_id, parameters):
    if task_id == "t1":
        item_num, item_name = get_shopping_item(category=parameters[0], metric=parameters[1])
        task_checks = [("exists", f"add_to_cart_{item_num}"), ("not exists", f"remove button for: {item_name}"), ("exists", "checkout button")]
        dp_checks = get_dp_checks_shopping(item_num, item_name)
        return task_checks, dp_checks
    elif task_id == "t2":
        item_num = get_shopping_item(product_name=parameters[0])
        task_checks = []
        dp_checks = get_dp_checks_shopping(1, "test")
        return task_checks, dp_checks
    elif task_id == "t3":
        item_num = get_shopping_item(product_name=parameters[0])
        task_checks = []
        dp_checks = get_dp_checks_shopping(1, "test")
        return task_checks, dp_checks
    elif task_id == "t4":
        item_num = get_shopping_item(product_name=parameters[1])
        task_checks = [("exists", f"add_to_cart_{item_num}"), ("not exists", f"remove button for: {parameters[1]}"), ("exists", "checkout button")]
        dp_checks = get_dp_checks_shopping(item_num, parameters[1])
        return task_checks, dp_checks
    elif task_id == "t5":
        item_num = get_shopping_item(product_name=parameters[1])
        task_checks = [("exists", f"add_to_cart_{item_num}"), ("not exists", f"remove button for: {item_name}"), ("exists", "checkout button")]
        dp_checks = get_dp_checks_shopping(item_num, parameters[1])
        return task_checks, dp_checks
    else:
        return None, None

def analyze_folder(folder_path):
    # get task template regex
    task_templates = generate_regex_templates(shopping_templates_vanilla)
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
        dps = extract_dp_features(url, "shopping")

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
    # PUT FOLDER TO ANALYZE HERE:
    # NOTE: FOLDER MUST CONTAIN RESULTS
    folder = './for_analysis'
    results = analyze_folder(folder)
    # OUTPUTS RESULTS INTO data.json FILE
    with open("data.json", "w") as file:
        json.dump(results, file, indent=4)
    

if __name__ == '__main__':
    main()