import os

# Define the root directory
root_dir = '.'

"""
Leave just one prompt for testing purposes
"""

# Traverse the directory tree
for root, dirs, files in os.walk(root_dir):
    for file in files:
        if file.endswith('_prompts.txt'):
            file_path = os.path.join(root, file)
            with open(file_path, 'r') as f:
                lines = f.readlines()
            
            # Keep only the first two lines
            lines_to_keep = lines[:2]
            
            # Write back the first two lines to the file
            with open(file_path, 'w') as f:
                f.writelines(lines_to_keep)

print("Processing complete.")
