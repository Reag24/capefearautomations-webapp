# Cape Fear Automations 🦞

A Next.js web app with Supabase authentication.

## Features

- ✅ Email/Password Authentication
- ✅ Email Verification Required
- ✅ Protected Dashboard
- ✅ Built with Next.js 14 + TypeScript
- ✅ Styled with Tailwind CSS
- ✅ Ready to deploy to Vercel

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Supabase Setup

### Enable Email Confirmation (Already done if you have it enabled)

1. Go to Supabase Dashboard > Authentication > Settings
2. Make sure "Enable email confirmations" is ON
3. Set your Site URL to your production URL (or `http://localhost:3000` for dev)

### Manual User Approval (Optional)

To require manual approval for new users:

1. Go to Supabase Dashboard > Authentication > Settings
2. Scroll to "Email Auth"
3. Enable "Require email confirmation"
4. After a user signs up and confirms their email, they'll still need approval
5. To approve: Go to Authentication > Users, find the user, and toggle their status

## Deploy to Vercel

1. Push this repo to GitHub
2. Connect to Vercel
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy!

## Built by Clawd Bot 🦞

Created for Reagan @ Cape Fear Automations
