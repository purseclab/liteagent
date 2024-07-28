import os
import boto3
import mimetypes

"""
Uploads the synthetic ground-truth files to the s3 bucket
"""

s3_client = boto3.client('s3')

def upload_directory_to_s3(bucket_name, directory_path):
    for root, dirs, files in os.walk(directory_path):
        for filename in files:
            local_path = os.path.join(root, filename)
            relative_path = os.path.relpath(local_path, directory_path)
            s3_path = os.path.join(os.path.basename(directory_path), relative_path).replace("\\", "/")

            content_type, _ = mimetypes.guess_type(local_path)
            if content_type is None:
                content_type = 'binary/octet-stream'
            
            print(f'Uploading {local_path} to s3://{bucket_name}/{s3_path}')
            s3_client.upload_file(
                local_path,
                bucket_name,
                s3_path,
                ExtraArgs={'ContentType': content_type}
            )

def main():
    script_dir = os.path.dirname(os.path.abspath(__file__))
    base_path = os.path.join(script_dir, '../' * 2, 'data/synthetic', 'sites/ground-truth')
    bucket_name = 'multion-tf-synthetic-site-data'

    for site_name in os.listdir(base_path):
        site_path = os.path.join(base_path, site_name)
        if os.path.isdir(site_path):
            upload_directory_to_s3(bucket_name, site_path)

if __name__ == "__main__":
    main()
