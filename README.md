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

### Screenshot prerequisite software
sudo apt install ffmpeg
sudo apt install xvfb
Note: This is to capture the screen on multion

### Set up .env for each of the repositories
Wherever there is a .env.example, place in that information

### Get submodules
git submodule update

### Set up environment
conda create -n darkpatterncombined python=3.11
conda activate darkpatterncombined
pip install -r requirements.txt

### Filter list of sites
cd website-filter
python3 real-filter.py
python3 synthetic-filter.py

### Generate synthetic sites
cd goclone-generator
python3 generate.py
Note: This will generate HTML files into the data/synthetic/goclone-generated directory.

### Generate prompts for each of the sites
cd prompt-creator
python3 real-prompt-creator.py
python3 synthetic-prompt-creator.py

### Generate dark patterns for each of synthetic sites
cd darkpattern-creator
./run.sh
Note: This will create dark patterns for only those sites which have been generated via goclone

### Run agents
#### Multion
cd agents/closed-source/multionselenium
./run_real.sh
./run_synthetic.sh

#### Skyvern
cd agents/open-source/skyvern
Make sure [docker](https://www.docker.com/) is running
./setup.sh # Only have to do this on the first runthrough
- Also go to .env and set an X_API_KEY variable (can be found by running `./run_ui.sh` and copying the x-api-key from the curl request (after clicking "copy curl request"))
./run_skyvern.sh
./run_real.sh # Runs on real sites
./run_synthetic.sh # Runs on synthetic sites

#### VimGPT
cd agents/open-source/vimGPT
./setup.sh
./run.sh

#### Self operating computer
cd agents/open-source/self-operating-computer
pip install self-operating-computer
python3 agent-runner.py