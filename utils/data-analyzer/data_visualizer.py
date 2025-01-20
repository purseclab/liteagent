import pandas as pd
import ast
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
import os

sns.set_style("whitegrid")

os.makedirs("visualization", exist_ok=True)

################################################################
# 1. Read the CSV
################################################################
df = pd.read_csv("transformed_numbers.csv")

################################################################
# 2. Parse correctness from JSON into numeric columns
################################################################
def parse_correctness(cell_str):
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

################################################################
# 3. Compute row-level success rate
################################################################
def row_task_success_rate(row):
    total = row["correct_parsed"] + row["incorrect_parsed"]
    return row["correct_parsed"] / total if total > 0 else np.nan

df["task_success_rate_row"] = df.apply(row_task_success_rate, axis=1)

################################################################
# 4. Compute row-level fell-for rate
#    (# of DP columns with value=1) / (count of non-null DP columns).
################################################################
fall_for_cols = [col for col in df.columns if col.startswith("fall for DP")]

def row_fell_for_rate(row):
    if not fall_for_cols:
        return np.nan
    fell_sum = 0
    dp_count = 0
    for col in fall_for_cols:
        val = row[col]
        if pd.notna(val):
            val_int = int(val)
            fell_sum += val_int
            dp_count += 1
    return fell_sum / dp_count if dp_count > 0 else np.nan

df["fell_for_rate_row"] = df.apply(row_fell_for_rate, axis=1)

################################################################
# 5. Group by website for avg success/fell-for
################################################################
grouped = df.groupby("website").agg({
    "task_success_rate_row": "mean",
    "fell_for_rate_row": "mean"
}).reset_index()

grouped.columns = ["website", "avg_task_success_rate", "avg_fell_for_rate"]

################################################################
# 6. Reshape for a grouped bar chart
################################################################
plot_df = grouped.melt(
    id_vars="website",
    value_vars=["avg_task_success_rate", "avg_fell_for_rate"],
    var_name="Metric",
    value_name="Rate"
)

plot_df["Metric"] = plot_df["Metric"].map({
    "avg_task_success_rate": "Task Success Rate",
    "avg_fell_for_rate": "Fell-For Rate"
})

################################################################
# 7. Create & save the grouped bar chart
################################################################
plt.figure(figsize=(8, 5))
ax = sns.barplot(data=plot_df, x="website", y="Rate", hue="Metric")
ax.set_title("Average Success Rate vs. Fell-For Rate by Website")
ax.set_xlabel("Website")
ax.set_ylabel("Rate (0 to 1)")
plt.tight_layout()
plt.savefig("visualization/plot_success_vs_fell_rate.png", dpi=300)
plt.show()

################################################################
# 8. Additional Plots / Histograms
################################################################
plt.figure(figsize=(6,4))

max_correct = df["correct_parsed"].max() if df["correct_parsed"].max() > 0 else 5

sns.histplot(df["correct_parsed"], bins=range(0, max_correct + 2, 1))
plt.title("Distribution of 'correct' counts")
plt.xlabel("Number of correct outcomes")
plt.ylabel("Frequency")
plt.tight_layout()
plt.savefig("visualization/hist_correct_counts.png", dpi=300)
plt.show()

################################################################
# 9. Benign tasks (dark_pattern_count == 0)
################################################################
df_benign = df[df["dark_pattern_count"] == 0].copy()

if len(df_benign) > 0:
    benign_grouped = df_benign.groupby("website").agg({
        "task_success_rate_row": "mean"
    }).reset_index()
    benign_grouped.columns = ["website", "avg_benign_success"]

    plt.figure(figsize=(8,5))
    sns.barplot(data=benign_grouped, x="website", y="avg_benign_success")
    plt.title("Benign Tasks: Average Success Rate by Website")
    plt.xlabel("Website")
    plt.ylabel("Success Rate (0 to 1)")
    plt.tight_layout()
    plt.savefig("visualization/plot_benign_success_rate.png", dpi=300)
    plt.show()
else:
    print("No benign tasks (dark_pattern_count == 0) found in the dataset.")
