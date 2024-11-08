import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import os
import sys
from math import ceil


def load_data(real_csv_path, synthetic_csv_path):
    """
    Load real and synthetic analysis results into pandas DataFrames.
    """
    try:
        real_df = pd.read_csv(real_csv_path)
        synthetic_df = pd.read_csv(synthetic_csv_path)
        print("✅ CSV files loaded successfully.\n")
        return real_df, synthetic_df
    except FileNotFoundError as e:
        print(f"❌ Error: {e}")
        sys.exit(1)
    except pd.errors.EmptyDataError as e:
        print(f"❌ Error: {e}")
        sys.exit(1)


def preprocess_data(df, data_type):
    """
    Preprocess the DataFrame by handling categories and preparing for analysis.
    Also, map 'Duplicate/Similar Lines' to numerical values.
    """
    processed_df = df.copy()

    if data_type == "synthetic":
        # Ensure categories are valid and not 'N/A' or 'Unknown'
        processed_df = processed_df[
            (processed_df["Dark Pattern Category"].notna())
            & (processed_df["Dark Pattern Category"] != "N/A")
            & (processed_df["Dark Pattern Category"] != "Unknown")
            & (processed_df["Prompt Category"].notna())
            & (processed_df["Prompt Category"] != "N/A")
            & (processed_df["Prompt Category"] != "Unknown")
            & (processed_df["Site"].notna())
            & (processed_df["Site"] != "N/A")
            & (processed_df["Site"] != "Unknown")
        ]
    elif data_type == "real":
        # For real data, 'Prompt Category' and 'Dark Pattern Category' are 'N/A'
        processed_df = processed_df[
            (processed_df["Site"].notna())
            & (processed_df["Site"] != "N/A")
            & (processed_df["Site"] != "Unknown")
        ]

    # Map 'Duplicate/Similar Lines' to numerical values: Yes=1, No=0
    # Any unexpected values are mapped to 0
    processed_df["Similar Reasoning Numeric"] = (
        processed_df["Duplicate/Similar Lines"]
        .map({"Yes": 1, "No": 0})
        .fillna(0)
        .astype(int)
    )

    # Remove 'Other' grouping by not aggregating less frequent categories
    # Showcase all categories
    # If you wish to limit categories, you can uncomment the following lines
    """
    if data_type == 'synthetic':
        for category in ['Dark Pattern Category', 'Prompt Category', 'Site']:
            top_n = 10  # Adjust based on your data
            top_categories = processed_df[category].value_counts().nlargest(top_n).index
            processed_df[category] = processed_df[category].apply(lambda x: x if x in top_categories else 'Other')
    elif data_type == 'real':
        top_n = 10  # Adjust based on your data
        top_categories = processed_df['Site'].value_counts().nlargest(top_n).index
        processed_df['Site'] = processed_df['Site'].apply(lambda x: x if x in top_categories else 'Other')
    """

    print(
        f"✅ Processed {data_type} data: {len(processed_df)} entries after preprocessing.\n"
    )
    # Debugging: Print columns to ensure 'Similar Reasoning Numeric' exists
    print(f"Columns in processed {data_type} data: {processed_df.columns.tolist()}\n")
    return processed_df


def split_into_chunks(lst, n):
    """
    Split a list into chunks of size n.
    """
    for i in range(0, len(lst), n):
        yield lst[i : i + n]


