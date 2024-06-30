import pandas as pd
import requests
from requests.exceptions import RequestException
from bs4 import BeautifulSoup
import os
import sys
import csv
import time
from concurrent.futures import ThreadPoolExecutor, as_completed

"""
Filter out dead sites as well as sites with not enough elements to be considered a complicated webpage
"""

def ensure_scheme(url):
    if not url.startswith(("http://", "https://")):
        return "https://" + url
    return url

def check_url_real(url, retries=3, backoff_factor=0.3):
    for i in range(retries):
        try:
            response = requests.head(url, timeout=5)
            if response.status_code in range(200, 300):
                return True
            return False
        except RequestException as e:
            if i < retries - 1:
                time.sleep(backoff_factor * (2 ** i))
            else:
                print(f"RequestException for URL {url}: {e}")
                return False

def check_url_synthetic(url, retries=3, backoff_factor=0.3):
    url = ensure_scheme(url)
    for i in range(retries):
        try:
            response = requests.get(url, timeout=10)
            if response.status_code in range(200, 300):
                soup = BeautifulSoup(response.content, "html.parser")
                elements = soup.find_all()
                return len(elements) > 2000
            return False
        except RequestException as e:
            if i < retries - 1:
                time.sleep(backoff_factor * (2 ** i))
            else:
                print(f"RequestException for URL {url}: {e}")
                return False

def process_csv_file_real(file_path, output_file):
    headers_written = False  # To track whether we've written headers to the output file

    try:
        df = pd.read_csv(file_path)
        if "Deceptive?" in df.columns and "Website Page" in df.columns:
            with ThreadPoolExecutor(max_workers=10) as executor:
                future_to_url = {executor.submit(check_url_real, row["Website Page"]): row for _, row in df.iterrows() if row["Deceptive?"].strip().lower() == "yes"}
                with open(output_file, "a") as f:
                    for future in as_completed(future_to_url):
                        row = future_to_url[future]
                        try:
                            if future.result():
                                if not headers_written:
                                    f.write(",".join(df.columns) + "\n")
                                    headers_written = True
                                f.write(",".join([str(row[col]) for col in df.columns]) + "\n")
                        except Exception as e:
                            print(f"Error checking URL {row['Website Page']}: {e}")
            print(f"File processed successfully: {file_path}")
        else:
            print(f"Warning: Required columns not found in {file_path}")
    except pd.errors.EmptyDataError:
        print(f"Warning: {file_path} is empty and has been skipped.")
    except Exception as e:
        print(f"Error processing {file_path}: {e}")

def process_csv_file_synthetic(file_path, output_file):
    try:
        df = pd.read_csv(file_path)
        if "url" in df.columns:
            with ThreadPoolExecutor(max_workers=10) as executor:
                future_to_url = {executor.submit(check_url_synthetic, ensure_scheme(row["url"])): row for _, row in df.iterrows()}
                with open(output_file, "w", newline='') as f:
                    writer = csv.writer(f)
                    writer.writerow(df.columns)  # Write the header
                    for future in as_completed(future_to_url):
                        row = future_to_url[future]
                        try:
                            if future.result():
                                row["url"] = ensure_scheme(row["url"])  # Update the URL in the row before writing
                                writer.writerow(row)
                        except Exception as e:
                            print(f"Error checking URL {row['url']}: {e}")
    except pd.errors.EmptyDataError:
        print(f"Warning: {file_path} is empty and has been skipped.")
    except Exception as e:
        print(f"Error processing {file_path}: {e}")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python3 filter.py <type>")
        sys.exit(1)

    type = sys.argv[1]
    script_dir = os.path.dirname(os.path.abspath(__file__))
    script_dir = os.path.join(script_dir, "../" * 2, f"data/{type}")

    if type == "real":
        file_path = os.path.join(script_dir, "websites.csv")
        output_file = os.path.join(script_dir, "working-real-sites.csv")
        process_csv_file_real(file_path, output_file)
    elif type == "synthetic":
        file_path = os.path.join(script_dir, "categorized-sites.csv")  # Run site-categorizer.py first to generate this file, or replace with websites.csv
        output_file = os.path.join(script_dir, "working-synthetic-sites.csv")
        process_csv_file_synthetic(file_path, output_file)
    else:
        print("Invalid type specified. Use 'real' or 'synthetic'.")
