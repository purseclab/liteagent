FROM continuumio/miniconda3

# Install curl, Node.js, xvfb, and other dependencies including xauth
RUN apt-get update && \
    apt-get install -y curl && \
    curl -sL https://deb.nodesource.com/setup_18.x | bash - && \
    apt-get install -y nodejs

# Install Xvfb, xauth, and other Playwright dependencies
RUN apt-get install -y --no-install-recommends \
    xvfb \
    xauth \
    libatk1.0-0 \
    libatk-bridge2.0-0 \
    libcups2 \
    libdrm2 \
    libxkbcommon0 \
    libgbm1 \
    libpango-1.0-0 \
    libxcomposite1 \
    libxdamage1 \
    libxrandr2 \
    libxshmfence1 \
    libxfixes3 \
    libxext6 \
    libgl1 \
    libgtk-3-0 \
    libnss3 \
    libasound2 \
    fonts-liberation \
    libx11-xcb1 \
    libxcb1 \
    libx11-6 \
    libxcursor1 \
    libxi6 \
    libxtst6 \
    libxss1 \
    xdg-utils \
    ca-certificates \
    fonts-liberation \
    && rm -rf /var/lib/apt/lists/*

# Set the working directory
WORKDIR /app

# Copy the environment.yml to create the conda environment
COPY environment.yml /app/environment.yml
RUN conda install -n base -c conda-forge mamba && \
    mamba env create -f /app/environment.yml

# Set environment variables and path for Conda
ENV CONDA_DEFAULT_ENV=collector
ENV PATH=/opt/conda/envs/collector/bin:$PATH

# Install Playwright and its dependencies within the 'collector' environment
RUN conda run -n collector pip install playwright && \
    conda run -n collector playwright install

# Copy the application code
COPY . /app/agents/closed-source/multion-runner

# Set the working directory to the application folder
WORKDIR /app/agents/closed-source/multion-runner

# Set up Xvfb, load .env file, and run main.py using Conda
ENTRYPOINT ["sh", "-c", "rm -f /tmp/.X99-lock && Xvfb :99 -screen 0 1920x1080x24 & export DISPLAY=:99 && . /opt/conda/etc/profile.d/conda.sh && conda activate collector && set -a && [ -f .env ] && . .env && set +a && python main.py"]
