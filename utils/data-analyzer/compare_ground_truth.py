
import pandas as pd

def compare_ground_truth():
    # Read the CSV files
    try:
        human_gt = pd.read_csv('task_xpath_groundtruth_human.csv')
        multion_gt = pd.read_csv('task_xpath_groundtruth_multion.csv')
    except FileNotFoundError:
        print("Error: Make sure both task_xpath_groundtruth_human.csv and task_xpath_groundtruth_multion.csv exist in the current directory")
        return

    # Initialize list to store matching rows
    matching_rows = []

    # Iterate through multion ground truth
    for _, multion_row in multion_gt.iterrows():
        site = multion_row['site']
        task = multion_row['task']
        multion_xpath = multion_row['xpath']

        # Find corresponding human ground truth row
        human_row = human_gt[
            (human_gt['site'] == site) & 
            (human_gt['task'] == task)
        ]

        if not human_row.empty:
            # Get the xpath list from human ground truth
            # Assuming the xpath column in task_xpath_groundtruth_human.csv contains a list-like string
            human_xpaths = eval(human_row.iloc[0]['xpath'])

            # Check if multion xpath is in human xpath list
            if multion_xpath in human_xpaths:
                matching_rows.append({
                    'site': site,
                    'task': task,
                    'xpath': multion_xpath
                })

    # Create new DataFrame with matching rows
    result_df = pd.DataFrame(matching_rows)

    # Save to new CSV
    result_df.to_csv('task_xpath_matching.csv', index=False)
    print(f"Created task_xpath_matching.csv with {len(matching_rows)} matching entries")

if __name__ == "__main__":
    compare_ground_truth()
