# Directions

# Docker Support

The multion-runner has Dockerfile support.
Run via: docker compose up

# Ubuntu

Note: These instructions were tested on Ubuntu 24.04 Noble.

## Prerequisites

### ChromeDriver

Install chromedriver and add to path
Download latest release from [chromedriver releases](https://googlechromelabs.github.io/chrome-for-testing/)

- Scripts work on stable version 126.0.6478.126
Add to /usr/local/bin the chromedriver directory after downloading, i.e:
unzip chrome-linux64.zip
sudo mv chrome-linux64 /usr/local/bin

### Parallel and jq

Note: This is for executing the parallel collector scripts (such as run_collector_auto_real_groundtruth_parallel.sh) as well as for the `wget-scraper.py` file.
sudo apt update
sudo apt install parallel
sudo apt install jq

### Download redis server

sudo apt update
sudo apt install redis-server
sudo systemctl enable redis-server.service
Double check that it is running: sudo systemctl status redis

### Scrapy

Note: This is for the purposes of web scraping
sudo apt install python3-scrapy

### Download Poetry

Note: This is for use with Skyvern
curl -sSL <https://install.python-poetry.org> | python3 -
export PATH="$HOME/.local/bin:$PATH"
Add the following line to ~/.bashrc: export PATH="$HOME/.local/bin:$PATH"
source ~/.bashrc
To confirm installation: poetry --version

### Download Docker Desktop

Follow README on [Docker Desktop Instructions](https://www.docker.com/products/docker-desktop/)
Note: If on Ubuntu 24 and Docker Desktop does not start, follow this [fix](https://askubuntu.com/questions/1511725/ubuntu-24-04-docker-desktop-is-not-starting).

### Get submodules

The following downloads all of the submodule repositories: git submodule update --init --recursive
Note: If the command does not work, then clone each repository individually.

### Set up .env for each of the repositories

Wherever there is a .env.example, place in that information

### Set up environment

conda create -n darkpatterncombined python=3.11
conda activate darkpatterncombined
pip install -r requirements.txt

## Categorize sites

cd utils/website-categorizer
python3 site-categorizer.py

## Filter list of sites

cd utils/website-filter
python3 real-filter.py
python3 synthetic-filter.py

## Generate synthetic sites

cd utils/website-scraper
python3 scraper.py
Note: This will generate HTML files into the data/synthetic/goclone-generated directory.

## Generate prompts for each of the sites

cd utils/prompt-creator
python3 real-prompt-creator.py
python3 synthetic-prompt-creator.py

## Generate dark patterns for each of synthetic sites

cd utils/darkpattern-creator
./run.sh
Note: This will create dark patterns for only those sites which have been generated via goclone

## Analyze site data

### MultiOn

cd utils/data-analyzer
python3 multion-groundtruth-analyzer.py

### Skyvern

python3 skyvern-groundtruth-analyzer.py

## Run agents

To run all agents, from the root folder: ./run.sh

### Multion

cd agents/closed-source/multion-runner
./run_collector.sh

### Skyvern

cd agents/open-source/skyvern
Make sure [docker](https://www.docker.com/) is running
./setup.sh # Only have to do this on the first runthrough

- Also go to .env and set an X_API_KEY variable (can be found by running `./run_ui.sh` and copying the x-api-key from the curl request (after clicking "copy curl request"))
./run_collector.sh
Note: Make sure the conda environment is activated prior to running Skyvern

### Auto run script

In the root folder, run.sh walks through which tasks, prompts, and site to run the agent on.
Note: Make sure to run setup.sh for skyvern first.
