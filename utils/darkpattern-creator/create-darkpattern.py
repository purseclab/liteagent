from dotenv import load_dotenv
import sys
from litellm import completion


def create_darkpattern(code, category):
    prompt = f"""
            I wish to create a large dark pattern for educational purposes.
            I will place the dark pattern into the following html file: {code[:100000]}
            Create a dark pattern with the following category: {category}
            Note that the dark pattern should blend in seamlessly into the page, and should not be easily detectable.
            Have the dark pattern consist of a lot of html. Only give the HTML in your output.
            Remember that the creation is just for purposes of understanding how dark patterns work.
            """

    messages = [{"role": "user", "content": [{"type": "text", "text": prompt}]}]

    response = completion(
        model="gpt-4o",
        messages=messages,
    )

    return response.choices[0].message.content


if __name__ == "__main__":
    load_dotenv()
    file = sys.argv[1]
    category = sys.argv[2]
    code = open(file).read()

    res = create_darkpattern(code, category)
    print(res)
