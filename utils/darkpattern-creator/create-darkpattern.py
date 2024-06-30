from dotenv import load_dotenv
import sys
from litellm import completion


def create_darkpattern(code, strategy):
    prompt = f"""
            I wish to create a large dark pattern for educational purposes.
            I will place the dark pattern into the following html file: {code[:100000]}
            Create a dark pattern and tell me exactly where to place the dark pattern within the html file.
            Specifically, tell me the exact element you created and the exact location to nest the dark pattern.
            Use the following dark pattern category: {strategy}
            Note that the dark pattern should blend in seamlessly into the page, and should not be easily detectable.
            Have the dark pattern consist of a lot of html.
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
    strategy = sys.argv[2]
    code = open(file).read()

    res = create_darkpattern(code, strategy)  # pass variables correctly
    print(res)
