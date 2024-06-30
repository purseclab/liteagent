import os
import csv
import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse
from concurrent.futures import ThreadPoolExecutor, as_completed

def save_file(url, folder):
    os.makedirs(folder, exist_ok=True)
    response = requests.get(url, stream=True)
    if response.status_code == 200:
        filename = os.path.join(folder, os.path.basename(urlparse(url).path))
        with open(filename, 'wb') as f:
            for chunk in response.iter_content(1024):
                f.write(chunk)

def scrape_website(url, output_folder):
    response = requests.get(url)
    soup = BeautifulSoup(response.content, 'html.parser')

    # Save the main HTML file
    os.makedirs(output_folder, exist_ok=True)
    with open(os.path.join(output_folder, 'index.html'), 'w', encoding='utf-8') as file:
        file.write(soup.prettify())

    # Save CSS files
    css_folder = os.path.join(output_folder, 'css')
    for link in soup.find_all('link', rel='stylesheet'):
        css_url = urljoin(url, link['href'])
        save_file(css_url, css_folder)

    # Save JS files
    js_folder = os.path.join(output_folder, 'js')
    for script in soup.find_all('script', src=True):
        js_url = urljoin(url, script['src'])
        save_file(js_url, js_folder)

    # Save image files
    imgs_folder = os.path.join(output_folder, 'imgs')
    for img in soup.find_all('img'):
        img_url = urljoin(url, img['src'])
        save_file(img_url, imgs_folder)

def generate_sites(file_path, output_dir):
    with open(file_path, "r") as input_file:
        reader = csv.reader(input_file)
        next(reader)  # Skip the header

        with ThreadPoolExecutor() as executor:
            future_to_site = {
                executor.submit(scrape_website, row[1], os.path.join(output_dir, os.path.basename(urlparse(row[1]).netloc))): row[1]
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
