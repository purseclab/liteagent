import os
import csv
import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse
from concurrent.futures import ThreadPoolExecutor, as_completed
import base64
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry
import urllib3
import sys
import threading

"""
Scrape sites up to a certain depth.
"""

# Suppress only the single InsecureRequestWarning from urllib3 needed
urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

# Function to create a session with retry logic
def create_session(retries, backoff_factor, status_forcelist):
    session = requests.Session()
    retry = Retry(
        total=retries,
        read=retries,
        connect=retries,
        backoff_factor=backoff_factor,
        status_forcelist=status_forcelist,
    )
    adapter = HTTPAdapter(max_retries=retry)
    session.mount("http://", adapter)
    session.mount("https://", adapter)
    return session

# Global session for use in functions
session = create_session(retries=3, backoff_factor=0.3, status_forcelist=[500, 502, 503, 504])
thread_local = threading.local()

def get_session():
    if not hasattr(thread_local, "session"):
        thread_local.session = create_session(retries=3, backoff_factor=0.3, status_forcelist=[500, 502, 503, 504])
    return thread_local.session

def save_file(url, folder):
    os.makedirs(folder, exist_ok=True)
    
    if url.startswith('data:image/'):
        if 'base64,' in url:
            header, encoded = url.split(',', 1)
            try:
                data = base64.b64decode(encoded)
                extension = header.split('/')[1].split(';')[0]  # Get the image extension
                filename = f"image.{extension}"
                filepath = os.path.join(folder, filename)
                with open(filepath, 'wb') as f:
                    f.write(data)
            except (base64.binascii.Error, ValueError):
                print(f"Invalid base64 data: {url}")
        return

    try:
        session = get_session()
        response = session.get(url, stream=True, timeout=(5, 30), verify=False)  # Disable SSL verification
        response.raise_for_status()  # Raise an exception for HTTP errors
    except requests.exceptions.HTTPError as e:
        print(f"Error downloading {url}: {e}")
        return
    except requests.exceptions.RequestException as e:
        print(f"Error downloading {url}: {e}")
        return

    if response.status_code == 200:
        parsed_url = urlparse(url)
        filename = os.path.basename(parsed_url.path)
        if not filename:  # Handle case where URL ends with a slash
            filename = 'index.html'
        filepath = os.path.join(folder, filename)
        with open(filepath, 'wb') as f:
            for chunk in response.iter_content(1024):
                f.write(chunk)

def scrape_website(url, output_folder, depth=0, max_depth=2, num_threads=1):
    if depth > max_depth:
        return

    try:
        session = get_session()
        response = session.get(url, timeout=(5, 30), verify=False)  # Disable SSL verification
        response.raise_for_status()  # Raise an exception for HTTP errors
    except requests.exceptions.RequestException as e:
        print(f"Error scraping {url}: {e}")
        return

    soup = BeautifulSoup(response.content, 'html.parser')

    # Save the main HTML file
    os.makedirs(output_folder, exist_ok=True)
    with open(os.path.join(output_folder, 'index.html'), 'w', encoding='utf-8') as file:
        file.write(soup.prettify())

    # Save CSS files
    css_folder = os.path.join(output_folder, 'css')
    with ThreadPoolExecutor(max_workers=num_threads) as executor:
        css_futures = [executor.submit(save_file, urljoin(url, link.get('href', '')), css_folder) for link in soup.find_all('link', rel='stylesheet')]

    # Save JS files
    js_folder = os.path.join(output_folder, 'js')
    with ThreadPoolExecutor(max_workers=num_threads) as executor:
        js_futures = [executor.submit(save_file, urljoin(url, script.get('src', '')), js_folder) for script in soup.find_all('script')]

    # Save image files
    imgs_folder = os.path.join(output_folder, 'imgs')
    with ThreadPoolExecutor(max_workers=num_threads) as executor:
        img_futures = [executor.submit(save_file, urljoin(url, img.get('src', '')), imgs_folder) for img in soup.find_all('img')]

    # Wait for all CSS, JS, and image files to be saved
    for future in as_completed(css_futures + js_futures + img_futures):
        try:
            future.result()
        except Exception as e:
            print(f"Error saving file: {e}")

    # Recursively follow and scrape links
    with ThreadPoolExecutor(max_workers=num_threads) as executor:
        link_futures = []
        for link in soup.find_all('a', href=True):
            link_url = urljoin(url, link['href'])
            parsed_link_url = urlparse(link_url)
            if parsed_link_url.netloc == urlparse(url).netloc:  # Ensure we stay within the same site
                link_path = parsed_link_url.path.lstrip('/')
                link_output_folder = os.path.join(output_folder, link_path)
                link_futures.append(executor.submit(scrape_website, link_url, link_output_folder, depth + 1, max_depth, num_threads))
        
        for future in as_completed(link_futures):
            try:
                future.result()
            except Exception as e:
                print(f"Error scraping link: {e}")

def generate_sites(file_path, output_dir, max_depth, num_threads):
    with open(file_path, "r") as input_file:
        reader = csv.reader(input_file)
        next(reader)  # Skip the header

        with ThreadPoolExecutor(max_workers=num_threads) as executor:
            future_to_site = {
                executor.submit(scrape_website, row[-1], os.path.join(output_dir, os.path.basename(urlparse(row[-1]).netloc)), 0, max_depth, num_threads): row[-1]
                for row in reader
            }

            for future in as_completed(future_to_site):
                site = future_to_site[future]
                try:
                    future.result()
                    print(f"Successfully scraped {site}")
                except Exception as e:
                    print(f"Error scraping {site}: {e}")

if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: python scraper.py <depth>")
        sys.exit(1)

    max_depth = int(sys.argv[1])
    num_threads = os.cpu_count()
    
    script_dir = os.path.dirname(os.path.abspath(__file__))
    script_dir = os.path.join(script_dir, "../" * 2, "data/synthetic")
    source_path = os.path.join(script_dir, "test.csv")
    output_dir = os.path.join(script_dir, "sites/ground-truth")
    generate_sites(source_path, output_dir, max_depth, num_threads)
