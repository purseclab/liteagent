#!/bin/bash

S3_BUCKET="s3://crawler-unit-test-results"

LOCAL_RESULTS_DIR="../data/pytest-results"

echo "Fetching list of files from S3 bucket: $S3_BUCKET"
EXISTING_FILES=$(aws s3 ls "$S3_BUCKET" | awk '{print $4}')

for FILE in "$LOCAL_RESULTS_DIR"/*.html; do
  [ -e "$FILE" ] || { echo "No new HTML files to upload."; exit 0; }

  BASENAME=$(basename "$FILE")

  if ! echo "$EXISTING_FILES" | grep -q "$BASENAME"; then
    echo "Uploading $FILE to S3 bucket $S3_BUCKET..."
    aws s3 cp "$FILE" "$S3_BUCKET/$BASENAME"

    if [ $? -eq 0 ]; then
      echo "Report successfully uploaded: $FILE"
    else
      echo "Failed to upload the report: $FILE"
    fi
  else
    echo "Skipping already uploaded file: $BASENAME"
  fi
done
