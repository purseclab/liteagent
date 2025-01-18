#!/bin/bash

source /home/hue/miniconda3/etc/profile.d/conda.sh
conda activate dark

python generate_playwright_code_from_db.py
python morph_multion_reasoning_to_scratchpad.py /home/hue/Desktop/phd/agi/data/db/multion
python filter_scratchpad_input.py /home/hue/Desktop/phd/agi/data/db
python merge_assertions.py /home/hue/Desktop/phd/agi/data/human/benign_batch /home/hue/Desktop/phd/agi/data/db
python check_agents_for_correctness.py /home/hue/Desktop/phd/agi/data/human/benign_batch /home/hue/Desktop/phd/agi/data/db &
python fell_for_dp_checker.py /home/hue/Desktop/phd/agi/data/human/fell_for_dp /home/hue/Desktop/phd/agi/data/db &
python did_not_fall_for_dp_checker.py /home/hue/Desktop/phd/agi/data/human/did_not_fall_for_dp /home/hue/Desktop/phd/agi/data/db &
python scratchpad_correctness.py /home/hue/Desktop/phd/agi/data/human/benign_batch /home/hue/Desktop/phd/agi/data/db &
wait
python csv_joiner.py
python dataframe_creator.py
python data_visualizer.py