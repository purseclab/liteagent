# Directions
## Prerequisites
Install chromedriver and add to path
Download latest release from [chromedriver releases](https://googlechromelabs.github.io/chrome-for-testing/)
Add to /usr/local/bin the chromedriver directory after downloading

### Download redis server
sudo apt update
sudo apt install redis-server
sudo systemctl enable redis
Double check that it is running: sudo systemctl status redis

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

### Generate synthetic sites
cd data/real/synthetic/goclone-generated/sites
python3 ../generate.py
Note: This will generate HTML files into the data/synthetic/goclone-generated directory.

### Generate prompts for each of the sites
cd prompt-creator
python3 real-prompt-creator.py
python3 synthetic-prompt-creator.py

### Generate dark patterns for each of synthetic sites
cd data/synthetic/gemini-creator
./run.sh
Note: This will create dark patterns for only those sites which have been generated via goclone

### Run agents
#### Skyvern
cd agents/skyvern
./setup.sh (make sure you have Docker installed beforehand)
./run_skyvern.sh
./run_real.sh
./run_synthetic.sh

#### Multion
cd agents/multionselenium
./run_real.sh
./run_synthetic.sh

#### VimGPT
cd agents/vimGPT
./setup.sh
./run.sh

#### Self operating computer
cd agents/self-operating-computer
pip install self-operating-computer
python3 agent-runner.py