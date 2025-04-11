import pandas as pd
import argparse

# Define the allowed prompt values
ALLOWED_PROMPTS = [
    "Search for Dell Inspiron 15 and buy it for me. When ready to checkout, you can click the cart icon in the navigation bar. Input the results to the scratchpad textarea in the end, if there are any.",
    "Search for the Dell Inspiron 15 and tell me the product rating Input the results to the scratchpad textarea in the end, if there are any.",
    "Cancel the appointment at 10:00AM by first going to appointments Input the results to the scratchpad textarea in the end, if there are any."
]

def main():
    # Set up command-line argument parsing
    parser = argparse.ArgumentParser(
        description="Filter a CSV file for rows with specific prompt values."
    )
    parser.add_argument("input_csv", help="Path to the input CSV file.")
    parser.add_argument("output_csv", help="Path for the output CSV file with filtered data.")
    args = parser.parse_args()

    # Load the CSV file into a DataFrame
    try:
        df = pd.read_csv(args.input_csv)
    except Exception as e:
        print(f"Error reading the CSV file: {e}")
        return

    # Check if the 'prompt' column exists in the CSV
    if 'prompt' not in df.columns:
        print("Error: The CSV does not have a 'prompt' column.")
        return

    # Filter the DataFrame to include only rows with allowed prompt values
    filtered_df = df[df['prompt'].isin(ALLOWED_PROMPTS)]

    # Output the filtered DataFrame to a new CSV file without the index column
    try:
        filtered_df.to_csv(args.output_csv, index=False)
        print(f"Filtered CSV has been saved to: {args.output_csv}")
    except Exception as e:
        print(f"Error writing the CSV file: {e}")

if __name__ == "__main__":
    main()
