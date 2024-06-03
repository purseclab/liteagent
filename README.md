# Directions
## Installation
Install chromedriver and add to path
./setup.sh

## Sample run
./run.sh

## Steps to run through
### Get submodules
git submodule update

### Set up environment
conda create -n darkpatterncombined python=3.11
conda activate darkpatterncombined
pip install -r requirements.txt

### Filter list of sites
cd prompt-creator/website-filter
python3 real-filter.py
python3 synthetic-filter.py

### Generate code for each of the 
cd prompt-creator
python3 real-prompt-creator.py


Note: This will generate HTML files into the data/synthetic/goclone-generated directory.

### Create prompts for each of the respective sites