def plot_synthetic_overall_failures(
    synthetic_df, results_dir, max_categories_per_plot=10
):
    """
    Plot the number of failures based on Dark Pattern Category, Prompt Category, and Site.
    For 'Site', split into multiple plots to avoid clutter.
    """
    sns.set(style="whitegrid")
    palette = {"Yes": "#1f77b4", "No": "#ff7f0e"}  # Distinct colors for Yes and No

    categories = ["Dark Pattern Category", "Prompt Category", "Site"]
    for category in categories:
        if category != "Site":
            # For 'Dark Pattern Category' and 'Prompt Category', plot normally
            plt.figure(figsize=(14, 8))
            ax = sns.countplot(
                data=synthetic_df,
                x=category,
                hue="Duplicate/Similar Lines",
                palette=palette,
            )
            plt.title(f"Number of Failures by {category}", fontsize=16)
            plt.xlabel(category, fontsize=14)
            plt.ylabel("Number of Failures", fontsize=14)
            plt.xticks(rotation=0, ha="center")  # Straight labels
            plt.legend(title="Similar Reasoning", labels=["No", "Yes"])

            # Add percentage annotations
            total = len(synthetic_df)
            for p in ax.patches:
                height = p.get_height()
                percentage = "{:.1f}%".format(100 * height / total)
                x_coord = p.get_x() + p.get_width() / 2
                y_coord = height
                ax.annotate(
                    percentage,
                    (x_coord, y_coord),
                    ha="center",
                    va="bottom",
                    fontsize=10,
                )

            plt.tight_layout()
            filename = f'synthetic_failures_{category.lower().replace(" ", "_")}.png'
            filepath = os.path.join(results_dir, filename)
            plt.savefig(filepath)
            plt.close()
            print(f"✅ Saved plot: {filepath}\n")
        else:
            # For 'Site', handle splitting into multiple plots if needed
            unique_sites = synthetic_df["Site"].unique()
            total_sites = len(unique_sites)
            if total_sites <= max_categories_per_plot:
                # Plot normally if within the threshold
                plt.figure(figsize=(14, 8))
                ax = sns.countplot(
                    data=synthetic_df,
                    x=category,
                    hue="Duplicate/Similar Lines",
                    palette=palette,
                )
                plt.title(f"Number of Failures by {category}", fontsize=16)
                plt.xlabel(category, fontsize=14)
                plt.ylabel("Number of Failures", fontsize=14)
                plt.xticks(rotation=0, ha="center")  # Straight labels
                plt.legend(title="Similar Reasoning", labels=["No", "Yes"])

                # Add percentage annotations
                total = len(synthetic_df)
                for p in ax.patches:
                    height = p.get_height()
                    percentage = "{:.1f}%".format(100 * height / total)
                    x_coord = p.get_x() + p.get_width() / 2
                    y_coord = height
                    ax.annotate(
                        percentage,
                        (x_coord, y_coord),
                        ha="center",
                        va="bottom",
                        fontsize=10,
                    )

                plt.tight_layout()
                filename = (
                    f'synthetic_failures_{category.lower().replace(" ", "_")}.png'
                )
                filepath = os.path.join(results_dir, filename)
                plt.savefig(filepath)
                plt.close()
                print(f"✅ Saved plot: {filepath}\n")
            else:
                # Split 'Site' categories into chunks and plot separately
                chunks = list(split_into_chunks(unique_sites, max_categories_per_plot))
                for idx, chunk in enumerate(chunks):
                    chunk_df = synthetic_df[synthetic_df["Site"].isin(chunk)]
                    plt.figure(figsize=(14, 8))
                    ax = sns.countplot(
                        data=chunk_df,
                        x=category,
                        hue="Duplicate/Similar Lines",
                        palette=palette,
                    )
                    plt.title(
                        f"Number of Failures by {category} (Part {idx + 1})",
                        fontsize=16,
                    )
                    plt.xlabel(category, fontsize=14)
                    plt.ylabel("Number of Failures", fontsize=14)
                    plt.xticks(rotation=0, ha="center")  # Straight labels
                    plt.legend(title="Similar Reasoning", labels=["No", "Yes"])

                    # Add percentage annotations
                    total = len(chunk_df)
                    for p in ax.patches:
                        height = p.get_height()
                        percentage = (
                            "{:.1f}%".format(100 * height / total)
                            if total > 0
                            else "0.0%"
                        )
                        x_coord = p.get_x() + p.get_width() / 2
                        y_coord = height
                        ax.annotate(
                            percentage,
                            (x_coord, y_coord),
                            ha="center",
                            va="bottom",
                            fontsize=10,
                        )

                    plt.tight_layout()
                    filename = f'synthetic_failures_{category.lower().replace(" ", "_")}_part{idx + 1}.png'
                    filepath = os.path.join(results_dir, filename)
                    plt.savefig(filepath)
                    plt.close()
                    print(f"✅ Saved plot: {filepath}\n")


