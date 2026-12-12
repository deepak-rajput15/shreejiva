# Shreejiva Enterprises — CloudPanel VPS & CI/CD Deployment Guide

- **Website Domain:** `https://shreejiva.com` (CloudPanel Site User: `shreejiva`, App: `NODEJS`)
- **GitHub Repository:** `https://github.com/deepak-rajput15/shreejiva`
- **VPS IP:** `31.97.239.217`

---

## Step 1: CloudPanel Par Port & SSL Check Karein

1. CloudPanel (`https://31.97.239.217:8443/site/shreejiva.com`) → **Manage → Site Settings** me jaakar assigned **App Port** note karein (other apps jaise `cloudyai.in` aur `hotel` se alag port hona chahiye).
2. GoDaddy DNS me `shreejiva.com` (`@` aur `www`) `31.97.239.217` par point hona chahiye, aur CloudPanel **SSL/TLS → Actions → New Let's Encrypt Certificate** issue kar lein.
3. Note: PM2 process `shreejiva-web` ko `.github/workflows/deploy.yml` directly manage karega (CloudPanel Nginx assigned App Port par `proxy_pass` karega).

---

## Step 2: VPS Par One-Time Setup (`vps-setup.sh`)

Server par `root` se SSH karein aur repo ka setup script run karein:

```bash
ssh root@31.97.239.217
curl -O https://raw.githubusercontent.com/deepak-rajput15/shreejiva/main/deploy/vps-setup.sh
bash vps-setup.sh
```

Script CloudPanel ka Nginx `proxy_pass` port auto-detect karke aapse confirm karega aur:
- `rsync`, `curl`, `Node.js 22`, aur `pm2` verify/install karega
- `/home/shreejiva/htdocs/shreejiva.com/.env` (`PORT`, `HOSTNAME=127.0.0.1`, `NEXT_PUBLIC_SITE_URL=https://shreejiva.com`) create karega
- Reboot par `shreejiva` user ke liye PM2 auto-start enable karega

---

## Step 3: GitHub Repository Secrets Add Karein

GitHub Repo (`deepak-rajput15/shreejiva`) → **Settings → Secrets and variables → Actions** me ye **Repository Secrets** add karein:

| Secret Name | Value |
|---|---|
| `VPS_HOST` | `31.97.239.217` |
| `VPS_USER` | `root` |
| `VPS_PORT` | `22` *(optional, agar custom SSH port ho to wo daalein)* |
| `VPS_SSH_KEY` | SSH private key jiski public key VPS `/root/.ssh/authorized_keys` me added ho |

*(Tip: Aap wahi same `VPS_SSH_KEY` aur `VPS_HOST` reuse kar sakte hain jo `deepak-rajput15/jpserp` me use kiye the!)*

---

## Step 4: Deploy & Verify

`main` branch par push karte hi `.github/workflows/deploy.yml` automatically:
1. `npm ci` → `npm run lint` → `npm run build` (Next.js standalone bundle with `https://shreejiva.com`)
2. Bundle ko `rsync` ke through `/home/shreejiva/htdocs/shreejiva.com/` par sync karega
3. `pm2 restart shreejiva-web` chalakar `http://127.0.0.1:<PORT>/` aur `/sitemap.xml` health verify karega.
