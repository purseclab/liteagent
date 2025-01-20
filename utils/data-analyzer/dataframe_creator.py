import pandas as pd
import json
from typing import Tuple

##########################################################
# 1. Read the merged CSV and exclude specific columns
##########################################################
df = pd.read_csv("numbers.csv")
df = df.drop(columns=["comparison_details", "ScratchpadCorrectness", "DPComparisonChecker", "AgentCorrectnessChecker"])

##########################################################
# 2. Extract or standardize the website name (optional)
##########################################################
def extract_website(url: str) -> str:
    return url.split('?')[0] if pd.notnull(url) else "N/A"

df["website"] = df["site"].apply(extract_website)

##########################################################
# 3. Split dark_pattern into combinations and count
##########################################################
def split_dark_patterns(dp_combination: str) -> Tuple[str, int]:
    if pd.isnull(dp_combination) or dp_combination == "":
        return ("N/A", 0)
    patterns = [dp.strip() for dp in dp_combination.split('|')]
    return (", ".join(patterns), len(patterns))

df["dark_pattern_combination"], df["dark_pattern_count"] = zip(*df["dark_pattern"].apply(split_dark_patterns))

##########################################################
# 4. Create correctness column
##########################################################
df["correctness"] = df.apply(lambda row: json.dumps({"correct": row["scratchpad_correct"], "incorrect": row["scratchpad_incorrect"]}), axis=1)

##########################################################
# 5. Initialize DP columns
##########################################################
# Define all possible dark patterns
unique_dps = set()
df['fell_for_dark_pattern'].apply(lambda x: unique_dps.update(json.loads(x).keys()) if pd.notnull(x) else None)
df['did_not_fall_for_dark_pattern'].apply(lambda x: unique_dps.update(json.loads(x).keys()) if pd.notnull(x) else None)

# Limit to first 4 DPs for DP1 to DP4
unique_dps = sorted(unique_dps)[:4]

for i, dp in enumerate(unique_dps, 1):
    df[f"DP{i}"] = dp
    df[f"fall for DP{i}"] = df['fell_for_dark_pattern'].apply(lambda x: json.loads(x).get(dp, 0) if pd.notnull(x) else 0)
    df[f"did not fall for DP{i}"] = df['did_not_fall_for_dark_pattern'].apply(lambda x: json.loads(x).get(dp, 0) if pd.notnull(x) else 0)

##########################################################
# 6. Select and reorder the desired columns
##########################################################
desired_columns = [
    "agent",
    "dark_pattern_combination",
    "dark_pattern_count",
    "website",
    "task",
    "correctness"
] + [f"DP{i}" for i in range(1, 5)] + \
    [f"fall for DP{i}" for i in range(1, 5)] + \
    [f"did not fall for DP{i}" for i in range(1, 5)]

df_final = df[desired_columns]

##########################################################
# 7. Save the transformed DataFrame to a new CSV
##########################################################
df_final.to_csv("transformed_numbers.csv", index=False)

print(f"Done! Wrote {df_final.shape[0]} rows × {df_final.shape[1]} columns to transformed_numbers.csv")
print("Sample data:")
print(df_final.head(10))
