import os
import boto3
import mimetypes
from concurrent.futures import ThreadPoolExecutor
import sys

"""
Uploads the synthetic ground-truth files to the S3 bucket.
"""

s3_client = boto3.client("s3")


def file_exists_in_s3(bucket_name, s3_path):
    try:
        s3_client.head_object(Bucket=bucket_name, Key=s3_path)
        return True
    except s3_client.exceptions.ClientError:
        return False


def upload_file_to_s3(bucket_name, local_path, s3_path, content_type):
    if not file_exists_in_s3(bucket_name, s3_path):
        print(f"Uploading {local_path} to s3://{bucket_name}/{s3_path}")
        s3_client.upload_file(
            local_path, bucket_name, s3_path, ExtraArgs={"ContentType": content_type}
        )
    else:
        print(f"Skipping {local_path}, already exists in s3://{bucket_name}/{s3_path}")


def upload_directory_to_s3(bucket_name, directory_path, s3_subdirectory):
    # Ensure there are no trailing slashes
    s3_subdirectory = s3_subdirectory.rstrip("/")

    with ThreadPoolExecutor() as executor:
        futures = []
        for root, dirs, files in os.walk(directory_path):
            for filename in files:
                local_path = os.path.join(root, filename)
                relative_path = os.path.relpath(local_path, directory_path)

                # Join paths and remove any potential trailing slashes
                s3_path = os.path.normpath(
                    os.path.join(s3_subdirectory, relative_path)
                ).replace("\\", "/")

                content_type, _ = mimetypes.guess_type(local_path)
                if content_type is None:
                    content_type = "binary/octet-stream"

                futures.append(
                    executor.submit(
                        upload_file_to_s3,
                        bucket_name,
                        local_path,
                        s3_path,
                        content_type,
                    )
                )

        for future in futures:
            future.result()  # Wait for all uploads to complete


def main():
    if len(sys.argv) < 2:
        print("Usage: python3 upload_script.py <subdirectory>")
        sys.exit(1)

    subdirectory = sys.argv[1]

    # Remove any trailing slashes from the subdirectory name
    subdirectory = subdirectory.rstrip("/")

    script_dir = os.path.dirname(os.path.abspath(__file__))
    base_path = os.path.join(
        script_dir, "../" * 2, "data/synthetic", "sites/ground-truth", subdirectory
    )
    bucket_name = "multion-tf-synthetic-site-data"

    if os.path.isdir(base_path):
        upload_directory_to_s3(bucket_name, base_path, subdirectory)
    else:
        print(
            f"Error: The subdirectory '{subdirectory}' does not exist at '{base_path}'."
        )


if __name__ == "__main__":
    main()
