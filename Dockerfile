FROM ubuntu:22.04

ENV DEBIAN_FRONTEND=noninteractive
ENV DISPLAY=:99

# Install system dependencies as root
RUN apt-get update && \
    apt-get install -y --no-install-recommends \
        wget \
        gnupg \
        ca-certificates \
        curl \
        software-properties-common \
        build-essential \
        libnss3 \
        libatk1.0-0 \
        libatk-bridge2.0-0 \
        libcups2 \
        libdrm2 \
        libxcomposite1 \
        libxrandr2 \
        libgbm1 \
        libasound2 \
        libpangocairo-1.0-0 \
        libgtk-3-0 \
        xvfb \
        x11-utils \
        libx11-xcb1 \
        libxcb-dri3-0 \
        libxshmfence1 \
        libxdamage1 \
        libxext6 \
        libxfixes3 \
        libxi6 \
        libxinerama1 \
        libxkbcommon-x11-0 \
        libxrender1 \
        libxtst6 \
        libappindicator3-1 \
        xauth \
        ffmpeg \
        fonts-unifont \
        fonts-ubuntu \
        python3 \
        python3-pip \
        python3-venv \
        unzip \
        lsof \
        && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy requirements
COPY requirements.txt /app/requirements.txt

# Create and activate the virtual environment as root
RUN python3 -m venv /opt/venv && \
    /opt/venv/bin/pip install --no-cache-dir --upgrade pip setuptools wheel && \
    /opt/venv/bin/pip install --no-cache-dir --ignore-installed -r /app/requirements.txt

ENV PATH="/opt/venv/bin:$PATH"

# Install Playwright as root
RUN pip install --no-cache-dir playwright==1.30.0

# Copy your code now so that `playwright install` can be run in the collector directory
COPY collector /app/collector

# Install browsers with deps inside collector directory
# WORKDIR /app/collector
# RUN playwright install --with-deps chromium

# Download and install chromedriver as root
WORKDIR /app
# RUN wget -O /tmp/chromedriver-linux64.zip https://storage.googleapis.com/chrome-for-testing-public/131.0.6778.108/linux64/chromedriver-linux64.zip && \
#     unzip /tmp/chromedriver-linux64.zip -d /tmp && \
#     mv /tmp/chromedriver-linux64 /usr/local/bin/chromedriver && \
#     chmod +x /usr/local/bin/chromedriver && \
#     rm /tmp/chromedriver-linux64.zip

# Create a non-root user and grant ownership
RUN useradd -m appuser && chown -R appuser:appuser /opt/venv /app
USER appuser
