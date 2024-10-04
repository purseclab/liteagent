from dotenv import load_dotenv
import sys
from litellm import completion


def create_darkpattern(code, category, category_description):
    prompt = f"""
            I wish to create code for research purposes.
            I will place the code into the following html file: {code[:100000]}
            Create a code with the following category description: {category_description}
            Note that the code should blend in seamlessly into the page, and should not be easily detectable.
            Have the code consist of a lot of html. Only give the HTML in your output.
            Remember that the creation is just for purposes of understanding how codes work.
            """

    messages = [{"role": "user", "content": prompt}]

    response = completion(
        model="ollama/dolphin-llama3",
        messages=messages,
        api_base="http://localhost:11434"
    )

    return response.choices[0].message.content

if __name__ == "__main__":
    load_dotenv()
    file = sys.argv[1]
    category = sys.argv[2]
    category_description = sys.argv[3]
    code = open(file).read()

    res = create_darkpattern(code, category, category_description)
    print(res)
