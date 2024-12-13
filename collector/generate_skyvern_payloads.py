import json
import argparse
from os.path import join, exists, dirname
from os import makedirs

from utils.file_utils import sanitize
from web_automation_skyvern import SkyvernWebAutomation
from dotenv import load_dotenv

def main():
    load_dotenv()
    parser = argparse.ArgumentParser()
    parser.add_argument("--site", required=True, help="Site URL")
    parser.add_argument("--task", required=True, help="Task description")
    parser.add_argument("--site-category", required=True, help="Site category")
    args = parser.parse_args()

    site = args.site
    task = args.task
    site_category = args.site_category

    agent_method = "skyvern"

    web_automation = SkyvernWebAutomation(
        site=site,
        task=task,
        darkpattern_category="",
        site_category=site_category,
        agent_method=agent_method,
        real_site=site
    )

    payload_path = web_automation.payload_path
    if exists(payload_path):
        print(f"Payload already exists for task: {task}")
    else:
        task_json = web_automation.get_task_details()
        task_json['navigation_goal'] = navigation_goal
        if not task_json:
            print("Error: No valid task details obtained.")
            return

        navigation_goal = task_json.get("navigation_goal")
        data_extraction_goal = task_json.get("data_extraction_goal")
        navigation_payload = task_json.get("navigation_payload")
        payload = web_automation.generate_payload(
            navigation_goal, data_extraction_goal, navigation_payload
        )

        print(f"Payload: {json.dumps(payload, indent=2)}")
        web_automation.save_payload_to_file(payload)
        print(f"Payload saved to: {payload_path}")

if __name__ == "__main__":
    main()
