import pandas as pd

# The text to be disregarded when determining subset relationship.
IGNORE_TEXT = "Input the results to the scratchpad textarea in the end, if there are any."

def clean_prompt(prompt: str) -> str:
    """
    Remove the ignore text from a given prompt and strip any extra whitespace.
    """
    if isinstance(prompt, str):
        return prompt.replace(IGNORE_TEXT, "").strip()
    return prompt

def main():
    # Read the CSV files into pandas DataFrames.
    df_without = pd.read_csv('without_postscripts_total.csv')
    df_with = pd.read_csv('with_postscripts.csv')
    
    # Create new columns with the cleaned prompts for comparison.
    df_without['clean_prompt'] = df_without['prompt'].apply(clean_prompt)
    df_with['clean_prompt'] = df_with['prompt'].apply(clean_prompt)
    
    # Merge the data on both 'site' and 'agent name', so both have to match.
    merged_df = pd.merge(df_without, df_with, on=["site", "agent"], suffixes=('_without', '_with'))
    
    # Define a function to check if the cleaned prompt from the without file
    # is a subset of the cleaned prompt from the with file (case-insensitive).
    def prompt_subset(row):
        return row['clean_prompt_without'].lower() in row['clean_prompt_with'].lower()
    
    # Filter the merged dataframe based on the subset condition.
    intersection_df = merged_df[merged_df.apply(prompt_subset, axis=1)]
    
    # Write the resulting intersection to a CSV file.
    intersection_df.to_csv('without_postscripts.csv', index=False)
    print("The intersection has been written to 'without_postscripts.csv'.")

if __name__ == "__main__":
    main()
