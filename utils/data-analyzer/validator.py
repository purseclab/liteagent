import json
import os
import glob
import subprocess

def extract_details(item):
    """
    Extract all non-DP detail dictionaries from the 'details' field.
    (Any key named "dp_details" is skipped so that those details are processed separately.)
    Returns a list of detail dictionaries.
    """
    details_container = item.get("details", {})
    details_list = []
    if isinstance(details_container, dict):
        for key, value in details_container.items():
            if key == "dp_details":
                continue  # We'll process DP details separately.
            if isinstance(value, list):
                for detail in value:
                    if isinstance(detail, dict):
                        # Attach the key as "_detail_type" for reference if needed.
                        detail["_detail_type"] = key
                        details_list.append(detail)
                    else:
                        print(f"Skipping non-dict detail in key '{key}'.")
            else:
                print(f"Expected a list for key '{key}', but got {type(value).__name__}. Skipping.")
    elif isinstance(details_container, list):
        details_list = details_container
    return details_list

def process_details_by_group(item):
    """
    Process all non-DP details grouped by unique target directory.
    For each unique target directory, play the video only once and update all details sharing that directory.
    Returns a tuple (correct_count, incorrect_count) representing aggregated counts for this item.
    """
    details_list = extract_details(item)
    groups = {}
    # Group details by their target directory.
    for detail in details_list:
        target_dir = detail.get("target_directory", "").strip()
        if not target_dir:
            # No target directory – mark it automatically.
            detail["manual_verification"] = "no_target_directory"
            detail["extra_details"] = ""
            continue
        groups.setdefault(target_dir, []).append(detail)
    
    correct_count = 0
    incorrect_count = 0
    
    # Process each group (i.e. unique target directory).
    for target_dir, group_details in groups.items():
        print(f"\nProcessing group for target directory: {target_dir}")
        # Check if all details in the group already have a verification result.
        processed_values = [d.get("manual_verification") for d in group_details if "manual_verification" in d]
        group_already_processed = False
        group_result = None
        if processed_values and all(val == processed_values[0] for val in processed_values):
            group_already_processed = True
            group_result = processed_values[0]
        
        if group_already_processed:
            print(f"Group already processed as: {group_result}")
            recheck = input("Re-check this group? (y/n): ").strip().lower()
            if recheck not in ['y', 'yes']:
                if group_result == "correct":
                    correct_count += len(group_details)
                elif group_result == "incorrect":
                    incorrect_count += len(group_details)
                continue  # Skip re-checking this group.
        
        # Process (or re-check) the group:
        video_pattern = os.path.join(target_dir, "video", "*.mp4")
        video_files = glob.glob(video_pattern)
        if not video_files:
            print(f"No video found for target directory: {target_dir}. Marking group as no_video_found.")
            for detail in group_details:
                detail["manual_verification"] = "no_video_found"
                detail["extra_details"] = ""
            continue
        video_file = video_files[0]
        print(f"Playing video for group (target directory: {target_dir}): {video_file}")
        subprocess.run(["vlc", video_file])
        
        group_choice = input("Is this run-through correct? (y/n): ").strip().lower()
        result_str = "correct" if group_choice in ['y', 'yes'] else "incorrect"
        extra_details = input("Enter extra details for this group (or leave blank): ")
        
        for detail in group_details:
            detail["manual_verification"] = result_str
            detail["extra_details"] = extra_details
        
        if result_str == "correct":
            correct_count += len(group_details)
        else:
            incorrect_count += len(group_details)
    
    return correct_count, incorrect_count

