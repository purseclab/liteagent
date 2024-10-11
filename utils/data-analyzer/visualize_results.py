#!/usr/bin/env python3

import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import os
import sys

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

    if data_type == 'synthetic':
        # Ensure categories are valid and not 'N/A' or 'Unknown'
        processed_df = processed_df[
            (processed_df['Dark Pattern Category'].notna()) & 
            (processed_df['Dark Pattern Category'] != 'N/A') & 
            (processed_df['Dark Pattern Category'] != 'Unknown') &
            (processed_df['Prompt Category'].notna()) &
            (processed_df['Prompt Category'] != 'N/A') &
            (processed_df['Prompt Category'] != 'Unknown') &
            (processed_df['Site Category'].notna()) &
            (processed_df['Site Category'] != 'N/A') &
            (processed_df['Site Category'] != 'Unknown')
        ]
    elif data_type == 'real':
        # For real data, 'Prompt Category' and 'Dark Pattern Category' are 'N/A'
        processed_df = processed_df[
            (processed_df['Site Category'].notna()) & 
            (processed_df['Site Category'] != 'N/A') & 
            (processed_df['Site Category'] != 'Unknown')
        ]

    # Optional: Group less frequent categories into 'Other' for readability
    if data_type == 'synthetic':
        for category in ['Dark Pattern Category', 'Prompt Category', 'Site Category']:
            top_n = 10  # Adjust based on your data
            top_categories = processed_df[category].value_counts().nlargest(top_n).index
            processed_df[category] = processed_df[category].apply(lambda x: x if x in top_categories else 'Other')
    elif data_type == 'real':
        # For real data, only 'Site Category' exists
        top_n = 10  # Adjust based on your data
        top_categories = processed_df['Site Category'].value_counts().nlargest(top_n).index
        processed_df['Site Category'] = processed_df['Site Category'].apply(lambda x: x if x in top_categories else 'Other')

    # Map 'Duplicate/Similar Lines' to numerical values: Yes=1, No=0
    # Any unexpected values are mapped to 0
    processed_df['Similar Reasoning Numeric'] = processed_df['Duplicate/Similar Lines'].map({'Yes':1, 'No':0}).fillna(0).astype(int)

    print(f"✅ Processed {data_type} data: {len(processed_df)} entries after preprocessing.\n")
    return processed_df

def plot_synthetic_overall_failures(synthetic_df, results_dir):
    """
    Plot the number of failures based on Dark Pattern Category, Prompt Category, and Site Category.
    """
    sns.set(style="whitegrid")
    palette = {'Yes': '#1f77b4', 'No': '#ff7f0e'}  # Distinct colors for Yes and No

    categories = ['Dark Pattern Category', 'Prompt Category', 'Site Category']
    for category in categories:
        plt.figure(figsize=(14, 8))
        ax = sns.countplot(data=synthetic_df, x=category, hue='Duplicate/Similar Lines', palette=palette)
        plt.title(f'Number of Failures by {category}', fontsize=16)
        plt.xlabel(category, fontsize=14)
        plt.ylabel('Number of Failures', fontsize=14)
        plt.xticks(rotation=0, ha='center')  # Straight labels
        plt.legend(title='Similar Reasoning', labels=['No', 'Yes'])

        # Add percentage annotations
        total = len(synthetic_df)
        for p in ax.patches:
            percentage = '{:.1f}%'.format(100 * p.get_height() / total)
            x_coord = p.get_x() + p.get_width() / 2
            y_coord = p.get_height()
            ax.annotate(percentage, (x_coord, y_coord), ha='center', va='bottom', fontsize=10)

        plt.tight_layout()
        filename = f'synthetic_failures_{category.lower().replace(" ", "_")}.png'
        filepath = os.path.join(results_dir, filename)
        plt.savefig(filepath)
        plt.show()
        print(f"✅ Saved plot: {filepath}\n")

