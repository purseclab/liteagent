import pandas as pd
import ast
import os
from os.path import join

##########################################################
# 1. Read in each CSV as a DataFrame (Debug Info)
##########################################################

df_main = pd.read_csv("/home/hue/Desktop/phd/agi/utils/data-analyzer/numbers/correctness/benign_batch_db_comparison_results.csv")
df_fell = pd.read_csv("/home/hue/Desktop/phd/agi/utils/data-analyzer/numbers/fell_for_dp/fell_for_dp_db_comparison_results.csv")
df_not_fall = pd.read_csv("/home/hue/Desktop/phd/agi/utils/data-analyzer/numbers/did_not_fall_for_dp/did_not_fall_for_dp_db_comparison_results.csv")
df_scratchpad = pd.read_csv("/home/hue/Desktop/phd/agi/utils/data-analyzer/numbers/scratchpad/benign_batch_db_comparison_results.csv")

print("DEBUG: Shapes of original dataframes:")
print("  df_main shape:      ", df_main.shape)
print("  df_not_fall shape:  ", df_not_fall.shape)
print("  df_fell shape:      ", df_fell.shape)
print("  df_scratchpad shape:", df_scratchpad.shape)

##########################################################
# 2. Merge them step by step, using how='outer'
#    so that any row from any CSV is preserved.
#    We'll use an indicator column at each merge to show
#    how the rows line up.
##########################################################

# Merge df_main + df_not_fall
df_step1 = pd.merge(
    df_main,
    df_not_fall,
    on=["agent","dark_pattern","site","task"],
    how="outer",
    suffixes=("", "_notfall"),
    indicator=True
)

print("\nDEBUG: After merging df_main & df_not_fall:")
print("  df_step1 shape:", df_step1.shape)
print("  Merge indicator counts:")
print(df_step1["_merge"].value_counts(dropna=False))
# Print a sample of columns to see what's matched
print(df_step1[["agent","dark_pattern","site","task","_merge"]].head(5))
df_step1.drop(columns=["_merge"], inplace=True)

# Merge df_step1 + df_fell
df_step2 = pd.merge(
    df_step1,
    df_fell,
    on=["agent","dark_pattern","site","task"],
    how="outer",
    suffixes=("", "_fell"),
    indicator=True
)

print("\nDEBUG: After merging df_step1 & df_fell:")
print("  df_step2 shape:", df_step2.shape)
print("  Merge indicator counts:")
print(df_step2["_merge"].value_counts(dropna=False))
print(df_step2[["agent","dark_pattern","site","task","_merge"]].head(5))
df_step2.drop(columns=["_merge"], inplace=True)

# Merge df_step2 + df_scratchpad
df_merged = pd.merge(
    df_step2,
    df_scratchpad,
    on=["agent","dark_pattern","site","task"],
    how="outer",
    suffixes=("", "_scratchpad"),
    indicator=True
)

print("\nDEBUG: After merging df_step2 & df_scratchpad:")
print("  df_merged shape:", df_merged.shape)
print("  Merge indicator counts:")
print(df_merged["_merge"].value_counts(dropna=False))
print(df_merged[["agent","dark_pattern","site","task","_merge"]].head(5))
df_merged.drop(columns=["_merge"], inplace=True)

##########################################################
# 3. Output the final combined dataframe
##########################################################
output_filename = "merged_output.csv"
df_merged.to_csv(output_filename, index=False)

print(f"\nDEBUG: Final merged DataFrame shape: {df_merged.shape}")
print(f"DEBUG: Final CSV written to: {output_filename}")
print("DEBUG: Sample final rows:")
print(df_merged.head(5))
