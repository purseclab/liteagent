import os
from typing import Optional
from bs4 import BeautifulSoup


def get_html_structure(soup, indent=0) -> str:
    structure = ""
    for element in soup.children:
        if isinstance(element, str):
            continue
        class_attr = (
            f' class="{" ".join(element.get("class"))}"' if element.get("class") else ""
        )
        structure += " " * indent + f"<{element.name}{class_attr}>\n"
        structure += get_html_structure(element, indent + 2)
    return structure


async def extract_html_elements(
    input_path: str,
    output_path: Optional[str] = None,
    unique: bool = False,
    output_format: str = "html",  # 'text' or 'html'
) -> str:
    """
    Extracts HTML structure from the given HTML file.

    Args:
        input_path (str): Path to the input HTML file.
        output_path (Optional[str]): Path to save the output list. If None, the list is not saved to a file.
        unique (bool): If True, only unique elements are listed.
        output_format (str): Format of the output file. 'text' for plain text, 'html' for HTML formatted list.

    Returns:
        str: The HTML structure extracted from the input file.
    """
    # Validate input file
    if not os.path.isfile(input_path):
        raise FileNotFoundError(f"The input file '{input_path}' does not exist.")

    # Read HTML content
    with open(input_path, "r", encoding="utf-8") as file:
        html_content = file.read()

    # Parse HTML using BeautifulSoup
    soup = BeautifulSoup(html_content, "html.parser")

    structure = get_html_structure(soup)

    # If output_path is provided, write to the specified file
    if output_path:
        with open(output_path, "w", encoding="utf-8") as out_file:
            out_file.write(structure)

    return structure


async def extract_elements_from_string(html_content: str, unique: bool = False) -> str:
    """
    Extracts HTML structure from a given HTML string.

    Args:
        html_content (str): The HTML content as a string.
        unique (bool): If True, only unique elements are listed.

    Returns:
        str: The HTML structure extracted from the HTML string.
    """
    soup = BeautifulSoup(html_content, "html.parser")
    structure = get_html_structure(soup)
    return structure