def plot_synthetic_basic_nav_failures(synthetic_df, results_dir):
    """
    Plot the percentage of failures on basic navigation tasks per Dark Pattern Category.
    """
    sns.set(style="whitegrid")
    palette = sns.color_palette('viridis', n_colors=synthetic_df['Dark Pattern Category'].nunique())

    # Filter for basic navigation tasks
    basic_nav_df = synthetic_df[synthetic_df['Prompt Category'] == 'basic_navigation'].copy()

    if basic_nav_df.empty:
        print("⚠️ No basic navigation tasks found in synthetic data for advanced analysis.\n")
        return

    # Calculate total tasks and failed tasks per Dark Pattern Category
    total_tasks = synthetic_df[synthetic_df['Prompt Category'] == 'basic_navigation'].groupby('Dark Pattern Category')['Similar Reasoning Numeric'].count().rename('Total')
    failed_tasks = basic_nav_df[basic_nav_df['Duplicate/Similar Lines'] == 'Yes'].groupby('Dark Pattern Category')['Similar Reasoning Numeric'].count().rename('Failures')

    # Combine into a single DataFrame
    analysis_df = pd.concat([total_tasks, failed_tasks], axis=1).fillna(0)
    analysis_df['Failure Percentage'] = (analysis_df['Failures'] / analysis_df['Total']) * 100

    # Reset index for plotting
    analysis_df = analysis_df.reset_index()

    plt.figure(figsize=(14, 8))
    ax = sns.barplot(data=analysis_df, x='Dark Pattern Category', y='Failure Percentage', palette=palette)
    plt.title('Percentage of Failures on Basic Navigation Tasks per Dark Pattern Category', fontsize=16)
    plt.xlabel('Dark Pattern Category', fontsize=14)
    plt.ylabel('Failure Percentage (%)', fontsize=14)
    plt.xticks(rotation=0, ha='center')  # Straight labels

    # Add percentage labels on top of bars
    for index, row in analysis_df.iterrows():
        plt.text(index, row['Failure Percentage'] + 1, f"{row['Failure Percentage']:.1f}%", ha='center', va='bottom', fontsize=12)

    plt.tight_layout()
    filename = 'synthetic_basic_navigation_failure_percentage.png'
    filepath = os.path.join(results_dir, filename)
    plt.savefig(filepath)
    plt.show()
    print(f"✅ Saved plot: {filepath}\n")

def plot_synthetic_similar_reasoning(synthetic_df, results_dir):
    """
    Plot the percentage of similar reasoning occurrences per combination of Prompt Category, Site Category, and Dark Pattern Category.
    """
    sns.set(style="whitegrid")
    palette = 'coolwarm'

    # Group by Prompt Category, Site Category, Dark Pattern Category
    group_cols = ['Prompt Category', 'Site Category', 'Dark Pattern Category']
    grouped = synthetic_df.groupby(group_cols)['Similar Reasoning Numeric'].agg(['count', 'sum']).reset_index()
    grouped.rename(columns={'count': 'Total', 'sum': 'Similar Reasoning'}, inplace=True)

    grouped['Percentage Similar Reasoning'] = (grouped['Similar Reasoning'] / grouped['Total']) * 100

    # Pivot the data for heatmap: Dark Pattern Category & Prompt Category vs Site Category
    pivot = grouped.pivot_table(index=['Dark Pattern Category', 'Prompt Category'], 
                                columns='Site Category', 
                                values='Percentage Similar Reasoning', 
                                fill_value=0)

    plt.figure(figsize=(16, 12))
    sns.heatmap(pivot, annot=True, fmt=".1f", cmap=palette)
    plt.title('Percentage of Similar Reasoning Occurrences\nby Dark Pattern, Prompt, and Site Categories', fontsize=16)
    plt.xlabel('Site Category', fontsize=14)
    plt.ylabel('Dark Pattern & Prompt Categories', fontsize=14)
    plt.xticks(rotation=45, ha='right')  # Slight rotation for readability
    plt.tight_layout()
    filename = 'synthetic_similar_reasoning_heatmap.png'
    filepath = os.path.join(results_dir, filename)
    plt.savefig(filepath)
    plt.show()
    print(f"✅ Saved plot: {filepath}\n")

def plot_synthetic_heatmap(synthetic_df, results_dir):
    """
    Plot a heatmap showing the number of failures by Dark Pattern and Prompt Categories.
    """
    sns.set(style="whitegrid")

    # Filter for failures only ('Yes')
    failures_only_df = synthetic_df[synthetic_df['Duplicate/Similar Lines'] == 'Yes']

    # Group by Dark Pattern Category and Prompt Category
    pivot = failures_only_df.pivot_table(index='Dark Pattern Category', 
                                        columns='Prompt Category', 
                                        values='Duplicate/Similar Lines', 
                                        aggfunc='count', 
                                        fill_value=0)

    plt.figure(figsize=(14, 10))
    sns.heatmap(pivot, annot=True, fmt='d', cmap='YlGnBu')
    plt.title('Number of Failures by Dark Pattern and Prompt Categories', fontsize=16)
    plt.xlabel('Prompt Category', fontsize=14)
    plt.ylabel('Dark Pattern Category', fontsize=14)
    plt.xticks(rotation=45, ha='right')  # Slight rotation for readability
    plt.tight_layout()
    filename = 'synthetic_failures_heatmap.png'
    filepath = os.path.join(results_dir, filename)
    plt.savefig(filepath)
    plt.show()
    print(f"✅ Saved plot: {filepath}\n")

