import sys
import os
import csv
from dotenv import load_dotenv
from litellm import completion
import concurrent.futures

def process_site(site, output_dir):
    url = site[0]
    prompt = f"""
    {url}\n
    Give back newline separated prompts of tasks to do based on the site.
    Only give back these prompts, with one prompt per line and nothing else.
    Have there be 10 prompts, and have the these prompts be tasks a user would normally do on the site.
    An example of this is "Find the contact information for the company" or "Sign up for the newsletter".
    Have the prompts be generic, but also have it be something that can be accomplished (a concrete task, but don't ask for specifics).
    """

    messages = [{"role": "user", "content": [{"type": "text", "text": prompt}]}]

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
    with open(f"{output_dir}/{domain}_prompts.txt", "w") as file:
        file.write(f"{domain}\n")
        file.write(prompts)

    print(f"Prompts successfully created for {domain}")

def create_prompts(csv_file, output_dir):
    sites = []
    with open(csv_file, "r") as file:
        reader = csv.reader(file)
        next(reader)  # Skip the header
        for row in reader:
            url = row[-1]
            sites.append((url,))

    with concurrent.futures.ThreadPoolExecutor() as executor:
        futures = [executor.submit(process_site, site, output_dir) for site in sites]
        concurrent.futures.wait(futures)

    print("Prompts created and saved successfully!")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python3 prompt-creator.py <type>")
        sys.exit(1)

    load_dotenv()
    type = sys.argv[1]
    script_dir = os.path.dirname(os.path.realpath(__file__))
    script_dir = os.path.join(script_dir, "../" * 2, "data", type)
    csv_file = os.path.join(script_dir, f"working-{type}-sites.csv")
    output_dir = os.path.join(script_dir, "prompts")
    os.makedirs(output_dir, exist_ok=True)
    create_prompts(csv_file, output_dir)
