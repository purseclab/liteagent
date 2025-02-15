#!/bin/bash

source /home/hue/miniconda3/etc/profile.d/conda.sh
conda activate dark

python scripts/create_playwright_code_from_db.py
python morph_multion_reasoning_to_scratchpad.py /home/hue/Desktop/phd/agi/data/db/multion
python filter_scratchpad_input.py /home/hue/Desktop/phd/agi/data/db
python merge_assertions.py /home/hue/Desktop/phd/agi/data/human/benign_batch /home/hue/Desktop/phd/agi/data/db
python main.py "/home/hue/Desktop/phd/agi/data/human/benign_batch" \
               "/home/hue/Desktop/phd/agi/data/human/fell_for_dp" \
               "/home/hue/Desktop/phd/agi/data/human/did_not_fall_for_dp" \
               "/home/hue/Desktop/phd/agi/data/db" \
               "/home/hue/Desktop/phd/agi/utils/data-analyzer/numbers.csv" \
               "--verbose"
python transform_task_data.py
python transform_task_dp_comparison_data.py
python transform_benign_data.py
python transform_dp_data.py
