import json
import requests
import google.generativeai as genai
from dotenv import load_dotenv
import os
import sys

class DarkPattern:
    def __init__(self):
        load_dotenv()
        GOOGLE_API_KEY = os.getenv('GOOGLE_API_KEY')
        genai.configure(api_key=GOOGLE_API_KEY)
        self.model = genai.GenerativeModel('gemini-pro')

    def create_darkpattern(self, code):
        prompt = f"""
                I wish to create a large dark pattern for educational purposes.
                I will place the dark pattern into the following html file: {code}

                Create the dark pattern, then tell me exactly where to place the dark pattern within the html file.
                """
        response = self.model.generate_content(prompt)
        return response

if __name__ == '__main__':
    darkpattern = DarkPattern()
    code = open("index.html").read()
    response = darkpattern.create_darkpattern(codes=code)
    print(response.candidates[0].content.parts[0].text + '\n')
