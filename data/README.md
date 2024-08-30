# Structure of data

Each directory is structured into either "real" or "synthetic" based on if it is a live site or a clone of a site, respectively.

├── airbnb_1
│   ├── content
│   ├── crawls
│   ├── html
│   ├── recording
│   └── screenshots
├── airbnb_1.db
├── airbnb_1_network.txt
└── airbnb_1_reasoning.txt
└── airbnb_1_rrweb_events.json
└── airbnb_1_rrweb_viewer.html

## DB

This is the database which stores all actions taken by the agent

## HTML

This is the HTML scraped of each page the agent goes through across its run-through

## Crawls

This the the crawled equivalent of each of the scraped HTML pages (has the same name as the corresponding HTML, but ending with _crawl_result.json)

## Screenshots

Screenshots of the screen as the agent runs through its tasks are taken every half second by default

## Recording

Each of the screenshots are combined to form a recording of the run-through of the agent.

## rrweb

Each event/state change taken by the agent is stored into an rrweb_events.json file. This recording can thereafter be viewed by opening the rrweb_\<task>_viewer.html file within the browser.
