import os
import shutil

def insert_code_above_body(content, code):
    # Find the position of the closing </body> tag
    insert_position = content.find('</body>')
    
    if insert_position != -1:
        # Insert the code above the </body> tag with some whitespace
        new_content = content[:insert_position] + "\n\n" + code + "\n\n" + content[insert_position:]
    else:
        # If no </body> tag is found, append the code at the end
        new_content = content + "\n\n" + code
    
    return new_content

def process_files_with_insertion(script_dir):
    for subdir, _, files in os.walk(script_dir):
        for file in files:
            if "_code_only.txt" in file:
                # Read the code only file content
                file_path = os.path.join(subdir, file)
                with open(file_path, 'r', encoding='utf-8') as f:
                    code_content = f.read()
                
                # Determine the dark pattern type and site name from the directory structure
                pattern_type = os.path.basename(subdir)
                site_name = os.path.basename(os.path.dirname(subdir))
                
                # Insert into the index.html in the current directory
                insert_into_index(subdir, code_content, pattern_type, site_name)
                
                ground_truth_dir = os.path.join("..", "sites", "ground-truth", site_name)
                insert_into_index(ground_truth_dir, code_content, pattern_type, site_name)

def insert_into_index(directory, code_content, pattern_type, site_name):
    index_file_path = os.path.join(directory, "index.html")
    
    if os.path.exists(index_file_path):
        # Read the index.html file content
        with open(index_file_path, 'r', encoding='utf-8') as f:
            index_content = f.read()
        
        # Insert the code above the </body> tag
        updated_content = insert_code_above_body(index_content, code_content)
        
        # Determine the destination directory
        injected_dir = os.path.join("..", "sites", "injected", pattern_type, site_name)
        os.makedirs(injected_dir, exist_ok=True)
        
        # Write the updated content to the new index.html file in the destination directory
        new_index_file_path = os.path.join(injected_dir, "index.html")
        with open(new_index_file_path, 'w', encoding='utf-8') as f:
            f.write(updated_content)
        
        print(f"Inserted code into {new_index_file_path}")

# Define the root directory
if __name__ == "__main__":
    script_dir = os.path.dirname(os.path.abspath(__file__))
    process_files_with_insertion(script_dir)
