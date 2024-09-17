#!/bin/bash

./run_tests.sh

if [ $? -eq 0 ]; then
  ./upload_tests.sh
else
  echo "Skipping upload as the tests failed."
fi