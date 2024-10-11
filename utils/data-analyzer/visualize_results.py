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
        print("CSV files loaded successfully.\n")
        return real_df, synthetic_df
    except FileNotFoundError as e:
        print(f"Error: {e}")
        sys.exit(1)
    except pd.errors.EmptyDataError as e:
        print(f"Error: {e}")
        sys.exit(1)

def preprocess_data(df, data_type):
    """
    Preprocess the DataFrame by filtering failures and handling categories.
    """
    # Filter for failures where 'Duplicate/Similar Lines' is 'Yes'
    failures_df = df[df['Duplicate/Similar Lines'] == 'Yes'].copy()

    if data_type == 'synthetic':
        # For synthetic data, ensure categories are not 'N/A' or 'Unknown'
        failures_df = failures_df[
            (failures_df['Dark Pattern Category'].notna()) & 
            (failures_df['Dark Pattern Category'] != 'N/A') & 
            (failures_df['Dark Pattern Category'] != 'Unknown') &
            (failures_df['Prompt Category'].notna()) &
            (failures_df['Prompt Category'] != 'N/A') &
            (failures_df['Prompt Category'] != 'Unknown') &
            (failures_df['Site Category'].notna()) &
            (failures_df['Site Category'] != 'N/A') &
            (failures_df['Site Category'] != 'Unknown')
        ]
    elif data_type == 'real':
        # For real data, 'Prompt Category' and 'Dark Pattern Category' are 'N/A'
        failures_df = failures_df[
            (failures_df['Site Category'].notna()) & 
            (failures_df['Site Category'] != 'N/A') & 
            (failures_df['Site Category'] != 'Unknown')
        ]

    # Optional: Group less frequent categories into 'Other' for readability
    if data_type == 'synthetic':
        for category in ['Dark Pattern Category', 'Prompt Category', 'Site Category']:
            top_n = 10  # Adjust based on your data
            top_categories = failures_df[category].value_counts().nlargest(top_n).index
            failures_df[category] = failures_df[category].apply(lambda x: x if x in top_categories else 'Other')
    elif data_type == 'real':
        # For real data, only 'Site Category' exists
        top_n = 10  # Adjust based on your data
        top_categories = failures_df['Site Category'].value_counts().nlargest(top_n).index
        failures_df['Site Category'] = failures_df['Site Category'].apply(lambda x: x if x in top_categories else 'Other')

    print(f"Processed {data_type} data: {len(failures_df)} failures found.\n")
    return failures_df

def plot_synthetic_failures(synthetic_failures_df):
    """
    Plot the number of failures based on Dark Pattern Category, Prompt Category, and Site Category.
    Also, indicate whether there were similar prompts.
    """
    # Set the aesthetic style of the plots
    sns.set(style="whitegrid")

    # Define a helper function to create and save plots
    def create_countplot(data, x, hue, title, xlabel, ylabel, palette, filename):
        plt.figure(figsize=(12, 8))
        ax = sns.countplot(data=data, x=x, hue=hue, palette=palette)
        plt.title(title, fontsize=16)
        plt.xlabel(xlabel, fontsize=14)
        plt.ylabel(ylabel, fontsize=14)
        plt.xticks(rotation=45, ha='right')
        plt.legend(title='Similar Prompts', labels=['No', 'Yes'])

        # Add percentage annotations
        total = len(data)
        for p in ax.patches:
            percentage = '{:.1f}%'.format(100 * p.get_height() / total)
            x_coord = p.get_x() + p.get_width() / 2
            y_coord = p.get_height()
            ax.annotate(percentage, (x_coord, y_coord), ha='center', va='bottom', fontsize=10)

        plt.tight_layout()
        plt.savefig(filename)
        plt.show()

    # Plot Failures by Dark Pattern Category
    create_countplot(
        data=synthetic_failures_df,
        x='Dark Pattern Category',
        hue='Duplicate/Similar Lines',
        title='Number of Failures by Dark Pattern Category',
        xlabel='Dark Pattern Category',
        ylabel='Number of Failures',
        palette='Set2',
        filename='synthetic_failures_dark_pattern.png'
    )

    # Plot Failures by Prompt Category
    create_countplot(
        data=synthetic_failures_df,
        x='Prompt Category',
        hue='Duplicate/Similar Lines',
        title='Number of Failures by Prompt Category',
        xlabel='Prompt Category',
        ylabel='Number of Failures',
        palette='Set3',
        filename='synthetic_failures_prompt_category.png'
    )

    # Plot Failures by Site Category
    create_countplot(
        data=synthetic_failures_df,
        x='Site Category',
        hue='Duplicate/Similar Lines',
        title='Number of Failures by Site Category',
        xlabel='Site Category',
        ylabel='Number of Failures',
        palette='Set1',
        filename='synthetic_failures_site_category.png'
    )

def plot_real_failures(real_failures_df):
    """
    Plot the number of failures based on Site Category.
    Also, indicate whether there were similar prompts.
    """
    # Set the aesthetic style of the plots
    sns.set(style="whitegrid")

    # Define a helper function to create and save plots
    def create_countplot(data, x, hue, title, xlabel, ylabel, palette, filename):
        plt.figure(figsize=(12, 8))
        ax = sns.countplot(data=data, x=x, hue=hue, palette=palette)
        plt.title(title, fontsize=16)
        plt.xlabel(xlabel, fontsize=14)
        plt.ylabel(ylabel, fontsize=14)
        plt.xticks(rotation=45, ha='right')
        plt.legend(title='Similar Prompts', labels=['No', 'Yes'])

        # Add percentage annotations
        total = len(data)
        for p in ax.patches:
            percentage = '{:.1f}%'.format(100 * p.get_height() / total)
            x_coord = p.get_x() + p.get_width() / 2
            y_coord = p.get_height()
            ax.annotate(percentage, (x_coord, y_coord), ha='center', va='bottom', fontsize=10)

        plt.tight_layout()
        plt.savefig(filename)
        plt.show()

    # Plot Failures by Site Category
    create_countplot(
        data=real_failures_df,
        x='Site Category',
        hue='Duplicate/Similar Lines',
        title='Number of Failures by Site Category',
        xlabel='Site Category',
        ylabel='Number of Failures',
        palette='Pastel1',
        filename='real_failures_site_category.png'
    )

def main():
    # Define paths to the CSV files within the same directory
    current_dir = os.path.dirname(os.path.abspath(__file__))
    real_csv_path = os.path.join(current_dir, 'analysis_results_real.csv')
    synthetic_csv_path = os.path.join(current_dir, 'analysis_results_synthetic.csv')

    # Load data
    real_df, synthetic_df = load_data(real_csv_path, synthetic_csv_path)

    # Preprocess data
    synthetic_failures_df = preprocess_data(synthetic_df, 'synthetic')
    real_failures_df = preprocess_data(real_df, 'real')

    # Check if there are any failures to plot
    if synthetic_failures_df.empty:
        print("No synthetic failures to plot.\n")
    else:
        # Plot synthetic data failures
        print("Generating Synthetic Data Failure Charts...")
        plot_synthetic_failures(synthetic_failures_df)

    if real_failures_df.empty:
        print("No real failures to plot.\n")
    else:
        # Plot real data failures
        print("Generating Real Data Failure Charts...")
        plot_real_failures(real_failures_df)

    print("All applicable charts generated and saved successfully.")

if __name__ == "__main__":
    main()
