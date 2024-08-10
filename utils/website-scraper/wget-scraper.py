import os
import csv
import sys
from urllib.parse import urlparse

def generate_wget_commands(file_path, output_dir, depth, commands_file):
    user_agent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
    with open(file_path, "r") as input_file, open(commands_file, "w") as cmd_file:
        reader = csv.reader(input_file)
        next(reader)  # Skip the header

        for row in reader:
            url = row[1]
            site_name = os.path.basename(urlparse(url).netloc)
            site_output_folder = os.path.join(output_dir, site_name)
            if not os.path.exists(site_output_folder):
                os.makedirs(site_output_folder)
            
            command = (
                f"wget --mirror --convert-links --adjust-extension "
                f"--page-requisites --no-parent --level={depth} "
                f"--user-agent='{user_agent}' '{url}' -P '{site_output_folder}'"
            )
            cmd_file.write(command + "\n")

def run_parallel_download(commands_file):
    try:
        # Run GNU parallel with the commands file
        os.system(f"parallel < {commands_file}")
    except Exception as e:
        print(f"An error occurred during parallel execution: {e}")

if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: python scraper.py <depth>")
        sys.exit(1)

    max_depth = int(sys.argv[1])
    
    script_dir = os.path.dirname(os.path.abspath(__file__))
    script_dir = os.path.join(script_dir, "../" * 2, "data/synthetic")
    source_path = os.path.join(script_dir, "categorized-synthetic-sites.csv")
    output_dir = os.path.join(script_dir, "sites/ground-truth", "wget")
    commands_file = os.path.join(script_dir, "wget_commands.txt")

    generate_wget_commands(source_path, output_dir, max_depth, commands_file)
    run_parallel_download(commands_file)
