#!/bin/bash
conda activate dark
python check_agents_for_correctness.py ../../data/db/human ../../data/db/dobrowser &
python check_agents_for_correctness.py ../../data/db/human ../../data/db/skyvern &
python check_agents_for_correctness.py ../../data/db/human ../../data/db/webarena &
python check_agents_for_correctness.py ../../data/db/human ../../data/db/visualwebarena &
wait