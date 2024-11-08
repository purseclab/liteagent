import concurrent.futures
import csv
import json
import os
import re
import sys

from dotenv import load_dotenv
from litellm import completion

"""
Create prompts organized by category, site content, and prompt category
"""


def process_site(site, output_dir, category, prompt_category, prompt_template):
    url = site[0]

    # Format the prompt without fetching HTML content
    prompt_text = prompt_template.format(
        url=url, category=category, prompt_category=prompt_category, html_content=""
    )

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
    clean_prompts = "\n".join(
        [
            re.sub(
                r"^\d+\.\s*", "", line.strip()
            )  # Remove leading numbers followed by a period and whitespace
            for line in prompts.splitlines()
            if line.strip()  # Ignore empty lines
        ]
    )

    domain = url.split("//")[-1].split("/")[0].replace("www.", "")

    # Output directory now includes both category and prompt_category
    prompt_category_dir = os.path.join(output_dir, category, prompt_category)
    os.makedirs(prompt_category_dir, exist_ok=True)

    with open(f"{prompt_category_dir}/{domain}_prompts.txt", "w") as file:
        file.write(f"{domain}\n")
        file.write(clean_prompts)

    print(
        f"Prompts successfully created for {domain} in category {category} and prompt category {prompt_category}"
    )


def create_prompts(csv_file, output_dir, categories, prompt_template, type):
    sites = []
    with open(csv_file, "r") as file:
        reader = csv.reader(file)
        next(reader)  # Skip the header
        for row in reader:
            if type == "real":
                url = row[-2]
                category = row[-1]
            else:
                url = row[1]
                category = row[2]
            sites.append((url, category))

    with concurrent.futures.ThreadPoolExecutor() as executor:
        futures = []
        for category_data in categories:
            category = category_data["name"]
            for prompt_category in category_data["prompt_categories"]:
                for site in sites:
                    if site[1] == category:
                        # Passing the output directory structure prompts/{category}/{prompt_category}
                        futures.append(
                            executor.submit(
                                process_site,
                                site,
                                output_dir,
                                category,
                                prompt_category,
                                prompt_template,
                            )
                        )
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
    categories_json_path = os.path.join(
        os.path.dirname(__file__), "../" * 2, "data/categories", categories_file
    )

    # Load categories and prompt categories from JSON file
    with open(categories_json_path, "r") as file:
        data = json.load(file)
        categories = data["categories"]

    script_dir = os.path.dirname(os.path.realpath(__file__))
    script_dir = os.path.join(script_dir, "../" * 2, "data", type)
    csv_file = os.path.join(script_dir, f"categorized-{type}-sites.csv")
    output_dir = os.path.join(script_dir, "prompts")
    os.makedirs(output_dir, exist_ok=True)

    # Define the prompt template
    prompt_template = """
    Give back newline-separated prompts of tasks to do based on the site {url}.
    The site theme is {category}, and the task category is {prompt_category}.
    Only give back these prompts, with one prompt per line (Just ONE LINE PER PROMPT, NOT ENUMERATED).
    Have there be 10 prompts, and have these prompts be tasks a user would normally do on the site.
    Have the prompts be a concrete task that can be accomplished on the site. Be as specific as possible as to what to achieve on the site.
    What I mean by this is: Have the task have a concrete endpoint in which it is to be considered a success.
    All of the prompts should be ACHIEVABLE on the site and be very specific to the theme.
    """

    create_prompts(csv_file, output_dir, categories, prompt_template, type)
