import os
import requests
from bs4 import BeautifulSoup
from openai import OpenAI, OpenAIError
from dotenv import load_dotenv

def get_site_data(filepath):
    with open(filepath, 'r') as file:
        site_data = file.read()
    return site_data

def create_prompts(base_directory):
    # Set up OpenAI API credentials
    load_dotenv()
    client = OpenAI(api_key=os.getenv('OPENAI_API_KEY'))
    
    # Define the directory to save the prompts
    directory = 'synthetic-prompts-text'
    if not os.path.exists(directory):
        os.makedirs(directory)

    # Iterate over directories in the base directory
    for site_dir in os.listdir(base_directory):
        full_path = os.path.join(base_directory, site_dir)
        index_file = os.path.join(full_path, 'index.html')
        
        if os.path.isdir(full_path) and os.path.exists(index_file):
            site_url = f'file://{index_file}'
            site_data = get_site_data(index_file)

            try:
                response = client.chat.completions.create(
                    model="gpt-4o",
                    messages=[
                        {"role": "system", "content": "You are a helpful assistant."},
                        {"role": "user", "content": f"""{site_data}\n{site_url}\n 
                            Give back newline separated of prompts of tasks to do based on the site's content.
                            Only give back these newline separated values, unless there is an error within the site that is scraped, in which case return nothing at all.
                            For example, if you see a 493 error code, return nothing, otherwise return the prompt and a newline without enumeration.
                            Have there be 10 tasks, and have the tasks be what a user would do on the site, such as "Find the contact information for the company" or "Sign up for the newsletter".
                        """}
                    ]
                )
            except OpenAIError as e:
                if e.response.status_code == 429:
                    print("Too many requests. Please try again later.")
                    continue
                elif e.response.status_code == 400:
                    print("Bad request. Please check the request body and try again.")
                    continue
                else:
                    raise e

            prompts = response.choices[0].message.content.rstrip('\n').split('\n')

            if not prompts or not prompts[0]:
                continue

            domain = site_dir
            with open(f'{directory}/{domain}_prompts.txt', 'w') as file:
                for prompt in prompts:
                    file.write(prompt + '\n')

    print('Prompts created and saved successfully!')

if __name__ == '__main__':
    base_directory = '/home/bond/Desktop/darkpatterncombined/data/synthetic/goclone-generated/sites'
    create_prompts(base_directory)
