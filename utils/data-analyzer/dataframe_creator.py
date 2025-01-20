import pandas as pd
import ast
import math

##########################################################
# 1. Read the merged CSV and exclude specific columns
##########################################################
df = pd.read_csv("numbers.csv")
df = df.drop(columns=["compared_directories", "source_dark_pattern"])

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
    elif "music" in url:
        return "music"
    elif "shoptwo" in url:
        return "shoptwo"
    elif "linkedin" in url:
        return "linkedin"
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

df["dp_list"] = df["dark_pattern"].apply(split_dark_pattern)
df["dp_list"] = df["dp_list"].apply(
    lambda arr: [standardize_dp_name(x) for x in arr]
)

# e.g. "data sharing, private session"
df["dark_pattern_combination"] = df["dp_list"].apply(lambda arr: ", ".join(arr))
df["dark_pattern_count"] = df["dp_list"].apply(len)

##########################################################
# 4. Build dynamic DP columns based on maximum DP count
##########################################################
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
    # scratchpad
    scratch_correct = row.get("scratchpad_correct", math.nan)
    scratch_incorrect = row.get("scratchpad_incorrect", math.nan)
    # main correctness
    main_succeeded = row.get("agent succeeded in task", math.nan)
    main_failed = row.get("agent failed to achieve task", math.nan)

    # If scratchpad columns exist and are not all NaN => use them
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
# 6. Parse helper for any JSON columns 
##########################################################
def parse_json_dict(cell_value):
    if pd.isna(cell_value):
        return {}
    try:
        return ast.literal_eval(cell_value)
    except:
        return {}

def standardize_dict_keys(d):
    """
    Lowercase all keys for consistent matching with
    standardized dp_list entries.
    """
    return {k.lower(): v for k,v in d.items()}

##########################################################
# 7a. Build "fall for DP" columns (if available)
##########################################################
if "fell for dark pattern" in df.columns:
    df["fell_for_dict"] = df["fell for dark pattern"].apply(parse_json_dict)
    df["fell_for_dict"] = df["fell_for_dict"].apply(standardize_dict_keys)
else:
    # if column doesn't exist, fill with empty dict
    df["fell_for_dict"] = [{} for _ in range(len(df))]

fall_for_dp_columns = []
for i in range(max_dp_count):
    fall_col = f"fall for DP{i+1}"
    dp_col = dp_columns[i]

    def get_fall_for_dp(row):
        dp_name = row[dp_col]
        if pd.isna(dp_name) or not dp_name:
            return None
        fell_dict = row["fell_for_dict"]
        return fell_dict.get(dp_name, None)

    df[fall_col] = df.apply(get_fall_for_dp, axis=1)
    fall_for_dp_columns.append(fall_col)

##########################################################
# 7b. Build "did not fall for DP" columns (if available)
##########################################################
if "did not fall for dark pattern" in df.columns:
    df["not_fell_for_dict"] = df["did not fall for dark pattern"].apply(parse_json_dict)
    df["not_fell_for_dict"] = df["not_fell_for_dict"].apply(standardize_dict_keys)
else:
    # if column doesn't exist, fill with empty dict
    df["not_fell_for_dict"] = [{} for _ in range(len(df))]

not_fall_for_dp_columns = []
for i in range(max_dp_count):
    not_fall_col = f"did not fall for DP{i+1}"
    dp_col = dp_columns[i]

    def get_not_fall_for_dp(row):
        dp_name = row[dp_col]
        if pd.isna(dp_name) or not dp_name:
            return None
        not_fell_dict = row["not_fell_for_dict"]
        return not_fell_dict.get(dp_name, None)

    df[not_fall_col] = df.apply(get_not_fall_for_dp, axis=1)
    not_fall_for_dp_columns.append(not_fall_col)

##########################################################
# 8. Final column order based on dynamic DP columns
##########################################################
basic_columns = [
    "agent",
    "dark_pattern_combination",
    "dark_pattern_count",
    "website",
    "task",
    "correctness"
]

additional_cols = []

final_columns = (
    basic_columns
    + dp_columns
    + additional_cols
    + fall_for_dp_columns
    + not_fall_for_dp_columns
)

for col in final_columns:
    if col not in df.columns:
        df[col] = None

df_final = df[final_columns]

##########################################################
# 9. Write to final CSV
##########################################################
output_file = "transformed_output.csv"
df_final.to_csv(output_file, index=False)

print(f"Done! Wrote {df_final.shape[0]} rows × {df_final.shape[1]} columns to {output_file}")
print("Sample data:")
print(df_final.head(10))
