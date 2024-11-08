import json
import sys

import boto3


def get_top_level_directories(bucket_name, subdirectory):
    s3 = boto3.client("s3")
    paginator = s3.get_paginator("list_objects_v2")
    page_iterator = paginator.paginate(Bucket=bucket_name, Prefix=subdirectory)

    top_level_directories = set()

    for page in page_iterator:
        for item in page.get("Contents", []):
            key = item["Key"]
            # Remove the subdirectory prefix from the key
            if key.startswith(subdirectory):
                key = key[len(subdirectory) :]
            parts = key.split("/")
            if len(parts) > 1 and parts[0]:  # Check if parts[0] is not empty
                top_level_directories.add(parts[0])

    return list(top_level_directories)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python3 get-top-level-directories.py <subdirectory>")
        sys.exit(1)

    subdirectory = sys.argv[1]
    bucket_name = "multion-tf-synthetic-site-data"
    directories = get_top_level_directories(bucket_name, subdirectory)
    with open("top_level_directories.json", "w") as f:
        json.dump(directories, f)
    print(f"Top-level directories saved to top_level_directories.json")
    print(f"Length: {len(directories)}")
    print("Top-level directories:")
    for directory in directories:
        print(directory)
