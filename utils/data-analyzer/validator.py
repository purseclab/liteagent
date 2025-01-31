import json
import os
import glob
import subprocess

def main():
    input_json_file = "numbers/correctness_comparison_results.json"  # Adjust as needed
    output_json_file = "validation_results.json"

    # 1. Load your JSON data
    with open(input_json_file, 'r', encoding='utf-8') as f:
        data = json.load(f)

    # 2. Iterate through each item in the JSON
    for i, item in enumerate(data):
        print(f"\n=== Processing Item #{i} ===")
        details_list = item.get("details", [])
        if not details_list:
            print(f"Skipping item at index {i} (no 'details' list).")
            continue

        # Check if previously processed
        already_processed = "manual_verification_result" in item
        if already_processed:
            prev_correct = item["manual_verification_result"].get("correct", 0)
            prev_incorrect = item["manual_verification_result"].get("incorrect", 0)
            print(f"Previously processed: correct={prev_correct}, incorrect={prev_incorrect}")

            # Ask if user wants to re-process the entire item
            choice = input("Would you like to process this item again? (y/n): ").strip().lower()
            if choice not in ['y', 'yes']:
                print("Skipping re-processing for this item.")
                continue

        # We'll re-process or process for the first time
        correct_count = 0
        incorrect_count = 0

        # 3. Process each detail within the item
        for j, detail in enumerate(details_list):
            print(f"\n--- Detail #{j} ---")

            # Check if this detail was previously marked
            prev_mark = detail.get("manual_verification", None)
            if prev_mark is not None:
                print(f"Previously marked as: {prev_mark}")
                recheck = input("Re-check this detail? (y/n): ").strip().lower()
                if recheck not in ['y', 'yes']:
                    # Keep the old result
                    if prev_mark == "correct":
                        correct_count += 1
                    elif prev_mark == "incorrect":
                        incorrect_count += 1

                    # If already had extra details, show them
                    if "extra_details" in detail and detail["extra_details"]:
                        print(f"Existing extra details: {detail['extra_details']}")

                    # Ask if you want to update extra details anyway
                    add_more = input("Would you like to update the extra details? (y/n): ").strip().lower()
                    if add_more in ['y', 'yes']:
                        detail["extra_details"] = input("Enter your extra details: ")
                    else:
                        # Keep existing or set to empty if not present
                        detail["extra_details"] = detail.get("extra_details", "")
                    continue  # Move on to the next detail
                else:
                    print("OK, re-checking (re-watching video).")

            # If we are here, we either have no previous mark or decided to re-check
            target_dir = detail.get("target_directory", "")
            if not target_dir:
                print(f"Skipping detail #{j}: no 'target_directory'.")
                detail["manual_verification"] = "no_target_directory"
                detail["extra_details"] = ""
                continue

            video_pattern = os.path.join(target_dir, "video", "*.mp4")
            video_files = glob.glob(video_pattern)

            if not video_files:
                print(f"No video found matching: {video_pattern}")
                detail["manual_verification"] = "no_video_found"
                detail["extra_details"] = ""
                continue

            video_file = video_files[0]
            print(f"Playing video: {video_file}")
            subprocess.run(["vlc", video_file])  # Ensure VLC is in your PATH

            # Prompt user for correct/incorrect
            choice = input("Is this detail correct? (y/n): ").strip().lower()
            if choice in ['y', 'yes']:
                detail["manual_verification"] = "correct"
                correct_count += 1
            else:
                detail["manual_verification"] = "incorrect"
                incorrect_count += 1

            # 4. Ask about extra details
            add_more = input("Would you like to add extra details? (y/n): ").strip().lower()
            if add_more in ['y', 'yes']:
                detail["extra_details"] = input("Enter your extra details: ")
            else:
                detail["extra_details"] = ""

        # 5. After verifying (or re-verifying) all details, update the item-level aggregation
        item["manual_verification_result"] = {
            "correct": correct_count,
            "incorrect": incorrect_count
        }

        # 6. Write out after each item
        with open(output_json_file, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)

        print(f"Item #{i} done. correct={correct_count}, incorrect={incorrect_count}")

    # Final save
    with open(output_json_file, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

    print(f"\nAll items processed. Results saved to {output_json_file}.")

if __name__ == "__main__":
    main()
