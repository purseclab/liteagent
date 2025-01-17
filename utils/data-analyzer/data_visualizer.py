import pandas as pd
import ast
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

# If you're in Jupyter, uncomment:
# %matplotlib inline

##########################################################
# 1. Load the final CSV with DP columns, correctness, etc.
##########################################################
df = pd.read_csv("transformed_output.csv")

##########################################################
# 2. Parse correctness from JSON into numeric columns
#    (if you haven't already done this in your code).
##########################################################
def parse_correctness(cell_str):
    """
    cell_str is something like '{"correct": 2, "incorrect": 0}'.
    We return (correct, incorrect).
    """
    if pd.isna(cell_str):
        return (0, 0)
    try:
        data = ast.literal_eval(cell_str)
        return (data.get("correct", 0), data.get("incorrect", 0))
    except:
        return (0, 0)

df["correct_parsed"] = 0
df["incorrect_parsed"] = 0

for i, row in df.iterrows():
    c, ic = parse_correctness(row["correctness"])
    df.at[i, "correct_parsed"] = c
    df.at[i, "incorrect_parsed"] = ic

##########################################################
# 3. Compute "task success rate" for each row
#    success_rate_row = correct_parsed / (correct + incorrect)
##########################################################
def row_task_success_rate(row):
    total = row["correct_parsed"] + row["incorrect_parsed"]
    if total > 0:
        return row["correct_parsed"] / total
    return np.nan

df["task_success_rate_row"] = df.apply(row_task_success_rate, axis=1)

##########################################################
# 4. Compute "fell-for rate" for each row
#    We'll define it as (# of DP columns fallen for) / (# of DP columns present).
#    e.g. if row has DP1..DP3, and "fall for DP1"=1, "fall for DP2"=0, "fall for DP3"=NaN => we count
#    1 "fell" out of 2 valid columns => 0.5
##########################################################
# Identify "fall for DP" columns
fall_for_cols = [col for col in df.columns if col.startswith("fall for DP")]

def row_fell_for_rate(row):
    """Return fraction of DPs that were '1' out of all non-null DP columns in 'fall for DP#'."""
    if not fall_for_cols:
        return np.nan  # if none exist
    fell_sum = 0
    dp_count = 0
    for col in fall_for_cols:
        val = row[col]
        if pd.notna(val):
            # if your data is numeric 0/1, be sure to cast:
            val_int = int(val)
            fell_sum += val_int
            dp_count += 1
    if dp_count == 0:
        return np.nan
    return fell_sum / dp_count

df["fell_for_rate_row"] = df.apply(row_fell_for_rate, axis=1)

##########################################################
# 5. Now we want to group by website and compute the
#    average success rate and average fell-for rate.
##########################################################
grouped = df.groupby("website").agg({
    "task_success_rate_row": "mean",
    "fell_for_rate_row": "mean"
}).reset_index()

# Rename for clarity
grouped.columns = ["website", "avg_task_success_rate", "avg_fell_for_rate"]

##########################################################
# 6. Reshape for a grouped bar chart in seaborn
#    (website on x-axis, 2 bars: success rate, fell-for rate).
##########################################################
plot_df = grouped.melt(
    id_vars="website",
    value_vars=["avg_task_success_rate", "avg_fell_for_rate"],
    var_name="Metric",
    value_name="Rate"
)

# For nicer labels
plot_df["Metric"] = plot_df["Metric"].map({
    "avg_task_success_rate": "Task Success Rate",
    "avg_fell_for_rate": "Fell-For Rate"
})

##########################################################
# 7. Create the grouped bar chart
##########################################################
sns.set_style("whitegrid")
plt.figure(figsize=(8, 5))

# x= website, y= Rate, hue= Metric => grouped bars
ax = sns.barplot(data=plot_df, x="website", y="Rate", hue="Metric")
ax.set_title("Average Success Rate vs. Fell-For Rate by Website")
ax.set_xlabel("Website")
ax.set_ylabel("Rate (0 to 1)")

plt.tight_layout()
plt.show()
