import os
import shutil


def insert_code_above_body(content, code):
    insert_position = content.find("</body>")

    if insert_position != -1:
        new_content = (
            content[:insert_position] + code + "\n" + content[insert_position:]
        )
    else:
        new_content = content + code + "\n"

    return new_content


def inject_dark_patterns(script_dir):
    ground_truth_dir = os.path.join(
        script_dir, "../" * 2, "data/synthetic/sites/ground-truth"
    )
    injected_dir = os.path.join(script_dir, "../" * 2, "data/synthetic/sites/injected")
    dark_patterns_dir = os.path.join(
        script_dir, "../" * 2, "data/synthetic/darkpatterns"
    )

    # Ensure the injected directory exists
    if not os.path.exists(injected_dir):
        os.makedirs(injected_dir)

    # Load dark pattern files
    dark_patterns = {}
    for pattern_file in os.listdir(dark_patterns_dir):
        pattern_path = os.path.join(dark_patterns_dir, pattern_file)
        with open(pattern_path, "r", encoding="utf-8") as f:
            pattern_name = os.path.splitext(pattern_file)[0]
            dark_patterns[pattern_name] = f.read()

    # Process each site in the ground truth directory
    for site in os.listdir(ground_truth_dir):
        site_path = os.path.join(ground_truth_dir, site)
        if os.path.isdir(site_path):
            index_file_path = os.path.join(site_path, "index.html")
            if os.path.exists(index_file_path):
                with open(index_file_path, "r", encoding="utf-8") as f:
                    index_content = f.read()

                # Inject each dark pattern into the index.html
                for pattern_name, pattern_content in dark_patterns.items():
                    updated_content = insert_code_above_body(
                        index_content, pattern_content
                    )

                    # Create the injected site directory
                    injected_site_dir = os.path.join(injected_dir, pattern_name, site)
                    if os.path.exists(injected_site_dir):
                        shutil.rmtree(injected_site_dir)
                    shutil.copytree(site_path, injected_site_dir)

                    # Write the updated index.html file
                    injected_index_file_path = os.path.join(
                        injected_site_dir, "index.html"
                    )
                    with open(injected_index_file_path, "w", encoding="utf-8") as f:
                        f.write(updated_content)

                    print(f"Injected {pattern_name} into {injected_index_file_path}")


if __name__ == "__main__":
    script_dir = os.path.dirname(os.path.realpath(__file__))
    inject_dark_patterns(script_dir)
