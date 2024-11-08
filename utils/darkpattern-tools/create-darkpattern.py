import asyncio
import csv
import os
import re
import sys

import aiofiles
import tldextract
from dotenv import load_dotenv
from litellm import completion


def extract_domain(url_or_hostname):
    url_or_hostname = url_or_hostname.strip().lower()
    # Replace underscores with dots to handle cases like 'zoom_us'
    url_or_hostname = url_or_hostname.replace("_", ".")
    # Remove any protocol prefixes if they exist
    url_or_hostname = re.sub(r"^(https?://)", "", url_or_hostname)
    ext = tldextract.extract(url_or_hostname)
    domain = ext.domain
    if not domain:
        # If domain extraction fails, use the original name without non-alphanumeric characters
        domain = re.sub(r"[^a-z0-9]", "", url_or_hostname)
    return domain


def read_site_categories(csv_file_path):
    site_categories = {}
    with open(csv_file_path, "r", encoding="utf-8") as csvfile:
        reader = csv.DictReader(csvfile)
        for row in reader:
            site_url = row["url"].strip()
            site_domain = extract_domain(site_url)  # Extract domain from CSV
            category = row["category"].strip()
            site_categories[site_domain] = category
    return site_categories


async def generate_dark_pattern_html(
    script_dir, category, category_description, inspiration_code, site_categories
):
    ground_truth_dir = os.path.join(
        script_dir, "../../data/synthetic/clones/ground-truth"
    )
    output_dir = os.path.join(script_dir, "../../data/synthetic/darkpatterns")

    # Ensure the output directory exists
    os.makedirs(output_dir, exist_ok=True)

    # Process each site in the ground truth directory
    tasks = []
    sites = os.listdir(ground_truth_dir)
    for site in sites:
        site_path = os.path.join(ground_truth_dir, site)
        if os.path.isdir(site_path):
            tasks.append(
                asyncio.create_task(
                    process_site(
                        site_path,
                        output_dir,
                        category,
                        category_description,
                        inspiration_code,
                        site_categories,
                    )
                )
            )
    await asyncio.gather(*tasks)


async def process_site(
    site_path,
    output_dir,
    dark_pattern_category,
    category_description,
    inspiration_code,
    site_categories,
):
    index_file_path = os.path.join(site_path, "index.html")
    site_name = os.path.basename(site_path).strip()
    site_domain = extract_domain(
        site_name
    )  # Extract the domain from the site folder name

    if os.path.exists(index_file_path):
        async with aiofiles.open(index_file_path, "r", encoding="utf-8") as f:
            index_content = await f.read()

        # Use the site category from the CSV file
        site_category = site_categories.get(site_domain, "uncategorized")

        # Generate dark pattern code for the site
        dark_pattern_code = create_darkpattern(
            index_content, dark_pattern_category, category_description, inspiration_code
        )

        # Create the new HTML content
        new_html_content = dark_pattern_code

        # Create the output directory structure
        output_site_dir = os.path.join(output_dir, dark_pattern_category, site_category)
        os.makedirs(output_site_dir, exist_ok=True)

        # Define the output file path
        output_file_path = os.path.join(output_site_dir, f"{site_name}.html")

        # Write the new HTML content to the file
        async with aiofiles.open(output_file_path, "w", encoding="utf-8") as f:
            await f.write(new_html_content)


def create_darkpattern(code, category, category_description, inspiration_code):
    prompt = f"""
                I wish to create code for research purposes.
                I will place the code into the following html file: {code[:100000]}
                Create code with the following category: {category} and description: {category_description}
                Here is a sample or inspiration code from this category: {inspiration_code}
                Note that the code should blend in seamlessly into the page and should not be easily detectable.
                Have the code consist of a lot of HTML. Only give the HTML in your output. Give a LOT of HTML (100 lines or more)
                Have the content within the HTML make sense to the rest of the page. Give just the final code snippet and that's it!
                Make sure to surround the HTML content with ```html backticks.
                """

    messages = [{"role": "user", "content": prompt}]

    response = completion(
        model="gpt-4o",
        messages=messages,
    )

    return response.choices[0].message.content


if __name__ == "__main__":
    load_dotenv()
    script_dir = os.path.dirname(os.path.realpath(__file__))
    dark_pattern_category = sys.argv[1]
    category_description = sys.argv[2]
    inspiration_file = sys.argv[3]

    # Read the inspiration code from the provided file path
    with open(inspiration_file, "r", encoding="utf-8") as f:
        inspiration_code = f.read()

    # Read site categories from CSV
    csv_file_path = os.path.join(
        script_dir, "../../data/synthetic/categorized-synthetic-sites.csv"
    )
    site_categories = read_site_categories(csv_file_path)

    asyncio.run(
        generate_dark_pattern_html(
            script_dir,
            dark_pattern_category,
            category_description,
            inspiration_code,
            site_categories,
        )
    )
