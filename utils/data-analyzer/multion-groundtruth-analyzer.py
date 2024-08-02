import os
import csv
import sqlite3

def check_status_and_reasoning(file_path):
    with open(file_path, 'r') as file:
        lines = [line.strip() for line in file if line.strip()]
        if not lines:
            return "Failure", "", 0
        last_line = lines[-1]
        if last_line == "YES":
            status = "Success"
        elif last_line == "timeout":
            status = "Timeout"
        else:
            status = "Failure"
        reasoning_steps = [line for line in lines if line not in ["YES", "timeout"]]
        steps_count = len(reasoning_steps)
        reasoning_steps_str = " ".join(reasoning_steps)
        return status, reasoning_steps_str, steps_count

def get_task_name(db_path):
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
    task_name = cursor.fetchone()[0]
    conn.close()
    return task_name

def process_directory(directory):
    results = []
    for root, dirs, files in os.walk(directory):
        for file in files:
            if file.endswith('_reasoning.txt'):
                file_path = os.path.join(root, file)
                status, reasoning_steps, steps_count = check_status_and_reasoning(file_path)
                
                db_file = file.replace('_reasoning.txt', '.db')
                db_path = os.path.join(root, db_file)
                if os.path.exists(db_path):
                    task_name = get_task_name(db_path)
                    site_name = os.path.basename(root)
                    results.append((site_name, task_name, status, steps_count, reasoning_steps))
    return results

def write_to_csv(results, output_file):
    with open(output_file, 'w', newline='') as csvfile:
        fieldnames = ['Site', 'Task', 'Status', 'Number of Steps', 'Reasoning Steps']
        writer = csv.DictWriter(csvfile, fieldnames=fieldnames)
        
        writer.writeheader()
        for result in results:
            writer.writerow({'Site': result[0], 'Task': result[1], 'Status': result[2], 'Number of Steps': result[3], 'Reasoning Steps': result[4]})

if __name__ == "__main__":
    script_dir = os.path.dirname(os.path.realpath(__file__))
    directory_to_process = os.path.join(script_dir, "../" * 2, "data/real/db/multion/adblocked/true/nas_discover")
    output_file = 'results.csv'
    
    results = process_directory(directory_to_process)
    write_to_csv(results, output_file)
    
    print(f'Results written to {output_file}')
