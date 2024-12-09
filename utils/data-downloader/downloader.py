import argparse
import datetime
import os
from concurrent.futures import ThreadPoolExecutor, as_completed

import boto3
from botocore.exceptions import ClientError, NoCredentialsError


def download_file(s3, bucket_name, file_name, local_file_path):
    try:
        # Ensure the local directory exists
        os.makedirs(os.path.dirname(local_file_path), exist_ok=True)

        print(f"Downloading {file_name} to {local_file_path}")
        s3.download_file(bucket_name, file_name, local_file_path)
        return f"{file_name} downloaded successfully"
    except ClientError as e:
        return f"Failed to download {file_name}: {e}"


def download_files_from_bucket(bucket_name, download_dir, max_workers=32):
    s3 = boto3.client("s3")

    try:
        # Ensure the download directory exists
        os.makedirs(download_dir, exist_ok=True)

        # List all objects in the S3 bucket
        response = s3.list_objects_v2(Bucket=bucket_name)
        if "Contents" not in response:
            print(f"No files found in bucket {bucket_name}")
            return

        # Use ThreadPoolExecutor to download files concurrently
        with ThreadPoolExecutor(max_workers=max_workers) as executor:
            future_to_file = {
                executor.submit(
                    download_file,
                    s3,
                    bucket_name,
                    obj["Key"],
                    os.path.join(download_dir, obj["Key"]),
                ): obj["Key"]
                for obj in response["Contents"]
            }

            for future in as_completed(future_to_file):
                file_name = future_to_file[future]
                try:
                    result = future.result()
                    print(result)
                except Exception as exc:
                    print(f"{file_name} generated an exception: {exc}")

        print("Download completed successfully.")

    except NoCredentialsError:
        print("Credentials not available.")
    except ClientError as e:
        print(f"An error occurred: {e}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Download files from S3 based on agent type.")
    parser.add_argument(
        "agent_type",
        choices=["human", "multion", "skyvern", "webarena"],
        help="Specify the agent type: 'human', 'multion', 'skyvern', or 'webarena'.",
    )
    args = parser.parse_args()

    bucket_name = "agent-runner-results"
    now = datetime.datetime.now()
    download_dir = f"downloads/{args.agent_type}_{now.strftime('%m-%d-%Y')}_{now.strftime('%H%M%S')}"

    download_files_from_bucket(bucket_name, download_dir)