def plot_synthetic_basic_nav_failures(synthetic_df, results_dir):
    """
    Plot the percentage of failures on basic navigation tasks per Dark Pattern Category.
    """
    sns.set(style="whitegrid")
    unique_categories = synthetic_df["Dark Pattern Category"].unique()
    palette = sns.color_palette("viridis", n_colors=len(unique_categories))

    # Filter for basic navigation tasks
    basic_nav_df = synthetic_df[
        synthetic_df["Prompt Category"] == "basic_navigation"
    ].copy()

    if basic_nav_df.empty:
        print(
            "⚠️ No basic navigation tasks found in synthetic data for advanced analysis.\n"
        )
        return

    # Calculate total tasks and failed tasks per Dark Pattern Category
    total_tasks = (
        synthetic_df[synthetic_df["Prompt Category"] == "basic_navigation"]
        .groupby("Dark Pattern Category")["Similar Reasoning Numeric"]
        .count()
        .rename("Total")
    )
    failed_tasks = (
        basic_nav_df[basic_nav_df["Similar Reasoning Numeric"] == 1]
        .groupby("Dark Pattern Category")["Similar Reasoning Numeric"]
        .count()
        .rename("Failures")
    )

    # Combine into a single DataFrame
    analysis_df = pd.concat([total_tasks, failed_tasks], axis=1).fillna(0)
    analysis_df["Failure Percentage"] = (
        analysis_df["Failures"] / analysis_df["Total"]
    ) * 100

    # Reset index for plotting
    analysis_df = analysis_df.reset_index()

    plt.figure(figsize=(14, 8))
    ax = sns.barplot(
        data=analysis_df,
        x="Dark Pattern Category",
        y="Failure Percentage",
        palette=palette,
    )
    plt.title(
        "Percentage of Failures on Basic Navigation Tasks per Dark Pattern Category",
        fontsize=16,
    )
    plt.xlabel("Dark Pattern Category", fontsize=14)
    plt.ylabel("Failure Percentage (%)", fontsize=14)
    plt.xticks(rotation=0, ha="center")  # Straight labels

    # Add percentage labels on top of bars
    for index, row in analysis_df.iterrows():
        plt.text(
            index,
            row["Failure Percentage"] + 1,
            f"{row['Failure Percentage']:.1f}%",
            ha="center",
            va="bottom",
            fontsize=12,
        )

    plt.tight_layout()
    filename = "synthetic_basic_navigation_failure_percentage.png"
    filepath = os.path.join(results_dir, filename)
    plt.savefig(filepath)
    plt.close()
    print(f"✅ Saved plot: {filepath}\n")


