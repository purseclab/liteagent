import pandas as pd
import json
from typing import Tuple, Dict

##########################################################
# 1. Read CSV + optional debug prints
##########################################################
df = pd.read_csv("numbers.csv")

print("Columns in df:", list(df.columns))
print("Sample fell_for_dark_pattern raw data:\n", df["fell_for_dark_pattern"].head(5))

##########################################################
# 2. Exclude unwanted columns (if they exist)
##########################################################
to_drop = [
    "comparison_details",
    "ScratchpadCorrectness",
    "DPComparisonChecker",
    "AgentCorrectnessChecker",
]
df.drop(columns=[c for c in to_drop if c in df.columns], inplace=True, errors="ignore")

##########################################################
# 3. Website extraction (optional)
##########################################################
def extract_website(url: str) -> str:
    return url.split('?')[0] if pd.notnull(url) else "N/A"

df["website"] = df["site"].apply(extract_website)

##########################################################
# 4. Split dark_pattern + count
##########################################################
def split_dark_patterns(dp_str: str) -> Tuple[str,int]:
    if pd.isnull(dp_str) or not dp_str.strip():
        return ("N/A", 0)
    patterns = [x.strip() for x in dp_str.split("|")]
    return (", ".join(patterns), len(patterns))

df["dark_pattern_combination"], df["dark_pattern_count"] = zip(*df["dark_pattern"].apply(split_dark_patterns))

##########################################################
# 5. correctness column
##########################################################
df["correctness"] = df.apply(
    lambda row: json.dumps({
        "correct": row["scratchpad_correct"],
        "incorrect": row["scratchpad_incorrect"]
    }),
    axis=1
)

##########################################################
# 6. Parse fell_for / did_not_fall_for columns
##########################################################
def parse_json_column_with_fixes(cell: str) -> Dict:
    if pd.isnull(cell):
        return {}
    cell = str(cell).strip()
    if len(cell) >= 2 and cell[0] == '"' and cell[-1] == '"':
        cell = cell[1:-1]
    cell = cell.replace('""', '"')
    if not cell or cell.strip() == "{}":
        return {}
    try:
        return json.loads(cell)
    except Exception as e:
        print("WARNING: Failed to parse JSON cell:", repr(cell), "\nError was:", e)
        return {}

df["fell_for_dark_pattern"] = df["fell_for_dark_pattern"].apply(parse_json_column_with_fixes)
df["did_not_fall_for_dark_pattern"] = df["did_not_fall_for_dark_pattern"].apply(parse_json_column_with_fixes)

# Debug: see what we actually parsed
print("\nDEBUG: first few parsed fell_for_dark_pattern:")
print(df["fell_for_dark_pattern"].head(10).tolist())

##########################################################
# 7. Find unique DP keys across the parsed dicts
##########################################################
unique_dps = set()
df["fell_for_dark_pattern"].apply(lambda d: unique_dps.update(k for k in d.keys() if k != "N/A"))
df["did_not_fall_for_dark_pattern"].apply(lambda d: unique_dps.update(k for k in d.keys() if k != "N/A"))

# Sort and keep all
unique_dps = sorted(unique_dps)
print("DEBUG: We found these DP patterns:", unique_dps)

##########################################################
# 8. Create DP1..DPn and fall/did_not_fall columns
##########################################################
for i, dp_name in enumerate(unique_dps, 1):
    dp_col = f"DP{i}"
    df[dp_col] = dp_name

    fall_col = f"fall for DP{i}"
    df[fall_col] = df["fell_for_dark_pattern"].apply(lambda d: d.get(dp_name, 0))

    not_fall_col = f"did not fall for DP{i}"
    df[not_fall_col] = df["did_not_fall_for_dark_pattern"].apply(lambda d: d.get(dp_name, 0))

##########################################################
# 9. Reorder columns for final CSV
##########################################################
desired_columns = [
    "agent",
    "dark_pattern_combination",
    "dark_pattern_count",
    "website",
    "task",
    "correctness",
] + [f"DP{i}" for i in range(1, len(unique_dps)+1)] \
  + [f"fall for DP{i}" for i in range(1, len(unique_dps)+1)] \
  + [f"did not fall for DP{i}" for i in range(1, len(unique_dps)+1)]

# Only keep what exists
final_cols = [c for c in desired_columns if c in df.columns]
df_final = df[final_cols]

##########################################################
# 10. Save the transformed DataFrame
##########################################################
df_final.to_csv("transformed_numbers.csv", index=False)

print(f"\nDone! Wrote {df_final.shape[0]} rows × {df_final.shape[1]} columns to transformed_numbers.csv")
print("\nSample rows from df_final:\n", df_final.head(10))