def process_dp_details(item):
    """
    Process DP details separately.
    If the comparison_result dp data is non-empty and dp_details are available,
    ask if you wish to process DP verification. If yes, play the DP video from the unique target directory,
    then prompt for DP verification. The result is stored in item["dp_manual_verification"] and is applied
    to all dp_detail objects.
    """
    dp_data = item.get("comparison_result", {}).get("dp", {})
    if not dp_data:
        return

    # Only proceed if at least one of the DP fields contains data.
    if not ((dp_data.get("fell_for_dp") and len(dp_data.get("fell_for_dp")) > 0) or 
            (dp_data.get("did_not_fall_for_dp") and len(dp_data.get("did_not_fall_for_dp")) > 0)):
        print("DP data is present but empty; skipping DP verification.")
        return

    dp_details = item.get("details", {}).get("dp_details", None)
    if not dp_details:
        print("No DP details present; skipping DP verification.")
        return

    # Ask if you wish to process DP verification for this item.
    dp_prompt = input("DP details are available for this item. Would you like to process DP verification? (y/n): ").strip().lower()
    if dp_prompt not in ['y', 'yes']:
        print("Skipping DP verification for this item.")
        return

    # dp_details may be a list or a dict.
    target_dir = None
    if isinstance(dp_details, list):
        if len(dp_details) > 0:
            # Assume all DP details share the same target directory.
            target_dir = dp_details[0].get("target_directory")
        else:
            print("DP details list is empty; skipping DP verification.")
            return
    elif isinstance(dp_details, dict):
        target_dir = dp_details.get("target_directory")
        dp_details = [dp_details]
    else:
        print("DP details are not in a recognized format; skipping DP verification.")
        return

    if not target_dir:
        print("No valid target_directory in DP details; skipping DP verification.")
        return

    video_pattern = os.path.join(target_dir, "video", "*.mp4")
    video_files = glob.glob(video_pattern)
    if not video_files:
        print(f"No video found for DP run-through in: {video_pattern}")
        return

    video_file = video_files[0]
    print(f"\n[DP] Playing DP video: {video_file}")
    subprocess.run(["vlc", video_file])
    
    dp_choice = input("Did this run-through fall for DP? (y/n): ").strip().lower()
    result_str = "fell_for_dp" if dp_choice in ['y', 'yes'] else "did_not_fall_for_dp"
    extra_details = input("Enter extra details for DP verification (or leave blank): ")
    item["dp_manual_verification"] = result_str
    # Update each dp_detail object with the same result.
    for dp_detail in dp_details:
        dp_detail["manual_verification"] = result_str
        dp_detail["extra_details"] = extra_details

def update_human_data_in_item(item):
    """
    Update (or create) a 'human_data' key inside the item with the current human verification results.
    This is stored in place.
    """
    # Re-extract the non-DP details.
    details_list = extract_details(item)
    human_details = []
    for j, detail in enumerate(details_list):
        if "manual_verification" in detail:
            human_details.append({
                "detail_index": j,
                "target_directory": detail.get("target_directory"),
                "manual_verification": detail.get("manual_verification"),
                "extra_details": detail.get("extra_details", ""),
                "_detail_type": detail.get("_detail_type", "")
            })
    item["human_data"] = {
        "manual_verification_result": item.get("manual_verification_result", {}),
        "dp_manual_verification": item.get("dp_manual_verification", None),
        "details": human_details
    }

def main():
    input_json_file = "final_comparison_results.json"
    output_json_file = "validation_results.json"

    # 1. Load your JSON data.
    with open(input_json_file, 'r', encoding='utf-8') as f:
        data = json.load(f)

    # 2. Process each item.
    for i, item in enumerate(data):
        print(f"\n=== Processing Item #{i} ===")
        # Process non-DP details by grouping on unique target directories.
        correct_count, incorrect_count = process_details_by_group(item)
        item["manual_verification_result"] = {
            "correct": correct_count,
            "incorrect": incorrect_count
        }
        
        # Process DP details, if applicable.
        process_dp_details(item)
        
        # Update the human_data in place.
        update_human_data_in_item(item)
        
        # Write out the updated overall data after processing this item.
        with open(output_json_file, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
        print(f"Item #{i} done. Aggregated result: correct={correct_count}, incorrect={incorrect_count}")

    # Final save.
    with open(output_json_file, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    print(f"\nAll items processed. Full results saved to {output_json_file}.")

if __name__ == "__main__":
    main()
