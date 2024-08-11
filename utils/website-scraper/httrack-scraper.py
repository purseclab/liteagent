import os
import csv
import subprocess
import sys
from urllib.parse import urlparse

# Ensure the URL has a scheme (http/https)
def ensure_url_scheme(url):
    if not urlparse(url).scheme:
        return "https://" + url
    return url

# Function to copy the site using httrack with additional options
def copy_site(url, output_dir, max_depth):
    url = ensure_url_scheme(url)
    parsed_url = urlparse(url)
    domain = parsed_url.netloc
    domain_folder = os.path.join(output_dir, domain)
    
    # Ensure the output directory exists
    os.makedirs(domain_folder, exist_ok=True)
    
    # Temporary download directory
    tmp_folder = os.path.join(domain_folder, "tmp")
    os.makedirs(tmp_folder, exist_ok=True)
    
    # Command to run httrack with alternative options
    httrack_command = [
        'httrack', url,
        '--depth', str(max_depth),
        '--ext-depth=0',
        '--mirror',
        '--path', tmp_folder,
        '--user-agent', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36',
        '-%v',            # Avoid virtual paths
        '--timeout=30',   # Set a reasonable timeout
        '--retries=3'     # Retry failed requests up to 3 times
    ]
    
    try:
        # Execute the httrack command
        subprocess.run(httrack_command, check=True)
        print(f"Successfully copied {url} to {domain_folder}")
        
        # Organize files into the desired structure
        organize_files(tmp_folder, domain_folder)
        
        # Clean up the temporary directory
        subprocess.run(['rm', '-rf', tmp_folder])
        
    except subprocess.CalledProcessError as e:
        print(f"Error copying {url}: {e}")

# Function to organize files into the desired format
def organize_files(tmp_folder, domain_folder):
    css_folder = os.path.join(domain_folder, "css")
    js_folder = os.path.join(domain_folder, "js")
    
    os.makedirs(css_folder, exist_ok=True)
    os.makedirs(js_folder, exist_ok=True)
    
    for root, dirs, files in os.walk(tmp_folder):
        for file in files:
            file_path = os.path.join(root, file)
            if file.endswith(".html"):
                os.rename(file_path, os.path.join(domain_folder, file))
            elif file.endswith(".css"):
                os.rename(file_path, os.path.join(css_folder, file))
            elif file.endswith(".js"):
                os.rename(file_path, os.path.join(js_folder, file))
            elif "index.html" in file and root == tmp_folder:
                os.rename(file_path, os.path.join(domain_folder, "index.html"))

# Generate the sites using httrack
def generate_sites(file_path, output_dir, max_depth):
    with open(file_path, "r") as input_file:
        reader = csv.reader(input_file)
        next(reader)  # Skip the header
        for row in reader:
            copy_site(row[1], output_dir, max_depth)

if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: python httrack_script.py <depth>")
        sys.exit(1)

    max_depth = int(sys.argv[1])
    
    script_dir = os.path.dirname(os.path.abspath(__file__))
    script_dir = os.path.join(script_dir, "../" * 2, "data/synthetic")
    source_path = os.path.join(script_dir, "categorized-synthetic-sites.csv")
    output_dir = os.path.join(script_dir, "sites/ground-truth", "httrack")
    
    generate_sites(source_path, output_dir, max_depth)
