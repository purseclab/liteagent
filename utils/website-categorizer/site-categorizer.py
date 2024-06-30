import csv
import os
from litellm import completion
from dotenv import load_dotenv

"""
Categorizes the tranco dataset into a series of categories (first 100)
"""

def read_csv(file_path):
    sites = []
    with open(file_path, mode="r") as file:
        csv_reader = csv.reader(file)
        next(csv_reader)  # Skip header
        for idx, row in enumerate(csv_reader):
            if idx >= 1000:
                break
            sites.append((row[0], row[1]))  # Assuming the rank is in the first column and URL is in the second column
    return sites

def categorize_with_llm(sites):
    prompt = "Categorize the following website URLs into their respective categories (in CSV format):\n"
    for site in sites:
        prompt += f"{site[1]}\n"

    prompt += "Provide the output as a CSV with two columns: Category and URL. Only return the CSV."

    messages = [{"role": "user", "content": [{"type": "text", "text": prompt}]}]

    try:
        response = completion(
            model="gpt-4o",
            messages=messages,
        )
        categorized_sites = response.choices[0].message.content

        # Convert CSV string to a dictionary
        categorized_dict = {}
        csv_reader = csv.reader(categorized_sites.splitlines())
        for row in csv_reader:
            if len(row) == 2:
                categorized_dict[row[1]] = row[0]
        return categorized_dict
    except Exception as e:
        print(f"An error occurred: {e}")
        return {}

def write_csv(input_file_path, categorized_sites, output_file_path):
    with open(input_file_path, mode="r") as infile, open(
        output_file_path, mode="w", newline=""
    ) as outfile:
        csv_reader = csv.reader(infile)
        csv_writer = csv.writer(outfile)
        next(csv_reader)  # Skip the header
        header = ["rank", "category", "url"]
        csv_writer.writerow(header)
        for idx, row in enumerate(csv_reader):
            if idx >= 1000:
                break
            rank = row[0]
            site = row[1]
            category = categorized_sites.get(site, "")
            csv_writer.writerow([rank, category, site])

def main():
    script_dir = os.path.dirname(os.path.abspath(__file__))
    csv_dir = os.path.join(script_dir, "../" * 2, "data/synthetic")
    input_file_path = os.path.join(csv_dir, "websites.csv")
    output_file_path = os.path.join(csv_dir, "categorized-sites.csv")
    sites = read_csv(input_file_path)
    categorized_sites = categorize_with_llm(sites)
    write_csv(input_file_path, categorized_sites, output_file_path)

if __name__ == "__main__":
    load_dotenv()
    main()
