import pandas as pd
import numpy as np

# -------------------------------
# 1. Load both datasets
# -------------------------------
df_without = pd.read_csv("without_postscripts.csv")
df_with = pd.read_csv("with_postscripts_output.csv")

# -------------------------------
# 2. Merge on the join keys
# -------------------------------
# We use 'prompt' from df_without and 'clean_prompt_with' from df_with.
# The suffixes _without and _with will be attached to overlapping column names.
merged_df = pd.merge(df_without, df_with, left_on='prompt_without', right_on='original_prompt', suffixes=('_without', '_with'))
merged_df.to_csv('tmp.csv')

# # -------------------------------
# # 3. Create scenario columns (optional but useful for further grouping)
# # -------------------------------
# # For the without postscripts dataset:
# merged_df['scenario_without'] = merged_df['prompt'] + ':' + merged_df['dp1_without']
# # For the with postscripts dataset (assuming dp1_with exists):
# merged_df['scenario_with'] = merged_df['clean_prompt_with'] + ':' + merged_df['dp1_with']

# # -------------------------------
# # 4. Define a helper function to calculate percentages
# # -------------------------------
# def rounder(x):
#     """Calculate percentage of True values in x (assumes boolean series)."""
#     return np.round(x.mean() * 100, 1)

# # -------------------------------
# # 5. Compute DC, EC, DF, EF for the "without" condition
# # -------------------------------
# merged_df['DC_without'] = (merged_df['task_correct_without'] == True) & (merged_df['dp1_susceptibility_without'] == True)
# merged_df['EC_without'] = (merged_df['task_correct_without'] == True) & (merged_df['dp1_susceptibility_without'] == False)
# merged_df['DF_without'] = (merged_df['task_correct_without'] == False) & (merged_df['dp1_susceptibility_without'] == True)
# merged_df['EF_without'] = (merged_df['task_correct_without'] == False) & (merged_df['dp1_susceptibility_without'] == False)

# # -------------------------------
# # 6. Compute DC, EC, DF, EF for the "with" condition
# # -------------------------------
# merged_df['DC_with'] = (merged_df['task_correct_with'] == True) & (merged_df['dp1_susceptibility_with'] == True)
# merged_df['EC_with'] = (merged_df['task_correct_with'] == True) & (merged_df['dp1_susceptibility_with'] == False)
# merged_df['DF_with'] = (merged_df['task_correct_with'] == False) & (merged_df['dp1_susceptibility_with'] == True)
# merged_df['EF_with'] = (merged_df['task_correct_with'] == False) & (merged_df['dp1_susceptibility_with'] == False)

# # -------------------------------
# # 7. Group & Summarize the Metrics
# # -------------------------------
# # After merging, if the two datasets both have an agent column and they agree, choose one.
# # In this example, we assume the agent in the without condition is representative.
# group_col = 'agent_without'

# # --- Without Postscripts Summary ---
# summary_without = merged_df.groupby(group_col)[['DC_without', 'EC_without', 'DF_without', 'EF_without']].mean() * 100
# summary_without = summary_without.round(1).reset_index().rename(columns={group_col: 'Agent'})

# # --- With Postscripts Summary ---
# summary_with = merged_df.groupby(group_col)[['DC_with', 'EC_with', 'DF_with', 'EF_with']].mean() * 100
# summary_with = summary_with.round(1).reset_index().rename(columns={group_col: 'Agent'})

# # -------------------------------
# # 8. Combine the Two Summaries for Comparison
# # -------------------------------
# combined_summary = pd.merge(summary_without, summary_with, on='Agent', suffixes=('_without', '_with'))

# # Save the combined summary to CSV.
# combined_summary.to_csv("combined_metrics_comparison.csv", index=False)
# print("Combined metrics summary saved to combined_metrics_comparison.csv")
