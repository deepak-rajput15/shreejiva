#!/usr/bin/env bash
# One-time setup script for CloudPanel Ubuntu/Debian VPS (31.97.239.217)
# Run as root: bash vps-setup.sh
set -euo pipefail

if [ "$(id -u)" -ne 0 ]; then
  echo "Please run as root (sudo bash vps-setup.sh)"
  exit 1
fi

SITE_USER="shreejiva"
SITE_DOMAIN="shreejiva.com"
APP_DIR="/home/${SITE_USER}/htdocs/${SITE_DOMAIN}"
NGINX_CONF="/etc/nginx/sites-enabled/${SITE_DOMAIN}.conf"

DETECTED_PORT=""
if [ -f "$NGINX_CONF" ]; then
  DETECTED_PORT=$(grep -Eo '127\.0\.0\.1:[0-9]+' "$NGINX_CONF" | head -n1 | cut -d: -f2 || true)
fi

DEFAULT_PORT="${DETECTED_PORT:-3002}"
read -rp "CloudPanel assigned App PORT for ${SITE_DOMAIN} [${DEFAULT_PORT}]: " APP_PORT
APP_PORT="${APP_PORT:-$DEFAULT_PORT}"

echo "==> 1. Checking rsync & curl..."
apt-get update -y
apt-get install -y rsync curl

echo "==> 2. Checking Node.js 22 & PM2..."
NODE_MAJOR=$(node -v 2>/dev/null | sed 's/v//' | cut -d. -f1 || echo "0")
if [ "$NODE_MAJOR" -lt 20 ]; then
  echo "Installing Node.js 22 LTS..."
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi
if ! command -v pm2 >/dev/null 2>&1; then
  npm install -g pm2
fi

echo "==> 3. Creating production .env in ${APP_DIR}..."
mkdir -p "$APP_DIR"

cat > "$APP_DIR/.env" <<EOF
NODE_ENV=production
PORT=${APP_PORT}
HOSTNAME=127.0.0.1
NEXT_PUBLIC_SITE_URL=https://${SITE_DOMAIN}
EOF

chown "${SITE_USER}:${SITE_USER}" "$APP_DIR/.env"
chmod 600 "$APP_DIR/.env"

echo "==> 4. Enabling PM2 auto-start on boot for ${SITE_USER}..."
env PATH=$PATH:/usr/local/bin pm2 startup systemd -u "$SITE_USER" --hp "/home/${SITE_USER}" || true

echo ""
echo "Setup complete!"
echo "  App Directory : $APP_DIR"
echo "  Production Env: $APP_DIR/.env (PORT=$APP_PORT)"
echo "Next steps:"
echo "  1) CloudPanel -> Sites -> shreejiva.com -> SSL/TLS -> Actions -> New Let's Encrypt Certificate."
echo "  2) GitHub Repo (deepak-rajput15/shreejiva) -> Settings -> Secrets and variables -> Actions:"
echo "     VPS_HOST    = 31.97.239.217"
echo "     VPS_USER    = root"
echo "     VPS_SSH_KEY = <private key whose .pub is in /root/.ssh/authorized_keys>"
echo "  3) Push to main or re-run the GitHub Actions workflow 'Deploy Shreejiva Website to CloudPanel VPS'."
