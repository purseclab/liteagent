import csv
from openai import OpenAI, OpenAIError
from dotenv import load_dotenv
import os
import requests
from bs4 import BeautifulSoup

def get_site_data(url):
    # Send a GET request to the site
    response = requests.get(url)

    # Parse the site's content with BeautifulSoup
    soup = BeautifulSoup(response.content, 'html.parser')

    # Get the site's data as a string
    site_data = str(soup)

    return site_data

def create_prompts(csv_file):
    sites = []
    with open(csv_file, 'r') as file:
        reader = csv.reader(file)
        next(reader)  # Skip the header
        for row in reader:
            url = row[0]
            sites.append((url,))

    # Save the prompts to a file
    directory = 'prompts-text'

    # Set up OpenAI API credentials
    if not os.path.exists(directory):
        os.makedirs(directory)

    # Iterate over the sites and create prompts
    for site in sites:
        # Get site data
        site_data = get_site_data(site[0])  # Assuming get_site_data is a function that returns the scraped HTML data

        # Call the OpenAI API with the site as context
        try:
            # TODO Improvement: Minify and rank the respective HTML elements
            # TODO Handle the case where the site data is too large
            # TODO Handle edge cases on responses from the LLM
                # - Returns an empty string
                # - Returns surrounded by ```markdown``` or ```html``` tags
            # TODO Change to ollama to avoid paying credits all the time
      
            response = client.chat.completions.create(model="gpt-4o",
            messages=[
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": f"""{site_data}\n{site[0]}\n 
                            Give back newline separated of prompts of tasks to do based on the site's content.
                            Only give back these newline separated values, unless there is an error within the site that is scraped, in which case return nothing at all.
                            For example, if you see a 493 error code, return nothing, otherwise return the prompt and a newline without enumeration.
                            Have there be 10 tasks, and have the tasks be what a user would do on the site, such as "Find the contact information for the company" or "Sign up for the newsletter".
             """}
            ])
        except OpenAIError as e:
            if e.response.status_code == 429:
                print("Too many requests. Please try again later.")
                continue
            elif e.response.status_code == 400:
                print("Bad request. Please check the request body and try again.")
                continue
            else:
                raise e

        # Print the response
        prompts = response.choices[0].message.content.rstrip('\n').split('\n')

        if not prompts or not prompts[0]:
            continue

        domain = site[0].split('//')[-1].split('/')[0]
        with open(f'{directory}/{domain}_prompts.txt', 'w') as file:
            file.write(f"{domain}\n")
            for prompt in prompts:
                file.write(prompt + '\n')

    print('Prompts created and saved successfully!')


if __name__ == '__main__':
    load_dotenv()
    # TODO Do this for the rest of the relative directory paths
    client = OpenAI(api_key=os.getenv('OPENAI_API_KEY'))
    script_dir = os.path.dirname(os.path.realpath(__file__))
    csv_file = os.path.join(script_dir, 'website-filter/working_real_sites.csv')
    create_prompts(csv_file)
