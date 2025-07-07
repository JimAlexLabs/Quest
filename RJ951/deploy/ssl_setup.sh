#!/bin/bash
# SSL setup using Let's Encrypt for Fiberix

sudo certbot --nginx -d fiberix.com -d www.fiberix.com --non-interactive --agree-tos -m admin@fiberix.com

# Auto-renewal
echo "0 3 * * * root certbot renew --quiet" | sudo tee /etc/cron.d/certbot-renew
sudo systemctl reload nginx 