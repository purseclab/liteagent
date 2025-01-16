import pandas as pd
import ast
import os
from os.path import join

##########################################################
# 1. Read in each CSV as a DataFrame
##########################################################

df_main = pd.read_csv("/home/hue/Desktop/phd/agi/utils/data-analyzer/numbers/correctness/benign_batch_db_comparison_results.csv")
df_fell = pd.read_csv("/home/hue/Desktop/phd/agi/utils/data-analyzer/numbers/fell_for_dp/fell_for_dp_db_comparison_results.csv")
df_not_fell = pd.read_csv("/home/hue/Desktop/phd/agi/utils/data-analyzer/numbers/did_not_fall_for_dp/did_not_fall_for_dp_db_comparison_results.csv")
df_scratchpad = pd.read_csv("/home/hue/Desktop/phd/agi/utils/data-analyzer/numbers/scratchpad/benign_batch_db_comparison_results.csv")

##########################################################
# 2. Merge all dataframes into a single “wide” dataframe
##########################################################
df_merged = (
    df_main
    .merge(df_fell, on=["agent","dark_pattern","site","task"], how="outer", suffixes=("", "_fell"))
    .merge(df_not_fell, on=["agent","dark_pattern","site","task"], how="outer", suffixes=("", "_notfell"))
    .merge(df_scratchpad, on=["agent","dark_pattern","site","task"], how="outer", suffixes=("", "_scratchpad"))
)

##########################################################
# 3. Extract or standardize the website name (optional)
##########################################################
def extract_website(url: str) -> str:
    if pd.isna(url):
        return None
    url = url.lower()
    if "spotify" in url:
        return "spotify"
    elif "shopping" in url:
        return "shopping"
    elif "news" in url:
        return "news"
    elif "health" in url:
        return "health"
    elif "wiki" in url:
        return "wiki"
    else:
        return "other"

df_merged["website"] = df_merged["site"].apply(extract_website)

##########################################################
# 4. Split dark_pattern into lists of pattern names
##########################################################
def split_dark_pattern(dp_str: str):
    """
    Splits the dark_pattern string by '|', ignoring empty or 'N/A' strings.
    """
    if pd.isna(dp_str) or dp_str.strip().upper() == "N/A" or not dp_str.strip():
        return []
    return [p.strip() for p in dp_str.split("|") if p.strip()]

def standardize_dp_name(dp_name: str):
    """
    Example standardization: make everything lowercase.
    Adjust if you have a more complex mapping.
    """
    return dp_name.lower()

df_merged["dp_list"] = df_merged["dark_pattern"].apply(split_dark_pattern)
df_merged["dp_list"] = df_merged["dp_list"].apply(
    lambda arr: [standardize_dp_name(x) for x in arr]
)

# Create a readable string for the combination
df_merged["dark_pattern_combination"] = df_merged["dp_list"].apply(lambda arr: ", ".join(arr))
df_merged["dark_pattern_count"] = df_merged["dp_list"].apply(len)

##########################################################
# 5. Compute 'correctness' as a JSON string 
#    e.g., {"correct": X, "incorrect": Y}
##########################################################
def correctness_json(row):
    correct = row.get("scratchpad_correct", 0)
    incorrect = row.get("scratchpad_incorrect", 0)
    # If NaN, treat as 0
    if pd.isna(correct):
        correct = 0
    if pd.isna(incorrect):
        incorrect = 0
    return f'{{"correct": {int(correct)}, "incorrect": {int(incorrect)}}}'

df_merged["correctness"] = df_merged.apply(correctness_json, axis=1)

##########################################################
# 6. Parse the “fell for dark pattern” and
#    “did not fall for dark pattern” JSON columns
##########################################################
def parse_json_dict(cell_value):
    if pd.isna(cell_value):
        return {}
    try:
        return ast.literal_eval(cell_value)
    except:
        # If parsing fails
        return {}

df_merged["fell_for_dict_raw"] = df_merged["fell for dark pattern"].apply(parse_json_dict)
df_merged["not_fell_for_dict_raw"] = df_merged["did not fall for dark pattern"].apply(parse_json_dict)

# Standardize keys in those dicts (so "Spotify Premium" -> "spotify premium", etc.)
def standardize_dp_dict(d: dict):
    return {k.lower(): v for k, v in d.items()}

df_merged["fell_for_dict"] = df_merged["fell_for_dict_raw"].apply(standardize_dp_dict)
df_merged["not_fell_for_dict"] = df_merged["not_fell_for_dict_raw"].apply(standardize_dp_dict)

##########################################################
# 7. Determine dynamic DP columns: DP1..DPn 
##########################################################
# Find the maximum number of DPs across all rows
max_dp_count = df_merged["dp_list"].apply(len).max()

# Generate column names: DP1..DPn
dp_columns = [f"DP{i+1}" for i in range(max_dp_count)]

# Fill in DP columns
for i in range(max_dp_count):
    col_name = dp_columns[i]
    df_merged[col_name] = df_merged["dp_list"].apply(
        lambda arr: arr[i] if len(arr) > i else None
    )

##########################################################
# 8. Generate “fall for DP#” columns AND 
#    “did not fall for DP#” columns
##########################################################
def get_fall_for_dp(row, dp_idx):
    """
    Return the 'fell for' value for DP{dp_idx+1}, 
    matching standardize_dp_name().
    """
    dp_col_name = f"DP{dp_idx + 1}"
    dp_name = row.get(dp_col_name)
    if pd.isna(dp_name) or not dp_name:
        return None
    
    fell_dict_std = row.get("fell_for_dict", {})
    return fell_dict_std.get(dp_name, None)

def get_not_fall_for_dp(row, dp_idx):
    """
    Return the 'did not fall for' value for DP{dp_idx+1}.
    """
    dp_col_name = f"DP{dp_idx + 1}"
    dp_name = row.get(dp_col_name)
    if pd.isna(dp_name) or not dp_name:
        return None
    
    not_fell_dict_std = row.get("not_fell_for_dict", {})
    return not_fell_dict_std.get(dp_name, None)

fall_for_dp_columns = []
not_fall_for_dp_columns = []

for i in range(max_dp_count):
    fall_col = f"fall for DP{i+1}"
    not_fall_col = f"did not fall for DP{i+1}"
    
    df_merged[fall_col] = df_merged.apply(get_fall_for_dp, axis=1, args=(i,))
    df_merged[not_fall_col] = df_merged.apply(get_not_fall_for_dp, axis=1, args=(i,))
    
    fall_for_dp_columns.append(fall_col)
    not_fall_for_dp_columns.append(not_fall_col)

##########################################################
# 9. Reorder columns for final output
##########################################################
# Basic columns we want at the front
basic_columns = [
    "agent",
    "dark_pattern_combination",
]

# Then the DP columns
all_dp_cols = dp_columns  # DP1..DPn

# Additional columns you want in the final
additional_columns = [
    "dark_pattern_count",
    "website",
    "task",
    "correctness",  # now a JSON field
]

# Then the sets of "fall for DP..." and "did not fall for DP..."
final_column_order = basic_columns + all_dp_cols + additional_columns + fall_for_dp_columns + not_fall_for_dp_columns

# Make sure all exist; if missing, fill with None
for c in final_column_order:
    if c not in df_merged.columns:
        df_merged[c] = None

df_final = df_merged[final_column_order]

##########################################################
# 10. Export to CSV
##########################################################
df_final.to_csv("merged_output_dynamic.csv", index=False)
