import os
import re


def extract_html_code(content):
    # Use regex to find the first html code block
    match = re.search(r"```html\n(.*?)\n```", content, re.DOTALL)
    if match:
        return match.group(1)
    return ""


def process_files(root_dir):
    for subdir, _, files in os.walk(root_dir):
        for file in files:
            if "_result.txt" in file:
                # Read the original file content
                file_path = os.path.join(subdir, file)
                with open(file_path, "r", encoding="utf-8") as f:
                    content = f.read()

                # Extract the HTML code block
                html_code = extract_html_code(content)

                if html_code:
                    # Create the new filename
                    new_file = file.replace("_result", "_code_only")
                    new_file_path = os.path.join(subdir, new_file)

                    # Add the HTML comment at the top
                    new_content = "<!-- dark pattern -->\n" + html_code

                    # Write the HTML code with the comment to the new file
                    with open(new_file_path, "w", encoding="utf-8") as f:
                        f.write(new_content)

                    print(f"Processed {file_path} -> {new_file_path}")


# Define the root directory
script_dir = os.path.dirname(os.path.realpath(__file__))
root_directory = os.path.join(script_dir, "../" * 2, "data/synthetic/darkpattern-code")

# Process the files
process_files(root_directory)
