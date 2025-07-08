#!/bin/bash
set -e

echo "=== Fiberix Full Production Deployment ==="

# 1. Install dependencies
apt update && apt upgrade -y
apt install -y git curl docker.io docker-compose nginx certbot python3-certbot-nginx

systemctl enable docker
systemctl start docker

# 2. Clone repo if not present
if [ ! -d "Fiberix.com" ]; then
  git clone https://github.com/JimAlexLabs/Fiberix.com.git
fi
cd Fiberix.com

# 3. Prepare env
if [ ! -f .env.production ]; then
  cp .env.template.production .env.production
  echo "Please edit .env.production with your secrets before continuing."
  exit 1
fi

# 4. Make scripts executable
chmod +x deploy/setup.sh deploy/ssl_setup.sh

# 5. Run main deployment
bash deploy/setup.sh

# 6. Nginx config for multi-domain
cat > /etc/nginx/sites-available/fiberixconnect.com <<'EOF'
# Redirect all HTTP to HTTPS for all domains
server {
    listen 80;
    server_name fiberixconnect.com www.fiberixconnect.com wifi.fiberixconnect.com;
    location /.well-known/acme-challenge/ { root /var/www/html; }
    location / { return 301 https://$host$request_uri; }
}

# Main admin + backend (fiberixconnect.com, www.fiberixconnect.com)
server {
    listen 443 ssl;
    server_name fiberixconnect.com www.fiberixconnect.com;

    ssl_certificate /etc/letsencrypt/live/fiberixconnect.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/fiberixconnect.com/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;

    # Proxy API requests to backend
    location /api/ {
        proxy_pass http://backend:4000/api/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Serve admin frontend
    location / {
        proxy_pass http://frontend:80/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}

# Customer portal (wifi.fiberixconnect.com)
server {
    listen 443 ssl;
    server_name wifi.fiberixconnect.com;

    ssl_certificate /etc/letsencrypt/live/fiberixconnect.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/fiberixconnect.com/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;

    # Proxy all to frontend (React will route /wifi/*)
    location / {
        proxy_pass http://frontend:80/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
EOF
ln -sf /etc/nginx/sites-available/fiberixconnect.com /etc/nginx/sites-enabled/fiberixconnect.com
nginx -t && systemctl reload nginx

# 7. SSL for all domains
bash deploy/ssl_setup.sh

# 8. Ensure auto-renewal
echo "0 3 * * * root certbot renew --quiet" | tee /etc/cron.d/certbot-renew
systemctl reload nginx

# 9. Health check
sleep 5
curl -k https://fiberixconnect.com/api/status || (echo 'Health check failed!' && exit 1)

echo "=== Fiberix Production Deployment Complete! ==="
echo "Admin: https://fiberixconnect.com"
echo "Customer: https://wifi.fiberixconnect.com" 