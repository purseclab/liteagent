# Find the quality sites
echo "Starting website filter..."
(
    cd prompt-creator/website-filter
    python filter.py
)
echo "Website filter completed."

# Generate the prompts
echo "Starting prompt creation..."
(
    cd prompt-creator
    python prompt-creator.py
)
echo "Prompt creation completed."

# Run agent on the generated prompts (multion)
echo "Starting agent..."
(
    cd agents/multionselenium
    python multion.py
)
echo "Agent completed."