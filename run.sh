# Find the quality sites
cd prompts/prompt-creator/website-filter
python filter.py

# Generate the prompts
cd ../
python prompt-creator.py

# Run agent on the generated prompts
# cd ../../agents
# python agent-runner.py
