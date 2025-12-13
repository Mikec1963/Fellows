# AV Fellows Dashboard - Deployment Guide

Complete walkthrough for deploying with GitHub, Supabase, Claude API, and Netlify.

---

## Prerequisites

- GitHub account
- Supabase account (free tier works)
- Anthropic account (for Claude API)
- SendGrid account (free tier: 100 emails/day)
- Netlify account (free tier works)

---

## Step 1: Create Supabase Project

### 1.1 Set Up Project
1. Go to [supabase.com](https://supabase.com) → Sign in
2. Click **"New Project"**
3. Enter:
   - **Name:** `av-fellows-dashboard`
   - **Database Password:** (save this!)
   - **Region:** `us-east-1` (or closest to users)
4. Click **"Create new project"** (wait ~2 min)

### 1.2 Run Database Schema
1. In Supabase dashboard, go to **SQL Editor**
2. Click **"New Query"**
3. Copy entire contents of `supabase/schema.sql`
4. Paste and click **"Run"**
5. You should see "Success" for all statements

### 1.3 Create Storage Buckets
1. Go to **Storage** in sidebar
2. Click **"New Bucket"**
3. Create these buckets:
   - `avatars` (public) - for profile pictures
   - `attachments` (public) - for project files

### 1.4 Get API Keys
1. Go to **Settings → API**
2. Copy and save:
   - **Project URL:** `https://xxxxx.supabase.co`
   - **anon public key:** `eyJhbGc...`

---

## Step 2: Get Claude API Key

1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign up or log in
3. Go to **API Keys** → **Create Key**
4. Name: `av-fellows-dashboard`
5. Copy key (starts with `sk-ant-...`)

⚠️ **Keep this secret!** Never commit to GitHub.

---

## Step 3: Set Up SendGrid

### 3.1 Create Account
1. Go to [sendgrid.com](https://sendgrid.com) → Sign up
2. Complete verification

### 3.2 Create API Key
1. Go to **Settings → API Keys**
2. Click **"Create API Key"**
3. Name: `av-fellows-dashboard`
4. Permissions: **Full Access** (or Restricted: Mail Send)
5. Copy key (starts with `SG.`)

### 3.3 Verify Sender
1. Go to **Settings → Sender Authentication**
2. Choose **Single Sender Verification**
3. Add `fellows@av.vc`
4. Click verification link in email

---

## Step 4: Push to GitHub

### 4.1 Create Repository
1. Go to [github.com/new](https://github.com/new)
2. Name: `av-fellows-dashboard`
3. Make it **Private** (recommended)
4. Don't initialize with README (we have one)
5. Click **"Create repository"**

### 4.2 Push Code
Open terminal in your project folder:

```bash
# Initialize git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: AV Fellows Dashboard v2"

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/av-fellows-dashboard.git

# Push
git branch -M main
git push -u origin main
```

---

## Step 5: Deploy to Netlify

### 5.1 Connect Repository
1. Go to [app.netlify.com](https://app.netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **"GitHub"**
4. Authorize Netlify if prompted
5. Select your `av-fellows-dashboard` repository

### 5.2 Configure Build Settings
Netlify should auto-detect from `netlify.toml`, but verify:
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Functions directory:** `netlify/functions`

### 5.3 Add Environment Variables
Before deploying, click **"Show advanced"** → **"New variable"**

Add these variables:

| Key | Value | Notes |
|-----|-------|-------|
| `VITE_SUPABASE_URL` | `https://xxxxx.supabase.co` | From Supabase |
| `VITE_SUPABASE_ANON_KEY` | `eyJhbGc...` | From Supabase |
| `CLAUDE_API_KEY` | `sk-ant-...` | From Anthropic |
| `SENDGRID_API_KEY` | `SG...` | From SendGrid |
| `FROM_EMAIL` | `fellows@av.vc` | Verified sender |
| `VITE_APP_URL` | (leave blank for now) | Add after deploy |

### 5.4 Deploy
1. Click **"Deploy site"**
2. Wait for build (~2-3 minutes)
3. You'll get a URL like `random-name-123.netlify.app`

### 5.5 Update App URL
1. Copy your new Netlify URL
2. Go to **Site settings → Environment variables**
3. Edit `VITE_APP_URL` to your URL
4. Trigger redeploy: **Deploys → Trigger deploy**

### 5.6 (Optional) Custom Domain
1. Go to **Domain settings**
2. Click **"Add custom domain"**
3. Follow DNS instructions for your domain

---

## Step 6: Test Everything

### Test Checklist:
- [ ] Site loads at Netlify URL
- [ ] Fellow view displays (no auth required)
- [ ] Password modal appears for AV/Captains view
- [ ] Password `AVFellows2026!` works
- [ ] Data loads from Supabase (check browser console)
- [ ] Claude API works (test AI assistant feature)
- [ ] Email sends (test from Captains communications)

### Debugging:
- **Build failed:** Check Netlify deploy logs
- **API errors:** Check browser Network tab
- **Database errors:** Check Supabase logs (Database → Logs)
- **Function errors:** Netlify → Functions → View logs

---

## Step 7: Add Initial Data

### Option A: Supabase Dashboard
1. Go to **Table Editor** in Supabase
2. Click on `fellows` table
3. Click **"Insert row"**
4. Add your first Fellow manually

### Option B: SQL Insert
In SQL Editor:

```sql
-- Add a test fellow
INSERT INTO fellows (name, email, school, location, program_year)
VALUES ('Test Fellow', 'test@example.com', 'Harvard University', 'Boston, MA', '2026');

-- Add AV team member
INSERT INTO av_members (name, email, team_name, role)
VALUES ('Test Sponsor', 'sponsor@av.vc', 'AI Fund', 'Principal');
```

---

## Ongoing Maintenance

### Update Code
```bash
# Make changes locally
git add .
git commit -m "Description of changes"
git push
# Netlify auto-deploys on push!
```

### Monitor Usage
- **Supabase:** Dashboard shows database usage
- **Claude:** console.anthropic.com shows API usage
- **SendGrid:** Dashboard shows email stats
- **Netlify:** Analytics tab shows traffic

### Backups
- Supabase has daily backups (Pro plan)
- For free tier, export data periodically via SQL

---

## Environment Variables Reference

### Frontend (VITE_ prefix = exposed to browser)
```
VITE_SUPABASE_URL     - Supabase project URL
VITE_SUPABASE_ANON_KEY - Supabase anonymous key (safe for frontend)
VITE_APP_URL          - Your Netlify URL
```

### Server-side (Netlify Functions only)
```
CLAUDE_API_KEY        - Anthropic API key (KEEP SECRET)
SENDGRID_API_KEY      - SendGrid API key (KEEP SECRET)
FROM_EMAIL            - Verified sender email
```

---

## Security Notes

1. **Never commit API keys** - Use environment variables
2. **Supabase RLS** - Row Level Security is enabled; refine policies as needed
3. **Password protection** - Currently client-side; consider Supabase Auth for production
4. **HTTPS** - Netlify provides free SSL automatically

---

## Support

- **Supabase Docs:** docs.supabase.com
- **Anthropic Docs:** docs.anthropic.com
- **Netlify Docs:** docs.netlify.com
- **SendGrid Docs:** docs.sendgrid.com
