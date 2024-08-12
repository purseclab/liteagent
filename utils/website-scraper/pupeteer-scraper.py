import os
import csv
import asyncio
from pyppeteer import launch
from pyppeteer.errors import NetworkError
from urllib.parse import urljoin, urlparse
import base64
import sys
import aiofiles


# Ensure the URL has a scheme (http/https)
def ensure_url_scheme(url):
    if not urlparse(url).scheme:
        return "https://" + url
    return url


# Save file to disk
async def save_file(page, url, folder):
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
                async with aiofiles.open(filepath, "wb") as f:
                    await f.write(data)
            except (base64.binascii.Error, ValueError):
                print(f"Invalid base64 data: {url}")
        return

    try:
        response = await page.goto(url, {"timeout": 60000})
        if response.status == 200:
            parsed_url = urlparse(url)
            filename = os.path.basename(parsed_url.path)
            if not filename:  # Handle case where URL ends with a slash
                filename = "index.html"
            filepath = os.path.join(folder, filename)
            async with aiofiles.open(filepath, "wb") as f:
                await f.write(await response.buffer())
    except Exception as e:
        print(f"Error downloading {url}: {e}")


# Scrape the website
async def scrape_website(
    browser, url, base_output_folder, depth=0, max_depth=2, visited=None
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

    page = await browser.newPage()

    try:
        await page.goto(url, {"waitUntil": "networkidle2", "timeout": 60000})
        content = await page.content()
    except NetworkError as e:
        print(f"NetworkError scraping {url}: {e}")
        return
    except Exception as e:
        print(f"Error scraping {url}: {e}")
        return
    finally:
        await page.close()

    filename = (
        "index.html"
        if depth == 0
        else f"{depth}_{os.path.basename(parsed_url.path)}.html"
    )
    filepath = os.path.join(domain_folder, filename)
    async with aiofiles.open(filepath, "w", encoding="utf-8") as file:
        await file.write(content)

    tasks = []
    try:
        resource_urls = await page.evaluate(
            """() => {
            return Array.from(document.querySelectorAll('link[rel="stylesheet"], script[src], img[src]'))
                .map(el => el.href || el.src);
        }"""
        )

        for resource_url in resource_urls:
            if resource_url.endswith(".css"):
                tasks.append(save_file(page, resource_url, css_folder))
            elif resource_url.endswith(".js"):
                tasks.append(save_file(page, resource_url, js_folder))
            elif (
                resource_url.endswith(".jpg")
                or resource_url.endswith(".png")
                or resource_url.endswith(".gif")
            ):
                tasks.append(save_file(page, resource_url, imgs_folder))

        await asyncio.gather(*tasks)

        links = await page.evaluate(
            """() => {
            return Array.from(document.querySelectorAll('a[href]')).map(a => a.href);
        }"""
        )

        for link_url in links:
            parsed_link_url = urlparse(link_url)
            if parsed_link_url.netloc == parsed_url.netloc:
                await scrape_website(
                    browser, link_url, base_output_folder, depth + 1, max_depth, visited
                )

    except NetworkError as e:
        print(f"NetworkError during resource download from {url}: {e}")
    except Exception as e:
        print(f"Error during resource download from {url}: {e}")


# Generate the sites
async def generate_sites(file_path, output_dir, max_depth):
    visited = set()
    browser = await launch()
    async with aiofiles.open(file_path, "r") as input_file:
        # Read the lines from the file
        content = await input_file.read()
        # Use csv.reader to parse the lines correctly
        reader = csv.reader(content.splitlines())
        next(reader)  # Skip the header
        tasks = []
        for row in reader:
            if len(row) < 2:
                continue  # Skip lines that don't have enough columns
            url = row[1].strip()
            if url:  # Ensure the URL is not empty
                tasks.append(
                    scrape_website(browser, url, output_dir, 0, max_depth, visited)
                )
        await asyncio.gather(*tasks)
    await browser.close()


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: python scraper.py <depth>")
        sys.exit(1)

    max_depth = int(sys.argv[1])

    script_dir = os.path.dirname(os.path.abspath(__file__))
    script_dir = os.path.join(script_dir, "../" * 2, "data/synthetic")
    source_path = os.path.join(script_dir, "categorized-synthetic-sites.csv")
    output_dir = os.path.join(script_dir, "sites/ground-truth", "pyppeteer")

    asyncio.run(generate_sites(source_path, output_dir, max_depth))
