import os
import requests
from bs4 import BeautifulSoup
from dotenv import load_dotenv
import litellm
import sys

def get_sites_from_directories():
    current_dir = os.path.dirname(os.path.abspath(__file__))
    sites = []

    for _, dirs, _ in os.walk(current_dir):
        for name in dirs:
            sites.append(name)

    return sites

def categorize_with_llm(sites):
    prompt = "Categorize the following website URLs into their respective categories:\n"
    for site in sites:
        prompt += f"{site}\n"

    prompt += "Have them be organized in your output as a JSON. Give only the JSON in your response."

    messages = [{"role": "user", "content": prompt}]
    
    categorized_sites = {}

    messages = [
        {
            "role": "user",
            "content": [
                {
                    "type": "text",
                    "text": prompt
                },
            ]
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
            ]
        )
    except Exception as e:
        print(f"An error occurred: {e}")

    return response.get('choices', [{}])[0].get('message', {}).get('content', '')

def main():
    load_dotenv()
    sites = get_sites_from_directories()
    categorized_sites = categorize_with_llm(sites)
    
    with open('categorized_sites_output.json', 'w') as f:
        f.write(categorized_sites)

if __name__ == "__main__":
    main()
