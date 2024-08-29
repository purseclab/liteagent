import boto3
import os
from botocore.exceptions import NoCredentialsError, ClientError
from concurrent.futures import ThreadPoolExecutor, as_completed

def download_file(s3, bucket_name, file_name, local_file_path):
    try:
        # Create any necessary subdirectories
        local_dir = os.path.dirname(local_file_path)
        if not os.path.exists(local_dir):
            os.makedirs(local_dir)
        
        print(f"Downloading {file_name} to {local_file_path}")
        s3.download_file(bucket_name, file_name, local_file_path)
        return f"{file_name} downloaded successfully"
    except ClientError as e:
        return f"Failed to download {file_name}: {e}"

def download_files_from_bucket(bucket_name, download_dir, max_workers=10):
    s3 = boto3.client('s3')
    
    try:
        # Create the directory if it doesn't exist
        if not os.path.exists(download_dir):
            os.makedirs(download_dir)
        
        # List all objects in the S3 bucket
        response = s3.list_objects_v2(Bucket=bucket_name)
        if 'Contents' not in response:
            print(f"No files found in bucket {bucket_name}")
            return

        # Use ThreadPoolExecutor to download files concurrently
        with ThreadPoolExecutor(max_workers=max_workers) as executor:
            future_to_file = {
                executor.submit(download_file, s3, bucket_name, obj['Key'], os.path.join(download_dir, obj['Key'])): obj['Key']
                for obj in response['Contents']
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
    bucket_name = input("Enter the S3 bucket name: ")
    download_dir = input("Enter the local directory to save the files: ")
    download_files_from_bucket(bucket_name, download_dir)