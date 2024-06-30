import pandas as pd
import requests
from requests.exceptions import RequestException
from bs4 import BeautifulSoup
import os


def ensure_scheme(url):
    if not url.startswith(("http://", "https://")):
        return "https://" + url
    return url


def check_url(url):
    url = ensure_scheme(url)
    try:
        response = requests.get(url, timeout=10)
        if response.status_code in range(200, 300):
            soup = BeautifulSoup(response.content, "html.parser")
            elements = soup.find_all()
            return (
                len(elements) > 2000
            )  # Make sure the page has enough elements to be considered a proper site
        return False
    except RequestException as e:
        print(f"RequestException for URL {url}: {e}")
        return False


def process_csv_file(file_path, output_file):
    try:
        df = pd.read_csv(file_path)
        if "url" in df.columns:
            valid_rows = []
            for _, row in df.iterrows():
                url = ensure_scheme(row["url"])
                if check_url(url):
                    row["url"] = url  # Update the URL in the row before appending
                    valid_rows.append(row)

            if valid_rows:
                valid_df = pd.DataFrame(valid_rows, columns=df.columns)
                valid_df.to_csv(output_file, index=False)
    except pd.errors.EmptyDataError:
        print(f"Warning: {file_path} is empty and has been skipped.")
    except Exception as e:
        print(f"Error processing {file_path}: {e}")


if __name__ == "__main__":
    script_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)))
    script_dir = os.path.join(script_dir, "../" * 2, "data/synthetic")
    # NOTE: Run site-categorizer.py first to generate this file
    file_path = os.path.join(script_dir, "categorized-sites.csv")
    output_file = os.path.join(script_dir, "working-synthetic-sites.csv")
    process_csv_file(file_path, output_file)
