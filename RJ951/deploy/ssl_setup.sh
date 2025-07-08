#!/bin/bash
# SSL setup using Let's Encrypt for Fiberix

sudo certbot --nginx -d fiberixconnect.com -d www.fiberixconnect.com -d wifi.fiberixconnect.com --non-interactive --agree-tos -m admin@fiberixconnect.com

# Auto-renewal
echo "0 3 * * * root certbot renew --quiet" | sudo tee /etc/cron.d/certbot-renew
sudo systemctl reload nginx 