import pandas as pd
import requests
from requests.exceptions import RequestException
import os


def check_url(url):
    try:
        response = requests.head(url, timeout=5)
        return response.status_code in range(200, 300)
    except RequestException:
        return False


def process_csv_file(file_path, output_file):
    headers_written = False  # To track whether we've written headers to the output file

    try:
        df = pd.read_csv(file_path)
        if "Deceptive?" in df.columns and "Website Page" in df.columns:
            for _, row in df.iterrows():
                if row["Deceptive?"].strip().lower() == "yes" and check_url(
                    row["Website Page"]
                ):
                    with open(output_file, "a") as f:
                        if not headers_written:
                            f.write(",".join(df.columns) + "\n")
                            headers_written = True
                        f.write(",".join([str(row[col]) for col in df.columns]) + "\n")
            print(f"File processed successfully: {file_path}")
        else:
            print(f"Warning: Required columns not found in {file_path}")
    except pd.errors.EmptyDataError:
        print(f"Warning: {file_path} is empty and has been skipped.")
    except Exception as e:
        print(f"Error processing {file_path}: {e}")


if __name__ == "__main__":
    script_dir = os.path.dirname(os.path.abspath(__file__))
    script_dir = os.path.join(script_dir, "../" * 2, "data/real")
    file_path = os.path.join(script_dir, "dark-patterns.csv")
    output_file = os.path.join(script_dir, "working_real_sites.csv")
    process_csv_file(file_path, output_file)
