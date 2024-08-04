import os
import csv
import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse
from concurrent.futures import ProcessPoolExecutor, as_completed
import base64
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry
import urllib3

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
        response = session.get(url, stream=True, timeout=(5, 30), verify=False)  # Disable SSL verification
        response.raise_for_status()  # Raise an exception for HTTP errors
    except requests.exceptions.HTTPError as e:
        if response.status_code == 404:
            print(f"Error downloading {url}: {e}")
        else:
            print(f"HTTP error occurred: {e}")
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

def scrape_website(url, output_folder, depth=0, max_depth=2):
    if depth > max_depth:
        return

    try:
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
    for link in soup.find_all('link', rel='stylesheet'):
        css_url = urljoin(url, link.get('href', ''))
        if css_url:
            save_file(css_url, css_folder)

    # Save JS files
    js_folder = os.path.join(output_folder, 'js')
    for script in soup.find_all('script'):
        js_url = urljoin(url, script.get('src', ''))
        if js_url:
            save_file(js_url, js_folder)

    # Save image files
    imgs_folder = os.path.join(output_folder, 'imgs')
    for img in soup.find_all('img'):
        img_url = urljoin(url, img.get('src', ''))
        if img_url:
            save_file(img_url, imgs_folder)

    # Recursively follow and scrape links
    for link in soup.find_all('a', href=True):
        link_url = urljoin(url, link['href'])
        parsed_link_url = urlparse(link_url)
        if parsed_link_url.netloc == urlparse(url).netloc:  # Ensure we stay within the same site
            link_path = parsed_link_url.path.lstrip('/')
            link_output_folder = os.path.join(output_folder, link_path)
            scrape_website(link_url, link_output_folder, depth + 1, max_depth)

def generate_sites(file_path, output_dir):
    with open(file_path, "r") as input_file:
        reader = csv.reader(input_file)
        next(reader)  # Skip the header

        with ProcessPoolExecutor() as executor:
            future_to_site = {
                executor.submit(scrape_website, row[-1], os.path.join(output_dir, os.path.basename(urlparse(row[-1]).netloc))): row[-1]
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
    script_dir = os.path.dirname(os.path.abspath(__file__))
    script_dir = os.path.join(script_dir, "../" * 2, "data/synthetic")
    source_path = os.path.join(script_dir, "working-synthetic-sites.csv")
    output_dir = os.path.join(script_dir, "sites/ground-truth")
    generate_sites(source_path, output_dir)