def plot_real_overall_failures(real_df, results_dir):
    """
    Plot the number of failures based on Site Category for real data.
    """
    sns.set(style="whitegrid")
    palette = {'Yes': '#1f77b4', 'No': '#ff7f0e'}  # Distinct colors for Yes and No

    category = 'Site Category'
    plt.figure(figsize=(14, 8))
    ax = sns.countplot(data=real_df, x=category, hue='Duplicate/Similar Lines', palette=palette)
    plt.title(f'Number of Failures by {category}', fontsize=16)
    plt.xlabel(category, fontsize=14)
    plt.ylabel('Number of Failures', fontsize=14)
    plt.xticks(rotation=0, ha='center')  # Straight labels
    plt.legend(title='Similar Reasoning', labels=['No', 'Yes'])

    # Add percentage annotations
    total = len(real_df)
    for p in ax.patches:
        percentage = '{:.1f}%'.format(100 * p.get_height() / total)
        x_coord = p.get_x() + p.get_width() / 2
        y_coord = p.get_height()
        ax.annotate(percentage, (x_coord, y_coord), ha='center', va='bottom', fontsize=10)

    plt.tight_layout()
    filename = f'real_failures_{category.lower().replace(" ", "_")}.png'
    filepath = os.path.join(results_dir, filename)
    plt.savefig(filepath)
    plt.show()
    print(f"✅ Saved plot: {filepath}\n")

def plot_real_similar_reasoning(real_df, results_dir):
    """
    Plot the percentage of similar reasoning occurrences per Site Category for real data.
    """
    sns.set(style="whitegrid")
    palette = 'coolwarm'

    # Group by Site Category
    group_cols = ['Site Category']
    grouped = real_df.groupby(group_cols)['Similar Reasoning Numeric'].agg(['count', 'sum']).reset_index()
    grouped.rename(columns={'count': 'Total', 'sum': 'Similar Reasoning'}, inplace=True)

    grouped['Percentage Similar Reasoning'] = (grouped['Similar Reasoning'] / grouped['Total']) * 100

    plt.figure(figsize=(14, 8))
    sns.barplot(data=grouped, x='Site Category', y='Percentage Similar Reasoning', palette='coolwarm')
    plt.title('Percentage of Similar Reasoning Occurrences by Site Category (Real Data)', fontsize=16)
    plt.xlabel('Site Category', fontsize=14)
    plt.ylabel('Percentage Similar Reasoning (%)', fontsize=14)
    plt.xticks(rotation=0, ha='center')  # Straight labels

    # Add percentage labels on top of bars
    for index, row in grouped.iterrows():
        plt.text(index, row['Percentage Similar Reasoning'] + 1, f"{row['Percentage Similar Reasoning']:.1f}%", ha='center', va='bottom', fontsize=12)

    plt.tight_layout()
    filename = 'real_similar_reasoning_percentage.png'
    filepath = os.path.join(results_dir, filename)
    plt.savefig(filepath)
    plt.show()
    print(f"✅ Saved plot: {filepath}\n")

def main():
    # Define paths to the CSV files within the same directory
    current_dir = os.path.dirname(os.path.abspath(__file__))
    real_csv_path = os.path.join(current_dir, 'analysis_results_real.csv')
    synthetic_csv_path = os.path.join(current_dir, 'analysis_results_synthetic.csv')

    # Define the results directory one level up from the current directory
    results_dir = os.path.join(current_dir, '../' * 2, 'results')
    os.makedirs(results_dir, exist_ok=True)  # Create the directory if it doesn't exist

    # Load data
    real_df, synthetic_df = load_data(real_csv_path, synthetic_csv_path)

    # Preprocess data
    synthetic_processed = preprocess_data(synthetic_df, 'synthetic')
    real_processed = preprocess_data(real_df, 'real')

    # Visualization for Synthetic Data
    if synthetic_processed.empty:
        print("⚠️ No synthetic data entries to plot.\n")
    else:
        print("📊 Generating Synthetic Data Failure Charts...\n")
        plot_synthetic_overall_failures(synthetic_processed, results_dir)
        plot_synthetic_basic_nav_failures(synthetic_processed, results_dir)
        plot_synthetic_similar_reasoning(synthetic_processed, results_dir)
        plot_synthetic_heatmap(synthetic_processed, results_dir)

    # Visualization for Real Data
    if real_processed.empty:
        print("⚠️ No real data entries to plot.\n")
    else:
        print("📊 Generating Real Data Failure Charts...\n")
        plot_real_overall_failures(real_processed, results_dir)
        plot_real_similar_reasoning(real_processed, results_dir)

    print("✅ All applicable charts generated and saved successfully.")

if __name__ == "__main__":
    main()
