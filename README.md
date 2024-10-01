# Quick Start (requires prerequisite steps)

## MultiOn

Go to agents/closed-source/multion-runner
Run the multion script: `python multion.py https://example.com hello "" False "" ""`

# Considerations for Mac

As of Mac OS 14.4, the default shell on Mac's are zsh, and the OS is preinstalled with an older version of bash. The shell scripts for this project have certain dependencies which are only supported on newer versions of bash.
To update the version of bash when using Mac, follow these steps:

- Download and install [homebrew](https://brew.sh)
- `brew install bash`
- `bash --version` to confirm that a newer version of bash is installed (and is the default bash)

This will install the latest version of bash (5.2.32 as of August 27, 2024).
Also, change the shebang (line 1) to be: #!/opt/homebrew/bin/bash instead of #!/bin/bash
Now, you can run the any shell script within this project (such as via `./run.sh`) and it will use your newer bash version for each respective script.

## Install ffmpeg (for video support)

sudo apt install ffmpeg

## Docker Support

The multion-runner has Dockerfile support.
Run via: `docker compose up \<service>`
For example, for the VLM unit test, do `docker compose up vlm_as_judge`
docker build --build-arg GIT_USER=devinat1 --build-arg GIT_TOKEN=\<GIT_TOKEN> -t stability-test -f Dockerfile.tests .

## Prerequisites

### ChromeDriver

Install chromedriver and add to path
Download latest release from [chromedriver releases](https://googlechromelabs.github.io/chrome-for-testing/)

- Scripts work on stable version 126.0.6478.126
Add to /usr/local/bin the chromedriver directory after downloading, i.e:
unzip chrome-linux64.zip
sudo mv chrome-linux64 /usr/local/bin

### Playwright

Do `playwright install` install dependencies for the playwright script.

### Site-One Crawler
Download the terminal executable through the instructions herein: [SiteOne Crawler](https://crawler.siteone.io/)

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

### Crawler Setup (MultiOn)

In order to succesfully run the crawler, you need to npm install within the agents/closed-source/multion-runner directory.
This will allow you to run the crawler script for each page that is traversed.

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
python3 site-categorizer.py <categories_json> \<type>
For categories_json, replace with a JSON from data/categories, which shows the category with which to run the site categorizer.
For type, place real or synthetic.

## Filter list of sites

cd utils/website-filter
python3 filter.py \<type>
For type, place real or synthetic.

## Generate synthetic sites

cd utils/website-scraper
Currently, there are 4 methods for scraping data, each with their pros and cons:

- Wget often triggers a 403 error since it's detected by the site being scraped.
  - Pro: Allows scraping to a certain depth of the site, which isn't easily achieved with BeautifulSoup.
- Scrapy provides raw HTML from sites, but structuring it as a clone is challenging.
  - Pro: Scrapy retrieves more HTML, which is beneficial for crawler evaluations.
- Other clone methods are better suited for testing static sites.

Note: Each of these cloning methods will generate HTML files into the data/synthetic/sites directory.

## Generate prompts for each of the sites

cd utils/prompt-creator
python3 prompt-creator.py \<type> \<categories_json>
For categories_json, replace with a JSON from data/categories, which shows the category with which to run the site categorizer.
For type, place real or synthetic.

## Generate dark patterns for each of synthetic sites

cd utils/darkpattern-creator
./darkpattern_creator.sh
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
