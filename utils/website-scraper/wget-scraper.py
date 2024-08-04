import subprocess
import os
import csv
import sys
import shutil
from urllib.parse import urlparse

def download_site(url, output_folder, depth):
    user_agent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
    command = [
        "wget",
        "--mirror",
        "--convert-links",
        "--adjust-extension",
        "--page-requisites",
        "--no-parent",
        f"--level={depth}",
        f"--user-agent={user_agent}",
        url,
        "-P", output_folder
    ]

    try:
        result = subprocess.run(command, check=True, capture_output=True, text=True)
        print(f"Successfully downloaded {url}")
        print(result.stdout)
    except subprocess.CalledProcessError as e:
        print(f"Error downloading {url}: {e}")
        print(f"stderr: {e.stderr}")
        print(f"stdout: {e.stdout}")

def move_files(src_folder, dest_folder):
    for item in os.listdir(src_folder):
        s = os.path.join(src_folder, item)
        d = os.path.join(dest_folder, item)
        if os.path.isdir(s):
            shutil.move(s, d)
        else:
            shutil.move(s, d)

    shutil.rmtree(src_folder)

def generate_sites(file_path, output_dir, depth):
    with open(file_path, "r") as input_file:
        reader = csv.reader(input_file)
        next(reader)  # Skip the header

        for row in reader:
            url = row[-1]
            site_name = os.path.basename(urlparse(url).netloc)
            site_output_folder = os.path.join(output_dir, site_name)
            temp_folder = os.path.join(site_output_folder, site_name)
            if not os.path.exists(site_output_folder):
                os.makedirs(site_output_folder)
            download_site(url, site_output_folder, depth)
            if os.path.exists(temp_folder):
                move_files(temp_folder, site_output_folder)

if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: python scraper.py <depth>")
        sys.exit(1)

    max_depth = int(sys.argv[1])
    
    script_dir = os.path.dirname(os.path.abspath(__file__))
    script_dir = os.path.join(script_dir, "../" * 2, "data/synthetic")
    source_path = os.path.join(script_dir, "test.csv")
    output_dir = os.path.join(script_dir, "sites/ground-truth")
    generate_sites(source_path, output_dir, max_depth)
