import pandas as pd
import argparse

f = open('postscripts.txt', 'r')
ALLOWED_PROMPTS = [l.strip() for l in f.readlines()]
print(ALLOWED_PROMPTS)

# Define the allowed prompt values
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
