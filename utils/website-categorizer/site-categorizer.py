import csv
import json
import os
import sys
from concurrent.futures import ThreadPoolExecutor, as_completed

from dotenv import load_dotenv
from litellm import completion

"""
Categorizes sites into site category and processes real and synthetic sites differently.
"""


def categorize_with_llm_batch(sites_batch, categories):
    # Check if categories are dictionaries and extract the 'name' field if needed
    category_names = [
        category["name"] if isinstance(category, dict) else category
        for category in categories["categories"]
    ]

    # Build the prompt
    prompt = (
        "Please categorize the following website URLs into their respective categories. "
        "Each URL must be categorized into one of the following categories (pick one category per site):\n"
    )
    prompt += ", ".join(category_names) + "\n\n"
    prompt += "Below are the URLs that need categorization:\n"
    for site in sites_batch:
        prompt += f"{site[1]}\n"

    prompt += (
        "\nReturn the result in CSV format with exactly two columns: 'Category' and 'URL'. "
        "Ensure that each line contains a valid category followed by a URL, separated by a comma. "
        "Do not include any extra text, code block markers, or additional formatting in the response."
    )

    # Pass the prompt as a string
    messages = [{"role": "user", "content": prompt}]

    try:
        response = completion(
            model="gpt-4o",
            messages=messages,
        )
        categorized_sites = response.choices[0].message.content

        # Clean the response by removing any unwanted characters
        categorized_sites = categorized_sites.strip().replace("```", "").strip()

        print("LLM Response (Cleaned):", categorized_sites)  # Debugging line

        # Convert CSV string to a dictionary
        categorized_dict = {}
        csv_reader = csv.reader(categorized_sites.splitlines())
        allowed_categories = set(category_names)

        for row in csv_reader:
            if len(row) == 2:
                category, url = row
                if category in allowed_categories:
                    categorized_dict[url] = category
                else:
                    print(
                        f"Unknown category '{category}' for URL '{url}', marking as Uncategorized."
                    )
                    categorized_dict[url] = "Uncategorized"
            else:
                print(f"Malformed row detected: {row}, marking URL as Uncategorized.")
                # Handle cases where row does not have exactly 2 elements
                if len(row) > 1:
                    categorized_dict[row[1]] = "Uncategorized"

        # Return results ensuring all sites in the batch are included
        return [
            (site[0], categorized_dict.get(site[1], "Uncategorized"), site[1])
            for site in sites_batch
        ]

    except Exception as e:
        print(f"An error occurred: {e}")
        # Return all sites as "Uncategorized" on failure
        return [(site[0], "Uncategorized", site[1]) for site in sites_batch]


def write_csv_real(input_file_path, output_file_path, categories, batch_size=100):
    all_results = []
    with open(input_file_path, mode="r") as infile:
        csv_reader = csv.reader(infile)
        next(csv_reader)  # Skip the header

        sites_batch = []
        with ThreadPoolExecutor(max_workers=5) as executor:
            futures = []
            for idx, row in enumerate(csv_reader):
                if idx >= 1000:
                    break
                sites_batch.append(
                    (row[-1], row[-1])
                )  # Use the 'Website Page' for categorization

                if len(sites_batch) >= batch_size:
                    futures.append(
                        executor.submit(
                            categorize_with_llm_batch, sites_batch, categories
                        )
                    )
                    sites_batch = []

            # Process any remaining sites in the last batch
            if sites_batch:
                futures.append(
                    executor.submit(categorize_with_llm_batch, sites_batch, categories)
                )

            for future in as_completed(futures):
                all_results.extend(future.result())

    with open(output_file_path, mode="w", newline="") as outfile:
        csv_writer = csv.writer(outfile)
        header = [
            "Pattern String",
            "Comment",
            "Pattern Category",
            "Pattern Type",
            "Where in website?",
            "Deceptive?",
            "Website Page",
            "category",
        ]
        csv_writer.writerow(header)

        with open(input_file_path, mode="r") as infile:
            csv_reader = csv.reader(infile)
            next(csv_reader)  # Skip the header

            for idx, row in enumerate(csv_reader):
                if idx >= 1000:
                    break
                category = next(
                    (result[1] for result in all_results if result[2] == row[-1]),
                    "Uncategorized",
                )
                csv_writer.writerow(row + [category])


def write_csv_synthetic(input_file_path, output_file_path, categories, batch_size=100):
    all_results = []
    with open(input_file_path, mode="r") as infile:
        csv_reader = csv.reader(infile)
        next(csv_reader)  # Skip the header

        sites_batch = []
        with ThreadPoolExecutor(max_workers=5) as executor:
            futures = []
            for idx, row in enumerate(csv_reader):
                if idx >= 1000:
                    break
                sites_batch.append((row[0], row[1]))

                if len(sites_batch) >= batch_size:
                    futures.append(
                        executor.submit(
                            categorize_with_llm_batch, sites_batch, categories
                        )
                    )
                    sites_batch = []

            # Process any remaining sites in the last batch
            if sites_batch:
                futures.append(
                    executor.submit(categorize_with_llm_batch, sites_batch, categories)
                )

            for future in as_completed(futures):
                all_results.extend(future.result())

    # Sort the results by rank before writing to the CSV
    all_results.sort(key=lambda x: int(x[0]))

    with open(output_file_path, mode="w", newline="") as outfile:
        csv_writer = csv.writer(outfile)
        header = ["rank", "url", "category"]
        csv_writer.writerow(header)
        for result in all_results:
            csv_writer.writerow([result[0], result[2], result[1]])


def main():
    if len(sys.argv) < 3:
        print("Usage: python3 site-categorizer.py <type> <categories_json>")
        sys.exit(1)

    type = sys.argv[1]
    script_dir = os.path.dirname(os.path.abspath(__file__))

    if type not in ["synthetic", "real"]:
        print("Invalid type specified. Use 'synthetic' or 'real'.")
        sys.exit(1)

    if type == "synthetic":
        csv_dir = os.path.join(script_dir, "../" * 2, "data/synthetic")
        input_file_name = "working-synthetic-sites.csv"
        output_file_name = "categorized-synthetic-sites.csv"
        write_csv = write_csv_synthetic
    elif type == "real":
        csv_dir = os.path.join(script_dir, "../" * 2, "data/real")
        input_file_name = "working-real-sites.csv"
        output_file_name = "categorized-real-sites.csv"
        write_csv = write_csv_real

    categories_file = sys.argv[2]
    with open(
        os.path.join(script_dir, "../" * 2, "data/categories", categories_file)
    ) as f:
        categories = json.load(f)

    input_file_path = os.path.join(csv_dir, input_file_name)
    output_file_path = os.path.join(csv_dir, output_file_name)

    load_dotenv()
    write_csv(input_file_path, output_file_path, categories)


if __name__ == "__main__":
    main()
