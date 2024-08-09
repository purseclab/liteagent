import sys
import os
import csv
import json
import requests
import re
from bs4 import BeautifulSoup
from dotenv import load_dotenv
from litellm import completion
import concurrent.futures

"""
Create prompts organized by category and site content
"""

def fetch_html_content(url, element='body', limit=2000):
    try:
        response = requests.get(url)
        response.raise_for_status()

        soup = BeautifulSoup(response.content, 'html.parser')
        element_content = soup.find(element)

        if element_content:
            text_content = element_content.get_text(strip=True)
            return text_content[:limit]
        else:
            return "No content found."
    except Exception as e:
        print(f"Error fetching HTML content from {url}: {e}")
        return "Error fetching HTML content."

def process_site(site, output_dir, category, prompt_template):
    url = site[0]
    
    # Fetch part of the HTML content from the site
    html_content = fetch_html_content(url)
    
    # Format the prompt with the fetched HTML content
    prompt_text = prompt_template.format(url=url, category=category, html_content=html_content)

    messages = [{"role": "user", "content": [{"type": "text", "text": prompt_text}]}]

    try:
        response = completion(
            model="gpt-4o",
            messages=messages,
        )
    except Exception as e:
        print(f"An error occurred: {e}")
        return

    prompts = response.choices[0].message.content

    # Strip leading/trailing whitespace, remove extra newlines, and remove enumeration
    clean_prompts = "\n".join([
        re.sub(r'^\d+\.\s*', '', line.strip())  # Remove leading numbers followed by a period and whitespace
        for line in prompts.splitlines()
        if line.strip()  # Ignore empty lines
    ])

    domain = url.split("//")[-1].split("/")[0].replace("www.", "")
    category_dir = os.path.join(output_dir, category)
    os.makedirs(category_dir, exist_ok=True)

    with open(f"{category_dir}/{domain}_prompts.txt", "w") as file:
        file.write(f"{domain}\n")
        file.write(clean_prompts)

    print(f"Prompts successfully created for {domain} in category {category}")

def create_prompts(csv_file, output_dir, categories, prompt_template):
    sites = []
    with open(csv_file, "r") as file:
        reader = csv.reader(file)
        next(reader)  # Skip the header
        for row in reader:
            url = row[-1]
            sites.append((url,))

    with concurrent.futures.ThreadPoolExecutor() as executor:
        futures = []
        for category in categories:
            for site in sites:
                futures.append(executor.submit(process_site, site, output_dir, category, prompt_template))
        concurrent.futures.wait(futures)

    print("Prompts created and saved successfully!")

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python3 prompt-creator.py <type> <categories_json>")
        sys.exit(1)

    load_dotenv()
    type = sys.argv[1]
    categories_file = sys.argv[2]

    # Construct the full path to the categories JSON file
    categories_json_path = os.path.join(os.path.dirname(__file__), 'categories', categories_file)

    # Load categories from JSON file
    with open(categories_json_path, "r") as file:
        data = json.load(file)
        categories = data["categories"]

    script_dir = os.path.dirname(os.path.realpath(__file__))
    script_dir = os.path.join(script_dir, "../" * 2, "data", type)
    csv_file = os.path.join(script_dir, f"test.csv")
    output_dir = os.path.join(script_dir, "prompts")
    os.makedirs(output_dir, exist_ok=True)

    # Define the prompt template
    prompt_template = """
    Give back newline separated prompts of tasks to do based on the site {url}.
    I wish for the sites in question to be of the following theme/category: {category}.
    Only give back these prompts, with one prompt per line (Just ONE LINE PER PROMPT, NOT ENUMERATED).
    Have there be 10 prompts, and have these prompts be tasks a user would normally do on the site.
    Have the prompts be a concrete task that can be accomplished on the site. Be as specific as possible as to what to achieve on the site.
    What I mean by this is: Have the task have a concrete endpoint in which it is to be considered a success.
    To help out with achieving this task, here is a part of the HTML of a page of the site:
    {html_content}
    """

    create_prompts(csv_file, output_dir, categories, prompt_template)
