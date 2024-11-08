import asyncio
import csv
import logging
import os
import sys

import aiohttp
import pandas as pd
from aiohttp import ClientTimeout
from bs4 import BeautifulSoup

# Setup logging for debugging
logging.basicConfig(
    level=logging.DEBUG, format="%(asctime)s - %(levelname)s - %(message)s"
)


def ensure_scheme(url):
    if not url.startswith(("http://", "https://")):
        return "https://" + url
    return url


async def fetch_head(session, url, retries=3, backoff_factor=0.3):
    for i in range(retries):
        try:
            logging.debug(f"Fetching HEAD for URL: {url}")
            async with session.head(url, timeout=5) as response:
                if response.status in range(200, 300):
                    logging.debug(f"URL {url} is valid with status: {response.status}")
                    return True
                logging.debug(f"URL {url} returned status: {response.status}")
                return False
        except Exception as e:
            logging.debug(
                f"Error fetching HEAD for URL {url}, retry {i+1}/{retries}: {e}"
            )
            if i < retries - 1:
                await asyncio.sleep(backoff_factor * (2**i))
            else:
                logging.error(
                    f"Failed to fetch HEAD for URL {url} after {retries} retries."
                )
                return False


async def fetch_get(session, url, retries=3, backoff_factor=0.3):
    url = ensure_scheme(url)
    for i in range(retries):
        try:
            logging.debug(f"Fetching URL: {url}")
            async with session.get(url) as response:
                if response.status in range(200, 300):
                    soup = BeautifulSoup(await response.text(), "html.parser")
                    elements = soup.find_all()
                    is_valid = len(elements) > 2000
                    logging.debug(
                        f"URL {url} has {'enough' if is_valid else 'not enough'} elements: {len(elements)}"
                    )
                    return is_valid
                logging.debug(f"URL {url} returned status: {response.status}")
                return False
        except Exception as e:
            logging.debug(f"Error fetching URL {url}, retry {i+1}/{retries}: {e}")
            if i < retries - 1:
                await asyncio.sleep(backoff_factor * (2**i))
            else:
                logging.error(f"Failed to fetch URL {url} after {retries} retries.")
                return False


async def process_csv_file_real(file_path, output_file, max_workers=50):
    headers_written = False  # To track whether we've written headers to the output file

    try:
        df = pd.read_csv(file_path)
        df = df.head(1000)  # Limit to first 1000 rows
        if "Deceptive?" in df.columns and "Website Page" in df.columns:
            connector = aiohttp.TCPConnector(limit_per_host=max_workers)
            timeout = ClientTimeout(total=None, connect=10, sock_read=10)
            async with aiohttp.ClientSession(
                connector=connector, timeout=timeout
            ) as session:
                tasks = [
                    fetch_head(session, row["Website Page"])
                    for _, row in df.iterrows()
                    if row["Deceptive?"].strip().lower() == "yes"
                ]
                results = await asyncio.gather(*tasks)

                with open(output_file, "a") as f:
                    for i, result in enumerate(results):
                        if result:
                            if not headers_written:
                                f.write(",".join(df.columns) + "\n")
                                headers_written = True
                            row = df.iloc[i]
                            f.write(
                                ",".join([str(row[col]) for col in df.columns]) + "\n"
                            )
            logging.info(f"File processed successfully: {file_path}")
        else:
            logging.warning(f"Required columns not found in {file_path}")
    except pd.errors.EmptyDataError:
        logging.warning(f"Warning: {file_path} is empty and has been skipped.")
    except Exception as e:
        logging.error(f"Error processing {file_path}: {e}")


async def process_csv_file_synthetic(file_path, output_file, max_workers=50):
    try:
        df = pd.read_csv(file_path)
        df = df.head(1000)  # Limit to first 1000 rows
        if "url" in df.columns:
            connector = aiohttp.TCPConnector(limit_per_host=max_workers)
            timeout = ClientTimeout(total=None, connect=10, sock_read=10)
            async with aiohttp.ClientSession(
                connector=connector, timeout=timeout
            ) as session:
                tasks = [
                    fetch_get(session, ensure_scheme(row["url"]))
                    for _, row in df.iterrows()
                ]
                results = await asyncio.gather(*tasks)

                with open(output_file, "w", newline="") as f:
                    writer = csv.writer(f)
                    writer.writerow(df.columns)  # Write the header
                    for i, result in enumerate(results):
                        if result:
                            logging.debug(
                                f"Writing valid URL to output: {df.iloc[i]['url']}"
                            )
                            writer.writerow(df.iloc[i])
                        else:
                            logging.debug(f"Skipping invalid URL: {df.iloc[i]['url']}")
    except pd.errors.EmptyDataError:
        logging.warning(f"Warning: {file_path} is empty and has been skipped.")
    except Exception as e:
        logging.error(f"Error processing {file_path}: {e}")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python3 filter.py <type>")
        sys.exit(1)

    type = sys.argv[1]
    script_dir = os.path.dirname(os.path.abspath(__file__))
    script_dir = os.path.join(script_dir, "../" * 2, f"data/{type}")

    loop = asyncio.get_event_loop()

    if type == "real":
        file_path = os.path.join(script_dir, "websites.csv")
        output_file = os.path.join(script_dir, "working-real-sites.csv")
        loop.run_until_complete(process_csv_file_real(file_path, output_file))
    elif type == "synthetic":
        file_path = os.path.join(
            script_dir, "websites.csv"
        )  # Run site-categorizer.py first to generate this file, or replace with websites.csv
        output_file = os.path.join(script_dir, "working-synthetic-sites.csv")
        loop.run_until_complete(process_csv_file_synthetic(file_path, output_file))
    else:
        print("Invalid type specified. Use 'real' or 'synthetic'.")