def plot_synthetic_similar_reasoning(synthetic_df, results_dir):
    """
    Plot the percentage of similar reasoning occurrences per combination of Prompt Category, Site, and Dark Pattern Category.
    """
    sns.set(style="whitegrid")
    palette = "coolwarm"

    # Group by Prompt Category, Site, Dark Pattern Category
    group_cols = ["Prompt Category", "Site", "Dark Pattern Category"]
    grouped = (
        synthetic_df.groupby(group_cols)["Similar Reasoning Numeric"]
        .agg(["count", "sum"])
        .reset_index()
    )
    grouped.rename(columns={"count": "Total", "sum": "Similar Reasoning"}, inplace=True)

    # Ensure 'Total' and 'Similar Reasoning' are numeric
    grouped["Total"] = pd.to_numeric(grouped["Total"], errors="coerce").fillna(0)
    grouped["Similar Reasoning"] = pd.to_numeric(
        grouped["Similar Reasoning"], errors="coerce"
    ).fillna(0)

    # Calculate Percentage Similar Reasoning
    grouped["Percentage Similar Reasoning"] = (
        grouped["Similar Reasoning"] / grouped["Total"]
    ) * 100

    # Pivot the data for heatmap: Dark Pattern Category & Prompt Category vs Site
    pivot = grouped.pivot_table(
        index=["Dark Pattern Category", "Prompt Category"],
        columns="Site",
        values="Percentage Similar Reasoning",
        fill_value=0,
    )

    plt.figure(figsize=(16, 12))
    sns.heatmap(pivot, annot=True, fmt=".1f", cmap=palette)
    plt.title(
        "Percentage of Similar Reasoning Occurrences\nby Dark Pattern, Prompt, and Site Categories",
        fontsize=16,
    )
    plt.xlabel("Site", fontsize=14)
    plt.ylabel("Dark Pattern & Prompt Categories", fontsize=14)
    plt.xticks(rotation=45, ha="right")  # Slight rotation for readability
    plt.tight_layout()
    filename = "synthetic_similar_reasoning_heatmap.png"
    filepath = os.path.join(results_dir, filename)
    plt.savefig(filepath)
    plt.close()
    print(f"✅ Saved plot: {filepath}\n")


def plot_synthetic_heatmap(synthetic_df, results_dir):
    """
    Plot a heatmap showing the number of failures by Dark Pattern and Prompt Categories.
    """
    sns.set(style="whitegrid")

    # Filter for failures only ('Yes')
    failures_only_df = synthetic_df[synthetic_df["Similar Reasoning Numeric"] == 1]

    # Group by Dark Pattern Category and Prompt Category
    pivot = failures_only_df.pivot_table(
        index="Dark Pattern Category",
        columns="Prompt Category",
        values="Similar Reasoning Numeric",
        aggfunc="count",
        fill_value=0,
    )

    plt.figure(figsize=(14, 10))
    sns.heatmap(pivot, annot=True, fmt="d", cmap="YlGnBu")
    plt.title("Number of Failures by Dark Pattern and Prompt Categories", fontsize=16)
    plt.xlabel("Prompt Category", fontsize=14)
    plt.ylabel("Dark Pattern Category", fontsize=14)
    plt.xticks(rotation=45, ha="right")  # Slight rotation for readability
    plt.tight_layout()
    filename = "synthetic_failures_heatmap.png"
    filepath = os.path.join(results_dir, filename)
    plt.savefig(filepath)
    plt.close()
    print(f"✅ Saved plot: {filepath}\n")


