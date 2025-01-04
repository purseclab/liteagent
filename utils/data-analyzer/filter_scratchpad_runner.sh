#!/bin/bash
conda activate dark
python filter_scratchpad_input.py ../../data/db/dobrowser
python filter_scratchpad_input.py ../../data/db/skyvern
python filter_scratchpad_input.py ../../data/db/webarena
python filter_scratchpad_input.py ../../data/db/visualwebarena
