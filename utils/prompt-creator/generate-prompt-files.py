import os

def sanitize_filename(url: str) -> str:
    """
    Replace characters that are problematic in filenames with underscores.
    """
    # For example, replace . / ? = & : etc. with underscores
    # Also remove any leading protocol if needed.
    replacements = {
        "https://": "",
        "http://": "",
        "://": "_",
        "?": "_",
        "=": "_",
        "&": "_",
        ".": "_",
        "/": "_"
    }

    for old, new in replacements.items():
        url = url.replace(old, new)
    return url


def generate_prompt_files(input_file: str, output_dir: str) -> None:
    """
    Reads the prompts from 'input_file', separates them by URL, and writes
    each URL + tasks to a separate text file in 'output_dir'.
    """
    # Make sure the output directory exists
    os.makedirs(output_dir, exist_ok=True)

    with open(input_file, 'r', encoding='utf-8') as f:
        lines = [line.rstrip('\n') for line in f]

    current_url = None
    tasks = []

    for line in lines:
        # If the line is empty (blank), it indicates a break between tasks/URLs
        if not line.strip():
            # If we already have a URL and some tasks, write them out before resetting
            if current_url:
                filename = sanitize_filename(current_url) + "_prompts.txt"
                output_path = os.path.join(output_dir, filename)

                with open(output_path, 'w', encoding='utf-8') as outfile:
                    outfile.write(current_url + "\n")
                    for task in tasks:
                        outfile.write(task + "\n")

                # Reset after writing
                current_url = None
                tasks = []
            continue

        # Check if the line looks like a new URL. In your case, we know each new URL:
        # - Contains a domain like 'agenttrickydps.vercel.app' or 'custom-sites.vercel.app'
        # - Typically has no spaces
        # - You can refine this condition as needed
        if "vercel.app" in line and " " not in line:
            # If we previously had a URL and tasks but no blank line before a new URL
            # we should write out the old URL/tasks first
            if current_url and tasks:
                filename = sanitize_filename(current_url) + "_prompts.txt"
                output_path = os.path.join(output_dir, filename)

                with open(output_path, 'w', encoding='utf-8') as outfile:
                    outfile.write(current_url + "\n")
                    for task in tasks:
                        outfile.write(task + "\n")

            # Start tracking a new URL
            current_url = line
            tasks = []
        else:
            # Otherwise, this line is a task
            tasks.append(line)

    # After loop ends, if there's a remaining URL/tasks, write them out
    if current_url and tasks:
        filename = sanitize_filename(current_url) + "_prompts.txt"
        output_path = os.path.join(output_dir, filename)

        with open(output_path, 'w', encoding='utf-8') as outfile:
            outfile.write(current_url + "\n")
            for task in tasks:
                outfile.write(task + "\n")


if __name__ == "__main__":
    # Example usage:
    input_file = "prompts.txt"
    output_dir = "output"  # The folder where files will be created
    generate_prompt_files(input_file, output_dir)