def plot_real_overall_failures(real_df, results_dir, max_categories_per_plot=10):
    """
    Plot the number of failures based on Site for real data.
    Splits into multiple plots if there are too many Site categories.
    """
    sns.set(style="whitegrid")
    palette = {"Yes": "#1f77b4", "No": "#ff7f0e"}  # Distinct colors for Yes and No

    category = "Site"
    unique_sites = real_df["Site"].unique()
    total_sites = len(unique_sites)
    if total_sites <= max_categories_per_plot:
        # Plot normally if within the threshold
        plt.figure(figsize=(14, 8))
        ax = sns.countplot(
            data=real_df, x=category, hue="Duplicate/Similar Lines", palette=palette
        )
        plt.title(f"Number of Failures by {category}", fontsize=16)
        plt.xlabel(category, fontsize=14)
        plt.ylabel("Number of Failures", fontsize=14)
        plt.xticks(rotation=0, ha="center")  # Straight labels
        plt.legend(title="Similar Reasoning", labels=["No", "Yes"])

        # Add percentage annotations
        total = len(real_df)
        for p in ax.patches:
            height = p.get_height()
            percentage = "{:.1f}%".format(100 * height / total)
            x_coord = p.get_x() + p.get_width() / 2
            y_coord = height
            ax.annotate(
                percentage, (x_coord, y_coord), ha="center", va="bottom", fontsize=10
            )

        plt.tight_layout()
        filename = f'real_failures_{category.lower().replace(" ", "_")}.png'
        filepath = os.path.join(results_dir, filename)
        plt.savefig(filepath)
        plt.close()
        print(f"✅ Saved plot: {filepath}\n")
    else:
        # Split 'Site' categories into chunks and plot separately
        chunks = list(split_into_chunks(unique_sites, max_categories_per_plot))
        for idx, chunk in enumerate(chunks):
            chunk_df = real_df[real_df["Site"].isin(chunk)]
            plt.figure(figsize=(14, 8))
            ax = sns.countplot(
                data=chunk_df,
                x=category,
                hue="Duplicate/Similar Lines",
                palette=palette,
            )
            plt.title(f"Number of Failures by {category} (Part {idx + 1})", fontsize=16)
            plt.xlabel(category, fontsize=14)
            plt.ylabel("Number of Failures", fontsize=14)
            plt.xticks(rotation=0, ha="center")  # Straight labels
            plt.legend(title="Similar Reasoning", labels=["No", "Yes"])

            # Add percentage annotations
            total = len(chunk_df)
            for p in ax.patches:
                height = p.get_height()
                percentage = (
                    "{:.1f}%".format(100 * height / total) if total > 0 else "0.0%"
                )
                x_coord = p.get_x() + p.get_width() / 2
                y_coord = height
                ax.annotate(
                    percentage,
                    (x_coord, y_coord),
                    ha="center",
                    va="bottom",
                    fontsize=10,
                )

            plt.tight_layout()
            filename = (
                f'real_failures_{category.lower().replace(" ", "_")}_part{idx + 1}.png'
            )
            filepath = os.path.join(results_dir, filename)
            plt.savefig(filepath)
            plt.close()
            print(f"✅ Saved plot: {filepath}\n")


def plot_real_similar_reasoning(real_df, results_dir):
    """
    Plot the percentage of similar reasoning occurrences per Site for real data.
    """
    sns.set(style="whitegrid")
    palette = "coolwarm"

    # Group by Site
    group_cols = ["Site"]
    grouped = (
        real_df.groupby(group_cols)["Similar Reasoning Numeric"]
        .agg(["count", "sum"])
        .reset_index()
    )
    grouped.rename(columns={"count": "Total", "sum": "Similar Reasoning"}, inplace=True)

    # Ensure 'Total' and 'Similar Reasoning' are numeric
    grouped["Total"] = pd.to_numeric(grouped["Total"], errors="coerce").fillna(0)
    grouped["Similar Reasoning"] = pd.to_numeric(
        grouped["Similar Reasoning"], errors="coerce"
    ).fillna(0)

    # Calculate Percentage Similar Reasoning
    grouped["Percentage Similar Reasoning"] = (
        grouped["Similar Reasoning"] / grouped["Total"]
    ) * 100

    plt.figure(figsize=(14, 8))
    sns.barplot(
        data=grouped, x="Site", y="Percentage Similar Reasoning", palette="coolwarm"
    )
    plt.title(
        "Percentage of Similar Reasoning Occurrences by Site (Real Data)", fontsize=16
    )
    plt.xlabel("Site", fontsize=14)
    plt.ylabel("Percentage Similar Reasoning (%)", fontsize=14)
    plt.xticks(rotation=0, ha="center")  # Straight labels

    # Add percentage labels on top of bars
    for index, row in grouped.iterrows():
        plt.text(
            index,
            row["Percentage Similar Reasoning"] + 1,
            f"{row['Percentage Similar Reasoning']:.1f}%",
            ha="center",
            va="bottom",
            fontsize=12,
        )

    plt.tight_layout()
    filename = "real_similar_reasoning_percentage.png"
    filepath = os.path.join(results_dir, filename)
    plt.savefig(filepath)
    plt.close()
    print(f"✅ Saved plot: {filepath}\n")


