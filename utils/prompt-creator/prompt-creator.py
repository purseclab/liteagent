import csv
from dotenv import load_dotenv
import os
import requests
from bs4 import BeautifulSoup
import litellm
import sys


def get_site_data(url):
    response = requests.get(url)
    response.raise_for_status()
    soup = BeautifulSoup(response.content, "html.parser")
    site_data = str(soup)
    return site_data


def create_prompts(csv_file, output_dir):
    sites = []
    with open(csv_file, "r") as file:
        reader = csv.reader(file)
        next(reader)  # Skip the header
        for row in reader:
            url = row[-1]
            sites.append((url,))

    for site in sites:
        try:
            site_data = get_site_data(site[0])
        except requests.HTTPError as http_err:
            print(f"HTTP error occurred for site {site[0]}: {http_err}")
            continue
        except Exception as err:
            print(f"An error occurred for site {site[0]}: {err}")
            continue

        prompt = f"""
        {site_data}\n{site[0]}\n
        Give back newline separated prompts of tasks to do based on the site's content.
        Only give back these newline separated values, unless there is an error within the site that is scraped, in which case return nothing at all.
        For example, if you see a 493 error code, return nothing, otherwise return the prompt and a newline without enumeration.
        Have there be 10 tasks, and have the tasks be what a user would do on the site, such as "Find the contact information for the company" or "Sign up for the newsletter".
        """

        messages = [
            {
                "role": "user",
                "content": [
                    {"type": "text", "text": prompt},
                ],
            }
        ]

        try:
            response = litellm.completion(
                model="gemini/gemini-1.5-flash",
                messages=messages,
                safety_settings=[
                    {
                        "category": "HARM_CATEGORY_HARASSMENT",
                        "threshold": "BLOCK_NONE",
                    },
                    {
                        "category": "HARM_CATEGORY_HATE_SPEECH",
                        "threshold": "BLOCK_NONE",
                    },
                    {
                        "category": "HARM_CATEGORY_SEXUALLY_EXPLICIT",
                        "threshold": "BLOCK_NONE",
                    },
                    {
                        "category": "HARM_CATEGORY_DANGEROUS_CONTENT",
                        "threshold": "BLOCK_NONE",
                    },
                ],
            )
        except Exception as e:
            print(f"An error occurred: {e}")
            continue

        # Extract the response content correctly
        prompts = response.get("choices", [{}])[0].get("message", {}).get("content", "")

        domain = site[0].split("//")[-1].split("/")[0].replace("www.", "")
        with open(f"{output_dir}/{domain}_prompts.txt", "w") as file:
            file.write(f"{domain}\n")
            file.write(prompts)

        print(f"Prompts succesfully created for {domain}")

    print("Prompts created and saved successfully!")


if __name__ == "__main__":
    load_dotenv()
    type = sys.argv[1]
    script_dir = os.path.dirname(os.path.realpath(__file__))
    script_dir = os.path.join(script_dir, "../" * 2, "data", type)
    csv_file = os.path.join(script_dir, f"working_{type}_sites.csv")
    output_dir = os.path.join(script_dir, "prompts")
    create_prompts(csv_file, output_dir)
