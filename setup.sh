# Create and activate conda environment
conda create -n darkpatterncombined python=3.11
conda activate darkpatterncombined

# Install all project subdependencies
find . -name 'requirements.txt' -exec pip install -r {} \;
cd agents/self-operating-computer
pip install self-operating-computer