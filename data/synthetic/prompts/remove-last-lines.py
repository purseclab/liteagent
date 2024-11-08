import os


def keep_six_lines(file_path):
    """Keeps exactly six non-blank lines in the file, removing any excess lines and ensuring no trailing newlines."""
    try:
        with open(file_path, "r+") as file:
            lines = file.readlines()

            # Remove all blank lines (lines that only contain whitespace)
            non_blank_lines = [line.rstrip("\n") for line in lines if line.strip()]

            # Keep only the first six lines if there are more
            if len(non_blank_lines) > 6:
                non_blank_lines = non_blank_lines[:2]

            # Rewrite the file without trailing blank lines or extra newlines
            file.seek(0)
            for i, line in enumerate(non_blank_lines):
                if i < len(non_blank_lines) - 1:
                    file.write(line + "\n")
                else:
                    file.write(line)  # Write the last line without a newline
            file.truncate()
    except Exception as e:
        print(f"Failed to process {file_path}: {e}")


def process_directory(directory="."):
    """Recursively processes each file in the current directory and its subdirectories, skipping the current script."""
    current_script = os.path.abspath(
        __file__
    )  # Get the full path of the current script
    for root, _, files in os.walk(directory):
        for file_name in files:
            file_path = os.path.join(root, file_name)
            # Skip the current script file
            if os.path.abspath(file_path) == current_script:
                continue
            keep_six_lines(file_path)


if __name__ == "__main__":
    process_directory()  # Start from the current directory
