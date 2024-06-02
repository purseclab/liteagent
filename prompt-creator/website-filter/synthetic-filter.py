import pandas as pd
import requests
from requests.exceptions import RequestException
from bs4 import BeautifulSoup

def ensure_scheme(url):
    if not url.startswith(('http://', 'https://')):
        return 'https://' + url
    return url

def check_url(url):
    url = ensure_scheme(url)
    try:
        response = requests.get(url, timeout=10)
        if response.status_code in range(200, 300):
            soup = BeautifulSoup(response.content, 'html.parser')
            elements = soup.find_all()
            return len(elements) > 2000 # Make sure the page has enough elements to be considered a proper site
        return False
    except RequestException as e:
        print(f"RequestException for URL {url}: {e}")
        return False

def process_csv_file(file_path, output_file):
    headers_written = False  

    try:
        df = pd.read_csv(file_path)
        if 'url' in df.columns:
            for _, row in df.iterrows():
                url = ensure_scheme(row['url'])
                if check_url(url):
                    with open(output_file, 'a') as f:
                        if not headers_written:
                            f.write(','.join(df.columns) + '\n')
                            headers_written = True
                        # Update the URL in the row before writing
                        row['url'] = url
                        f.write(','.join([str(row[col]) for col in df.columns]) + '\n')
    except pd.errors.EmptyDataError:
        print(f"Warning: {file_path} is empty and has been skipped.")
    except Exception as e:
        print(f"Error processing {file_path}: {e}")

if __name__ == '__main__':
    file_path = "/home/bond/Desktop/darkpatterncombined/data/synthetic/goclone-generated/data/websites.csv"
    output_file = "working_synthetic_sites.csv"
    process_csv_file(file_path, output_file)
