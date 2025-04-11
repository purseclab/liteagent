#!/bin/bash

source venv/bin/activate

python filter_without_postscripts.py custom_comparison_results.csv without_postscripts_total.csv
python filter_with_postscripts.py custom_comparison_results.csv with_postscripts.csv
python intersect.py without_postscripts.csv with_postscripts.csv
