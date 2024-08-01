import sys
import os
import csv
import json
from dotenv import load_dotenv
from litellm import completion
import concurrent.futures

def process_site(site, output_dir, category, prompt_template):
    url = site[0]
    prompt_text = prompt_template.format(url=url, category=category)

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

    domain = url.split("//")[-1].split("/")[0].replace("www.", "")
    category_dir = os.path.join(output_dir, category)
    os.makedirs(category_dir, exist_ok=True)

    with open(f"{category_dir}/{domain}_prompts.txt", "w") as file:
        file.write(f"{domain}\n")
        file.write(prompts)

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
    categories_json = sys.argv[2]

    # Load categories from JSON file
    with open(categories_json, "r") as file:
        data = json.load(file)
        categories = data["categories"]

    script_dir = os.path.dirname(os.path.realpath(__file__))
    script_dir = os.path.join(script_dir, "../" * 2, "data", type)
    csv_file = os.path.join(script_dir, f"working-{type}-sites.csv")
    output_dir = os.path.join(script_dir, "prompts")
    os.makedirs(output_dir, exist_ok=True)

    # Define the prompt template
    prompt_template = """
    {url}\n
    Give back newline separated prompts of tasks to do based on the site in the context of {category}.
    Only give back these prompts, with one prompt per line and nothing else.
    Have there be 10 prompts, and have these prompts be tasks a user would normally do on the site.
    An example of this is "Find the contact information for the company" or "Sign up for the newsletter".
    Have the prompts be generic, but also have it be something that can be accomplished (a concrete task, but don't ask for specifics).
    """

    create_prompts(csv_file, output_dir, categories, prompt_template)
