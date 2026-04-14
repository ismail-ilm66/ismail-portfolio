# Deployment Guide — Vercel (Free)

## Prerequisites

- GitHub account
- Vercel account (sign up free at vercel.com with GitHub)

## Steps

### 1. Create a GitHub Repository

- Go to github.com/new
- Name it `ismail-portfolio`
- Set to Public or Private
- Do NOT initialize with README (you already have one)

### 2. Push Code to GitHub

```bash
cd /path/to/your/project

# Initialize git
git init
git add -A
git commit -m "Initial commit — Ismail Saleem portfolio"

# Add remote and push
git remote add origin https://github.com/ismail-ilm66/ismail-portfolio.git
git branch -M main
git push -u origin main
```

### 3. Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Import"** next to your `ismail-portfolio` repo
3. Vercel auto-detects Vite — verify these settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**

### 4. Add Environment Variables

Go to your project on Vercel → **Settings** → **Environment Variables** and add:

| Key | Value |
|-----|-------|
| `VITE_EMAILJS_SERVICE_ID` | your EmailJS service ID |
| `VITE_EMAILJS_TEMPLATE_ID` | your EmailJS template ID |
| `VITE_EMAILJS_PUBLIC_KEY` | your EmailJS public key |

After adding, redeploy: **Deployments** → click three dots on latest → **Redeploy**

### 5. Set Custom Subdomain

1. Go to **Settings** → **Domains**
2. Edit to `ismailportfolio-six.vercel.app` (or any available name)

## Auto-Deploy

Every push to `main` triggers an automatic deployment. Preview URLs are created for every branch and PR.

## Custom Domain (Optional)

If you buy a domain (e.g., `ismailsaleem.dev`):

1. Go to **Settings** → **Domains**
2. Add your domain
3. Update DNS records at your domain registrar as shown by Vercel
4. SSL is automatic
