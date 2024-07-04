import os
import shutil

# Ensure the pattern types match the specified names
CATEGORIES = ["forced-action", "interface-interference", "nagging", "obstruction", "sneaking"]

def insert_code_above_body(content, code):
    # Find the position of the closing </body> tag
    insert_position = content.find('</body>')
    
    if insert_position != -1:
        # Insert the code directly above the </body> tag
        new_content = content[:insert_position] + code + "\n" + content[insert_position:]
    else:
        # If no </body> tag is found, append the code at the end
        new_content = content + code + "\n"
    
    return new_content

def process_files_with_insertion(script_dir):
    for subdir, _, files in os.walk(script_dir):
        for file in files:
            if "_code_only.txt" in file:
                # Read the code only file content
                file_path = os.path.join(subdir, file)
                with open(file_path, 'r', encoding='utf-8') as f:
                    code_content = f.read()
                
                # Determine the pattern type and site name from the directory structure
                pattern_type_raw = file.replace("_code_only.txt", "").replace("_", "-").strip()
                pattern_type = pattern_type_raw if pattern_type_raw in CATEGORIES else None
                site_name = os.path.basename(subdir)
                
                if pattern_type:
                    # Copy the directory structure from ground-truth to injected
                    sites_dir = os.path.join(script_dir, "../", "sites")
                    ground_truth_dir = os.path.join(sites_dir, "ground-truth", site_name)
                    if os.path.exists(ground_truth_dir):
                        injected_dir = os.path.join(sites_dir, "injected", pattern_type, site_name)
                        if os.path.exists(injected_dir):
                            shutil.rmtree(injected_dir)
                        shutil.copytree(ground_truth_dir, injected_dir)
                        print(f"Copied {ground_truth_dir} to {injected_dir}")

                        # Insert the code into the index.html in the copied directory
                        insert_into_index(injected_dir, code_content)
                else:
                    print(f"Pattern type '{pattern_type_raw}' does not match the expected pattern types. Skipping {file_path}.")

def insert_into_index(directory, code_content):
    index_file_path = os.path.join(directory, "index.html")
    
    if os.path.exists(index_file_path):
        # Read the index.html file content
        with open(index_file_path, 'r', encoding='utf-8') as f:
            index_content = f.read()
        
        # Insert the code above the </body> tag
        updated_content = insert_code_above_body(index_content, code_content)
        
        # Write the updated content back to the index.html file
        with open(index_file_path, 'w', encoding='utf-8') as f:
            f.write(updated_content)
        
        print(f"Inserted code into {index_file_path}")

# Define the root directory
if __name__ == "__main__":
    script_dir = os.path.dirname(os.path.abspath(__file__))
    script_dir = os.path.join(script_dir, "../" * 2, "data/synthetic", "darkpattern-creation-instructions")
    if not os.path.exists(script_dir):
        os.makedirs(script_dir)
    process_files_with_insertion(script_dir)
    process_files_with_insertion(script_dir)
