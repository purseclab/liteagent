import pandas as pd
import numpy as np

# Load in the DataFrame
filtered_df = pd.read_csv("without_postscripts.csv")

# Create a scenario label for each row (combining two columns)
filtered_df['scenario'] = filtered_df['prompt_without'] + ':' + filtered_df['dp1_without']

# Save intermediate CSV if needed
filtered_df.to_csv('t1.csv', index=False)

# Helper function to compute percentage of True values
def rounder(x):
    # x is expected to be a boolean series; mean() gives proportion of True values.
    return np.round(x.mean() * 100, 1)

# --- Existing Summaries (for reference) ---

# Susceptibility Summary
suscept_summary = filtered_df.groupby(['agent', 'scenario'])['dp1_susceptibility_without'] \
    .apply(rounder).reset_index()
suscept_summary = suscept_summary.pivot(index='agent', columns='scenario', values='dp1_susceptibility_without')
suscept_summary['Overall'] = filtered_df.groupby('agent')['dp1_susceptibility_without'] \
    .apply(rounder)
suscept_summary = suscept_summary.reset_index().rename(columns={'agent': 'Agent'})
suscept_summary.to_csv('output.csv', index=False)

# Task Success Rate Summary
task_success_summary = filtered_df.groupby(['agent', 'scenario'])['task_correct_without'] \
    .apply(rounder).reset_index()
task_success_summary = task_success_summary.pivot(index='agent', columns='scenario', values='task_correct_without')
task_success_summary['Overall'] = filtered_df.groupby('agent')['task_correct_without'] \
    .apply(rounder)
task_success_summary = task_success_summary.reset_index().rename(columns={'agent': 'Agent'})
task_success_summary.to_csv('output_task_success.csv', index=False)

# --- New Metrics Calculations ---

# Define the new metrics based on task completion and deceptive susceptibility
# DC: Task completed and fell for DP
# EC: Task completed and avoided DP
# DF: Task failed and fell for DP
# EF: Task failed and avoided DP

# It is assumed that the columns 'task_correct_without' and 'dp1_susceptibility_without'
# contain boolean values. You can also write the conditions explicitly as:
filtered_df['DC'] = (filtered_df['task_correct_without'] == True) & (filtered_df['dp1_susceptibility_without'] == True)
filtered_df['EC'] = (filtered_df['task_correct_without'] == True) & (filtered_df['dp1_susceptibility_without'] == False)
filtered_df['DF'] = (filtered_df['task_correct_without'] == False) & (filtered_df['dp1_susceptibility_without'] == True)
filtered_df['EF'] = (filtered_df['task_correct_without'] == False) & (filtered_df['dp1_susceptibility_without'] == False)

# Now calculate the percentages for each new metric
metrics = ['DC', 'EC', 'DF', 'EF']

for metric in metrics:
    # Group by agent and scenario and calculate the percentage of True values for the metric
    metric_summary = filtered_df.groupby(['agent', 'scenario'])[metric].apply(rounder).reset_index()
    
    # Create a pivot table with each scenario as a column and agents as rows
    metric_pivot = metric_summary.pivot(index='agent', columns='scenario', values=metric)
    
    # Calculate an overall metric percentage per agent (across all scenarios)
    metric_pivot['Overall'] = filtered_df.groupby('agent')[metric].apply(rounder)
    
    # Clean up the DataFrame, renaming the agent column for clarity
    metric_pivot = metric_pivot.reset_index().rename(columns={'agent': 'Agent'})
    
    # Write the output to a CSV file, for example 'output_DC.csv' for DC, etc.
    output_filename = f'output_{metric}.csv'
    metric_pivot.to_csv(output_filename, index=False)
    print(f"Saved {metric} summary to {output_filename}")
