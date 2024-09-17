#!/bin/bash

LOCAL_RESULTS_DIR="../data/pytest-results"

if [ ! -d "$LOCAL_RESULTS_DIR" ]; then
  mkdir -p "$LOCAL_RESULTS_DIR"
  echo "Created local directory: $LOCAL_RESULTS_DIR"
fi

TIMESTAMP=$(date +"%Y-%m-%d_%H-%M-%S")

LOCAL_REPORT_FILE="$LOCAL_RESULTS_DIR/pytest_report_${TIMESTAMP}.html"

pytest --html="$LOCAL_REPORT_FILE" --self-contained-html

if [ $? -eq 0 ]; then
  echo "Tests ran successfully! Report generated at: $LOCAL_REPORT_FILE"
else
  echo "Tests failed! Check the report at: $LOCAL_REPORT_FILE for details."
fi
