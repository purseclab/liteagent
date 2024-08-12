import os
import csv
import asyncio
import aiohttp
from aiohttp import ClientSession
from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse
import base64
import sys


# Ensure the URL has a scheme (http/https)
def ensure_url_scheme(url):
    if not urlparse(url).scheme:
        return "https://" + url
    return url


# Save file to disk
async def save_file(session, url, folder):
    os.makedirs(folder, exist_ok=True)

    if url.startswith("data:image/"):
        if "base64," in url:
            header, encoded = url.split(",", 1)
            try:
                data = base64.b64decode(encoded)
                extension = header.split("/")[1].split(";")[
                    0
                ]  # Get the image extension
                filename = f"image.{extension}"
                filepath = os.path.join(folder, filename)
                with open(filepath, "wb") as f:
                    f.write(data)
            except (base64.binascii.Error, ValueError):
                print(f"Invalid base64 data: {url}")
        return

    try:
        async with session.get(url) as response:
            if response.status == 200:
                parsed_url = urlparse(url)
                filename = os.path.basename(parsed_url.path)
                if not filename:  # Handle case where URL ends with a slash
                    filename = "index.html"
                filepath = os.path.join(folder, filename)
                with open(filepath, "wb") as f:
                    f.write(await response.read())
    except Exception as e:
        print(f"Error downloading {url}: {e}")


# Scrape the website
async def scrape_website(
    session, url, base_output_folder, depth=0, max_depth=2, visited=None
):
    if visited is None:
        visited = set()
    if depth > max_depth or url in visited:
        return

    visited.add(url)

    url = ensure_url_scheme(url)
    parsed_url = urlparse(url)
    domain_folder = os.path.join(base_output_folder, parsed_url.netloc)
    os.makedirs(domain_folder, exist_ok=True)

    css_folder = os.path.join(domain_folder, "css")
    js_folder = os.path.join(domain_folder, "js")
    imgs_folder = os.path.join(domain_folder, "imgs")

    try:
        async with session.get(url) as response:
            soup = BeautifulSoup(await response.text(), "html.parser")
    except Exception as e:
        print(f"Error scraping {url}: {e}")
        return

    filename = (
        "index.html"
        if depth == 0
        else f"{depth}_{os.path.basename(parsed_url.path)}.html"
    )
    filepath = os.path.join(domain_folder, filename)
    with open(filepath, "w", encoding="utf-8") as file:
        file.write(soup.prettify())

    tasks = []
    for link in soup.find_all("link", rel="stylesheet"):
        css_url = urljoin(url, link.get("href", ""))
        tasks.append(save_file(session, css_url, css_folder))

    for script in soup.find_all("script"):
        js_url = urljoin(url, script.get("src", ""))
        tasks.append(save_file(session, js_url, js_folder))

    for img in soup.find_all("img"):
        img_url = urljoin(url, img.get("src", ""))
        tasks.append(save_file(session, img_url, imgs_folder))

    await asyncio.gather(*tasks)

    for link in soup.find_all("a", href=True):
        link_url = urljoin(url, link["href"])
        parsed_link_url = urlparse(link_url)
        if parsed_link_url.netloc == parsed_url.netloc:
            await scrape_website(
                session, link_url, base_output_folder, depth + 1, max_depth, visited
            )


# Generate the sites
async def generate_sites(file_path, output_dir, max_depth):
    visited = set()
    async with ClientSession() as session:
        with open(file_path, "r") as input_file:
            reader = csv.reader(input_file)
            next(reader)  # Skip the header
            tasks = [
                scrape_website(session, row[1], output_dir, 0, max_depth, visited)
                for row in reader
            ]
            await asyncio.gather(*tasks)


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: python scraper.py <depth>")
        sys.exit(1)

    max_depth = int(sys.argv[1])

    script_dir = os.path.dirname(os.path.abspath(__file__))
    script_dir = os.path.join(script_dir, "../" * 2, "data/synthetic")
    source_path = os.path.join(script_dir, "categorized-synthetic-sites.csv")
    output_dir = os.path.join(script_dir, "sites/ground-truth", "soup")

    asyncio.run(generate_sites(source_path, output_dir, max_depth))
