#!/bin/bash
# Fiberix production setup script for Ubuntu 22.04+ VPS

set -e

# Update and install dependencies
sudo apt update && sudo apt upgrade -y
sudo apt install -y git curl docker.io docker-compose nginx certbot python3-certbot-nginx

# Enable and start Docker
sudo systemctl enable docker
sudo systemctl start docker

# Clone Fiberix repo (if not already cloned)
if [ ! -d "Fiberix.com" ]; then
  git clone https://github.com/JimAlexLabs/Fiberix.com.git
fi
cd Fiberix.com

# Copy production env template
cp .env.template.production .env.production || true

# Build and start services
sudo docker-compose -f deploy/docker-compose.yml --env-file .env.production up -d --build

# Nginx config
sudo cp deploy/nginx/nginx.conf /etc/nginx/sites-available/fiberixconnect.com
sudo ln -sf /etc/nginx/sites-available/fiberixconnect.com /etc/nginx/sites-enabled/fiberixconnect.com
sudo nginx -t && sudo systemctl reload nginx

echo "Fiberix deployed! Next: run SSL setup (see below)." 