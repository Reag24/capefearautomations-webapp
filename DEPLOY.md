# 🚀 Deploy to Vercel - Quick Guide

## Step 1: Push to GitHub

```bash
cd /Users/reags/clawd/capefearautomations
git init
git add .
git commit -m "Initial commit - Cape Fear Automations"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

## Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repo
4. Add these environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL` = `https://aekebgzosleyrjgrglba.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFla2ViZ3pvc2xleXJqZ3JnbGJhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk2MzQxMDAsImV4cCI6MjA4NTIxMDEwMH0.lpAeFQfp6lbDOCbWO4i5VsIdWQdC_YmZSC7qekJjg6M`
5. Click "Deploy"

## Step 3: Update Supabase Settings

After deploying, get your Vercel URL (e.g., `https://your-app.vercel.app`)

Then go to Supabase:
1. Dashboard > Authentication > URL Configuration
2. Set **Site URL** to your Vercel URL
3. Add your Vercel URL to **Redirect URLs**:
   - `https://your-app.vercel.app/auth/callback`
   - `http://localhost:3000/auth/callback` (for local dev)

## Done! 🎉

Your app is live and ready for users!

## Local Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)
