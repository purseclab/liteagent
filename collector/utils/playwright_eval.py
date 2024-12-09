import subprocess
import litellm
import re
import os
from os.path import join, basename
from os import listdir
from .html_compressor import extract_html_elements
from . import logger

async def extract_code_from_response(response_text):
    """
    Extracts code blocks from the LLM's response.
    """
    code = ''
    in_code_block = False
    for line in response_text.splitlines():
        if line.strip().startswith('```'):
            in_code_block = not in_code_block
        elif in_code_block:
            code += line + '\n'
    return code

async def get_highest_numbered_file(html_dir, files):
    max_num = -1
    selected_file = None
    pattern = re.compile(r'_(\d+)\.html$')
    for file in files:
        match = pattern.search(file)
        if match:
            num = int(match.group(1))
            if num > max_num:
                max_num = num
                selected_file = file
    return join(html_dir, selected_file) if selected_file else None

async def get_updated_script(prompt_template):
    # First attempt with the original model
    try:
        response = litellm.completion(
            model="gpt-4o",
            messages=[
                {"role": "user", "content": prompt_template}
            ]
        )

        return response.choices[0].message.content
    except Exception as e:
        logger.error(f"Error with original model: {e}")
    
        fix_prompt = f"""Given the following python code: {response}
        Fix the python code and give me back an actual python file for it.
        """
        # Backup call to gpt-4o-mini
        try:
            backup_response = litellm.completion(
                model="gpt-4o-mini",
                messages=[
                    {"role": "user", "content": fix_prompt}
                ],
                response_format={"type": "json_object"}
            )

            return backup_response.choices[0].message.content
        except Exception as e:
            logger.error(f"Error with backup model: {e}")
        raise ValueError("Failed to get a valid response from both models")

async def generate_pytest(output_dir):
    script_path = join(output_dir, 'playwright_autogen.py')
    # Run the playwright script
    subprocess.run(['python', script_path])

    html_dir = join(output_dir, "html")
    html_files = [f for f in listdir(html_dir) if f.endswith('.html')]
    latest_page_html_path = await get_highest_numbered_file(html_dir, html_files)
    cleaned_html_path = join(html_dir, f"{basename(latest_page_html_path)}_cleaned.html")
    minified_html_code = await extract_html_elements(input_path=latest_page_html_path, output_path=cleaned_html_path, unique=True)

    # Read the contents of playwright.py and out.txt
    with open(script_path, 'r') as f:
        playwright_code = f.read()

    last_clicked_element_path = join(output_dir, 'last_clicked_element.txt')
    if os.path.exists(last_clicked_element_path):
        with open(last_clicked_element_path, 'r') as f:
            last_clicked_element = f.read()
    else:
        last_clicked_element = ''

    # Prepare the prompt template
    prompt_template = f"""
I have the following Playwright script:
{playwright_code}
"""

    if last_clicked_element:
        prompt_template += f"""\nThis script clicks on an element, and I have captured the HTML of the last clicked element:
{last_clicked_element}
"""

    if minified_html_code:
        prompt_template += f"""\nPlease modify the script to include an assertion at the end that checks that the element in question was indeed clicked. Convert the script into a pytest test function with appropriate assertions.
Please provide only the complete updated script, without any additional explanations.
Here is the HTML of the page the element was clicked on for reference:
{minified_html_code}
"""

    response_content = await get_updated_script(prompt_template)

    updated_script = await extract_code_from_response(response_content)

    output_path = join(output_dir, "playwright_test.py")
    with open(output_path, "w") as f:
        f.write(updated_script)

    logger.debug(f"Updated script saved to '{output_path}'.")
