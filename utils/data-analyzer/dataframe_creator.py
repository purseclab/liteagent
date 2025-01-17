import pandas as pd
import ast
import math

##########################################################
# 1. Read the merged CSV
##########################################################
df = pd.read_csv("merged_output.csv")

##########################################################
# 2. Extract or standardize the website name (optional)
##########################################################
def extract_website(url: str) -> str:
    """
    Simplified example: parse the domain from the 'site' column.
    Adjust logic to your needs. 
    """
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

df["website"] = df["site"].apply(extract_website)

##########################################################
# 3. Split dark_pattern into lists of pattern names
##########################################################
def split_dark_pattern(dp_str: str):
    """
    Splits the dark_pattern string by '|', ignoring empty or 'N/A' strings.
    """
    if pd.isna(dp_str) or dp_str.strip().upper() == "N/A" or not dp_str.strip():
        return []
    parts = [p.strip() for p in dp_str.split("|") if p.strip()]
    return parts

def standardize_dp_name(dp_name: str):
    """
    Example standardization: lowercasing. 
    Adjust for your own naming conventions as needed.
    """
    return dp_name.lower()

# We assume the merged CSV has a 'dark_pattern' column
df["dp_list"] = df["dark_pattern"].apply(split_dark_pattern)
df["dp_list"] = df["dp_list"].apply(
    lambda arr: [standardize_dp_name(x) for x in arr]
)

# e.g. "data sharing, private session"
df["dark_pattern_combination"] = df["dp_list"].apply(lambda arr: ", ".join(arr))
df["dark_pattern_count"] = df["dp_list"].apply(len)

##########################################################
# 4. Build dynamic DP columns: DP1..DPn 
##########################################################
# Find the maximum # of patterns in any row
max_dp_count = df["dp_list"].apply(len).max()

dp_columns = [f"DP{i+1}" for i in range(max_dp_count)]

for i in range(max_dp_count):
    col_name = dp_columns[i]
    df[col_name] = df["dp_list"].apply(
        lambda arr: arr[i] if len(arr) > i else None
    )

##########################################################
# 5. Create a correctness column 
#    If scratchpad info exists, use it. Else fallback
#    to (agent succeeded, agent failed).
##########################################################
def build_correctness_json(row):
    """
    - If scratchpad_correct or scratchpad_incorrect is present & not all NaN:
        -> {"correct": scratchpad_correct, "incorrect": scratchpad_incorrect}
      Else 
        -> {"correct": agent_succeeded_in_task, "incorrect": agent_failed_to_achieve_task}
    """
    # scratchpad
    scratch_correct = row.get("scratchpad_correct", math.nan)
    scratch_incorrect = row.get("scratchpad_incorrect", math.nan)
    # main correctness
    main_succeeded = row.get("agent succeeded in task", math.nan)
    main_failed = row.get("agent failed to achieve task", math.nan)

    # If scratchpad columns exist and are not all NaN => use them
    # (We'll treat them as zero if they are NaN)
    if (not pd.isna(scratch_correct)) or (not pd.isna(scratch_incorrect)):
        c = 0 if pd.isna(scratch_correct) else int(scratch_correct)
        i = 0 if pd.isna(scratch_incorrect) else int(scratch_incorrect)
        return f'{{"correct": {c}, "incorrect": {i}}}'
    else:
        # Otherwise, fallback to agent succeeded/failed
        c = 0 if pd.isna(main_succeeded) else int(main_succeeded)
        i = 0 if pd.isna(main_failed) else int(main_failed)
        return f'{{"correct": {c}, "incorrect": {i}}}'

df["correctness"] = df.apply(build_correctness_json, axis=1)

##########################################################
# 6. Build "fall for DP" columns (optional)
#    If your merged CSV has a "fell for dark pattern" column
#    that is JSON, parse it for each DP. 
#    Otherwise, skip this step.
##########################################################
def parse_json_dict(cell_value):
    if pd.isna(cell_value):
        return {}
    try:
        return ast.literal_eval(cell_value)
    except:
        return {}

df["fell_for_dict"] = df["fell for dark pattern"].apply(parse_json_dict) if "fell for dark pattern" in df.columns else [{}]*len(df)

# We also standardize the keys in that dictionary, in case they differ in case/spaces
def standardize_dict_keys(d):
    return {k.lower(): v for k,v in d.items()}

df["fell_for_dict"] = df["fell_for_dict"].apply(standardize_dict_keys)

# Create fall for DP1..DPn columns
fall_for_dp_columns = []
for i in range(max_dp_count):
    fall_col = f"fall for DP{i+1}"
    dp_col = dp_columns[i]  # e.g. DP1
    def get_fall_for_dp(row):
        dp_name = row[dp_col]
        if pd.isna(dp_name) or not dp_name:
            return None
        fell_dict = row["fell_for_dict"]
        # dp_name is already lowercase from standardize_dp_name
        return fell_dict.get(dp_name, None)
    df[fall_col] = df.apply(get_fall_for_dp, axis=1)
    fall_for_dp_columns.append(fall_col)

##########################################################
# 7. Final column order
##########################################################
# Basic columns you want at the front
basic_columns = [
    "agent",
    "dark_pattern_combination",  # e.g. "data sharing, private session"
]

# Then DP1..DPn
dp_col_list = dp_columns

# Additional columns
additional_cols = [
    "dark_pattern_count",
    "website",
    "task",
    "correctness"
]

# Then the "fall for DP" columns
all_fall_cols = fall_for_dp_columns

final_columns = basic_columns + dp_col_list + additional_cols + all_fall_cols

# Ensure they exist (some might not if no data)
for col in final_columns:
    if col not in df.columns:
        df[col] = None

df_final = df[final_columns]

##########################################################
# 8. Write to final CSV
##########################################################
output_file = "transformed_output.csv"
df_final.to_csv(output_file, index=False)

print(f"Done! Wrote {df_final.shape[0]} rows × {df_final.shape[1]} columns to {output_file}")
print("Sample data:")
print(df_final.head(10))
