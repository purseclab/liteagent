import argparse
import datetime
import os
from concurrent.futures import ThreadPoolExecutor, as_completed

import boto3
from botocore.exceptions import NoCredentialsError

# Create a single S3 client and keep it in a global variable
s3 = boto3.client("s3")


def upload_file_to_s3(bucket_name, file_path, s3_path):
    try:
        s3.upload_file(file_path, bucket_name, s3_path)
        print(f"Successfully uploaded {file_path} to s3://{bucket_name}/{s3_path}")
    except FileNotFoundError:
        print(f"File not found: {file_path}")
    except NoCredentialsError:
        print("Credentials not available")


def upload_directory_to_s3(bucket_name, source_dir, dest_dir):
    # Collect all file paths to upload, excluding user_data_ folders
    files_to_upload = [
        (
            os.path.join(root, file),
            os.path.join(
                dest_dir, os.path.relpath(os.path.join(root, file), source_dir)
            ),
        )
        for root, _, files in os.walk(source_dir)
        if "user_data_" not in os.path.relpath(root, source_dir)
        for file in files
    ]

    # Increase the thread pool size for faster parallel uploads
    with ThreadPoolExecutor(max_workers=32) as executor:
        futures = {
            executor.submit(
                upload_file_to_s3, bucket_name, file_path, s3_path
            ): file_path
            for file_path, s3_path in files_to_upload
        }

        for future in as_completed(futures):
            try:
                future.result()
            except Exception as e:
                print(f"Error during upload of {futures[future]}: {e}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Upload a directory to S3.")
    parser.add_argument(
        "--agent_type",
        choices=["human", "multion", "skyvern", "webarena", "dobrowser"],
        help="Optionally specify an agent type. If omitted, all directories are uploaded."
    )
    args = parser.parse_args()

    script_dir = os.path.dirname(os.path.realpath(__file__))

    bucket_name = "agent-runner-results"
    
    now = datetime.datetime.now()
    
    if args.agent_type:
        source_dir = os.path.join(script_dir, "../" * 2, "data", "db", args.agent_type)
        dest_dir = f"{args.agent_type}/{args.agent_type}_{now.strftime('%m-%d-%Y')}_{now.strftime('%H%M%S')}"
    else:
        source_dir = os.path.join(script_dir, "../" * 2, "data", "db")
        dest_dir = f"all_agents_{now.strftime('%m-%d-%Y')}_{now.strftime('%H%M%S')}"

    upload_directory_to_s3(bucket_name, source_dir, dest_dir)

    print("All uploads completed.")