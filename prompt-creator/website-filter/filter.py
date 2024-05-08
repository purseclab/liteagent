import os
import pandas as pd
import requests
from requests.exceptions import RequestException

def check_url(url):
    try:
        response = requests.head(url, timeout=5)
        return response.status_code in range(200, 300)
    except RequestException:
        return False

def process_csv_files(directory, output_file):
    headers_written = False  # To track whether we've written headers to the output file
    files_processed = 0  # Initialize a counter for files processed
    
    for root, dirs, files in os.walk(directory):
        for file in files:
            if file.endswith('.csv'):
                file_path = os.path.join(root, file)
                try:
                    df = pd.read_csv(file_path)
                    if 'url' in df.columns:
                        for _, row in df.iterrows():
                            if check_url(row['url']):
                                with open(output_file, 'a') as f:
                                    if not headers_written:
                                        f.write(','.join(df.columns) + '\n')
                                        headers_written = True
                                    f.write(','.join([str(row[col]) for col in df.columns]) + '\n')
                        files_processed += 1  # Increment the counter after processing each file
                except pd.errors.EmptyDataError:
                    print(f"Warning: {file_path} is empty and has been skipped.")
                except Exception as e:
                    print(f"Error processing {file_path}: {e}")

    # After all files are processed, print the number of files processed
    print(f"Total CSV files processed: {files_processed}")

# Usage
directory = '/home/bond/Desktop/darkpatterncombined/data/real'  # Adjust this path to your data directory
output_file = 'working_sites.csv'
process_csv_files(directory, output_file)
