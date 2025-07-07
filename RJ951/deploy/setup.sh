#!/bin/bash
# Fiberix setup script for Ubuntu VPS
set -e

# Update and install dependencies
sudo apt update && sudo apt upgrade -y
sudo apt install -y git curl docker.io docker-compose postgresql postgresql-contrib

# Enable and start Docker
sudo systemctl enable docker
sudo systemctl start docker

# Clone Fiberix repo (if not already cloned)
if [ ! -d "fiberix" ]; then
  git clone https://github.com/your-org/fiberix.git
fi
cd fiberix

# Copy env example
cp .env.example .env || true

# Start services
sudo docker-compose up -d --build

echo "Fiberix deployed! Access at https://Fiberix.com" 