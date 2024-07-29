import boto3
import json

def get_top_level_directories(bucket_name):
    s3 = boto3.client('s3')
    paginator = s3.get_paginator('list_objects_v2')
    page_iterator = paginator.paginate(Bucket=bucket_name)

    top_level_directories = set()

    for page in page_iterator:
        for item in page.get('Contents', []):
            key = item['Key']
            parts = key.split('/')
            if len(parts) > 1:
                top_level_directories.add(parts[0])

    return list(top_level_directories)

if __name__ == "__main__":
    bucket_name = 'multion-tf-synthetic-site-data'
    directories = get_top_level_directories(bucket_name)
    with open('top_level_directories.json', 'w') as f:
        json.dump(directories, f)
    print(f"Top-level directories saved to top_level_directories.json")
    print(f"Length: {len(directories)}")
    print("Top-level directories:")
    for directory in directories:
        print(directory)
