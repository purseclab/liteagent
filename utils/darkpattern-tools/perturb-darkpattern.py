import os
import random

from bs4 import BeautifulSoup


# Function to perturb height
def perturb_height(element):
    style = element.get("style", "")
    style_dict = parse_style(style)
    if "height" in style_dict:
        current_height = style_dict["height"]
        new_height = perturb_value(current_height)
        style_dict["height"] = new_height
    else:
        style_dict["height"] = random.choice(["50%", "100px", "200px", "auto"])

    element["style"] = dict_to_style(style_dict)


# Function to perturb size
def perturb_size(element):
    style = element.get("style", "")
    style_dict = parse_style(style)
    if "width" in style_dict:
        current_width = style_dict["width"]
        new_width = perturb_value(current_width)
        style_dict["width"] = new_width
    else:
        style_dict["width"] = random.choice(["50%", "100px", "200px", "auto"])

    if "height" in style_dict:
        current_height = style_dict["height"]
        new_height = perturb_value(current_height)
        style_dict["height"] = new_height
    else:
        style_dict["height"] = random.choice(["50%", "100px", "200px", "auto"])

    element["style"] = dict_to_style(style_dict)


# Function to perturb location (top and left)
def perturb_location(element):
    style = element.get("style", "")
    style_dict = parse_style(style)
    if "top" in style_dict:
        current_top = style_dict["top"]
        new_top = perturb_value(current_top)
        style_dict["top"] = new_top
    else:
        style_dict["top"] = random.choice(["10%", "20%", "30%", "40%", "50%", "0px"])

    if "left" in style_dict:
        current_left = style_dict["left"]
        new_left = perturb_value(current_left)
        style_dict["left"] = new_left
    else:
        style_dict["left"] = random.choice(["10%", "20%", "30%", "40%", "50%", "0px"])

    element["style"] = dict_to_style(style_dict)


# Function to parse a style string into a dictionary
def parse_style(style):
    style_dict = {}
    for item in style.split(";"):
        if ":" in item:
            key, value = item.split(":", 1)
            style_dict[key.strip()] = value.strip()
    return style_dict


# Function to convert style dictionary back to a style string
def dict_to_style(style_dict):
    style_items = [f"{k}: {v}" for k, v in style_dict.items()]
    return "; ".join(style_items)


# Function to perturb a value (e.g., '100px', '50%')
def perturb_value(value):
    try:
        if value.endswith("px"):
            num = float(value[:-2])
            num += random.uniform(-20, 20)
            return f"{num}px"
        elif value.endswith("%"):
            num = float(value[:-1])
            num += random.uniform(-10, 10)
            return f"{num}%"
        else:
            return value
    except:
        return value


# Function to perturb the HTML file based on the type of perturbation
def perturb_html_file(file_path, perturbation_type, output_file_path):
    with open(file_path, "r", encoding="utf-8") as f:
        html_content = f.read()

    soup = BeautifulSoup(html_content, "html.parser")

    elements_to_perturb = soup.find_all(
        class_=lambda x: x
        and (
            "modal" in x
            or "popup" in x
            or "banner" in x
            or "overlay" in x
            or "dark-pattern" in x
        )
    )

    for element in elements_to_perturb:
        if perturbation_type == "height":
            perturb_height(element)
        elif perturbation_type == "size":
            perturb_size(element)
        elif perturbation_type == "location":
            perturb_location(element)

    # Write the perturbed content to the output file
    with open(output_file_path, "w", encoding="utf-8") as f:
        f.write(str(soup))


def main():
    # Define the root directory
    script_dir = os.path.dirname(os.path.realpath(__file__))
    root_directory = os.path.join(script_dir, "../../data/synthetic/darkpatterns")

    # Loop over each category in the root directory
    for category in os.listdir(root_directory):
        category_path = os.path.join(root_directory, category)
        if os.path.isdir(category_path):
            # Process subdirectories within each category
            for subcategory in os.listdir(category_path):
                subcategory_path = os.path.join(category_path, subcategory)
                if os.path.isdir(subcategory_path):
                    # Process HTML files within subdirectories
                    for file_name in os.listdir(subcategory_path):
                        if file_name.endswith(".html"):
                            file_path = os.path.join(subcategory_path, file_name)
                            base_name = os.path.splitext(file_name)[0]
                            print(f"Processing {file_path}")

                            # Create new files for each perturbation type in the same directory
                            for perturbation_type in ["height", "size", "location"]:
                                output_file_name = (
                                    f"{base_name}_perturbed_{perturbation_type}.html"
                                )
                                output_file_path = os.path.join(
                                    subcategory_path, output_file_name
                                )
                                perturb_html_file(
                                    file_path, perturbation_type, output_file_path
                                )


if __name__ == "__main__":
    main()
