# Find the quality sites
echo "Starting website filter..."
(
    cd prompts/prompt-creator/website-filter
    python filter.py
)
echo "Website filter completed."

# Generate the prompts
echo "Starting prompt creation..."
(
    cd prompts/prompt-creator
    python prompt-creator.py
)
echo "Prompt creation completed."

# Run agent on the generated prompts (multion)
echo "Starting agent..."
(
    cd agents/multionseenium
    python multion.py
)
echo "Agent completed."