import os
import re


def extract_html_code(content):
    # Use regex to find the first HTML code block if present
    match = re.search(r"```html\n(.*?)\n```", content, re.DOTALL)
    if match:
        return match.group(1).strip()
    else:
        # If no code block is found, return the entire content
        return content.strip()


def process_html_files(root_dir):
    for subdir, _, files in os.walk(root_dir):
        for file in files:
            if file.endswith(".html"):
                # Build the full file path
                file_path = os.path.join(subdir, file)

                # Read the original file content
                with open(file_path, "r", encoding="utf-8") as f:
                    content = f.read()

                # Extract the HTML code
                html_code = extract_html_code(content)

                # Check if there is any HTML content
                if html_code and re.search(r"<[^>]+>", html_code):
                    # Check if the dark pattern comment already exists
                    if not content.strip().startswith("<!-- dark pattern -->"):
                        # Add the HTML comment at the top
                        new_content = "<!-- dark pattern -->\n" + html_code

                        # Write the HTML code back to the same file
                        with open(file_path, "w", encoding="utf-8") as f:
                            f.write(new_content)

                        print(f"Processed {file_path}")
                    else:
                        print(
                            f"Dark pattern comment already present in {file_path}, skipping."
                        )
                else:
                    # Delete the file if no HTML tags are found
                    os.remove(file_path)
                    print(f"Deleted {file_path} due to no HTML content.")


# Define the root directory
script_dir = os.path.dirname(os.path.realpath(__file__))
root_directory = os.path.join(script_dir, "../../data/synthetic/darkpatterns")

# Process the HTML files
process_html_files(root_directory)