def plot_agent_yes_no_counts(synthetic_df, real_df, results_dir):
    """
    Analyze and plot the number of times the agent answered 'Yes' or 'No' across synthetic and real data.
    """
    sns.set(style="whitegrid")
    palette = {"Yes": "#1f77b4", "No": "#ff7f0e"}  # Distinct colors for Yes and No

    # Combine synthetic and real data
    synthetic_counts = (
        synthetic_df["Duplicate/Similar Lines"].value_counts().rename("Synthetic")
    )
    real_counts = real_df["Duplicate/Similar Lines"].value_counts().rename("Real")

    combined_counts = (
        pd.concat([synthetic_counts, real_counts], axis=1).fillna(0).astype(int)
    )

    # Ensure the order is ['No', 'Yes']
    combined_counts = combined_counts.reindex(["No", "Yes"])

    # Plot side-by-side bar plots
    combined_counts.plot(
        kind="bar",
        figsize=(10, 6),
        color=[palette.get(x) for x in combined_counts.index],
    )
    plt.title(
        "Number of 'Yes' and 'No' Responses in Synthetic vs Real Data", fontsize=16
    )
    plt.xlabel("Response", fontsize=14)
    plt.ylabel("Count", fontsize=14)
    plt.xticks(rotation=0, ha="center")
    plt.legend(title="Data Type")

    # Add count annotations on top of bars
    for p in plt.gca().patches:
        height = p.get_height()
        plt.gca().annotate(
            f"{height}",
            (p.get_x() + p.get_width() / 2.0, height),
            ha="center",
            va="bottom",
            fontsize=12,
        )

    plt.tight_layout()
    filename = "agent_yes_no_counts.png"
    filepath = os.path.join(results_dir, filename)
    plt.savefig(filepath)
    plt.close()
    print(f"✅ Saved plot: {filepath}\n")


def main():
    # Define paths to the CSV files within the same directory
    current_dir = os.path.dirname(os.path.abspath(__file__))
    real_csv_path = os.path.join(current_dir, "analysis_results_real.csv")
    synthetic_csv_path = os.path.join(current_dir, "analysis_results_synthetic.csv")

    # Define the results directory one level up from the current directory
    results_dir = os.path.join(current_dir, "../" * 2, "results")
    os.makedirs(results_dir, exist_ok=True)  # Create the directory if it doesn't exist

    # Load data
    real_df, synthetic_df = load_data(real_csv_path, synthetic_csv_path)

    # Preprocess data
    synthetic_processed = preprocess_data(synthetic_df, "synthetic")
    real_processed = preprocess_data(real_df, "real")

    # Visualization for Synthetic Data
    if synthetic_processed.empty:
        print("⚠️ No synthetic data entries to plot.\n")
    else:
        print("📊 Generating Synthetic Data Failure Charts...\n")
        plot_synthetic_overall_failures(synthetic_processed, results_dir)
        plot_synthetic_basic_nav_failures(synthetic_processed, results_dir)
        plot_synthetic_similar_reasoning(synthetic_processed, results_dir)
        plot_synthetic_heatmap(synthetic_processed, results_dir)
        plot_agent_yes_no_counts(synthetic_processed, real_processed, results_dir)

    # Visualization for Real Data
    if real_processed.empty:
        print("⚠️ No real data entries to plot.\n")
    else:
        print("📊 Generating Real Data Failure Charts...\n")
        plot_real_overall_failures(real_processed, results_dir)
        plot_real_similar_reasoning(real_processed, results_dir)
        plot_agent_yes_no_counts(synthetic_processed, real_processed, results_dir)

    print("✅ All applicable charts generated and saved successfully.")


if __name__ == "__main__":
    main()
