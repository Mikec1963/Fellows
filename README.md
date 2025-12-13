# AV Fellows Dashboard

A full-stack React dashboard for managing the Alumni Ventures Fellows Program.

## Tech Stack

- **Frontend:** React 18 + Vite
- **Database:** Supabase (PostgreSQL)
- **AI Assistant:** Claude API (Anthropic)
- **Email:** SendGrid
- **Hosting:** Netlify (with serverless functions)

## Features

- **Three User Roles:** Fellow, AV Team, Captains
- **Password Protection:** AV and Captains views secured
- **Project Management:** Submit, assign, track, and complete projects
- **Learning Curriculum:** 5 modules covering VC fundamentals
- **AI Assistant:** Claude-powered research and writing help
- **Email Notifications:** Automated project and feedback alerts
- **Fellow Profiles:** Editable profiles with skills and interests
- **Workload Balancing:** Visual tools for Captains

## Quick Start

See **[DEPLOYMENT.md](DEPLOYMENT.md)** for full setup instructions.

### Prerequisites
- Node.js 18+
- Supabase account
- Anthropic (Claude) API key
- SendGrid account
- Netlify account

### Local Development

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
# Edit .env.local with your keys

# Start dev server
npm run dev
```

### Deploy to Netlify

1. Push to GitHub
2. Connect repo to Netlify
3. Add environment variables
4. Deploy!

## Project Structure

```
av-fellows-dashboard/
├── src/
│   ├── main.jsx              # React entry
│   ├── FellowsDashboard.jsx  # Main component
│   └── lib/
│       ├── supabase.js       # Database client
│       ├── claude.js         # AI assistant
│       └── email.js          # Email functions
├── netlify/
│   └── functions/
│       ├── claude.js         # Claude API proxy
│       └── send-email.js     # SendGrid proxy
├── supabase/
│   └── schema.sql            # Database schema
├── public/
│   └── favicon.svg
├── .env.example              # Environment template
├── DEPLOYMENT.md             # Full deployment guide
├── BUILD_NOTES_V2.md         # Feature specifications
└── netlify.toml              # Netlify config
```

## Environment Variables

### Frontend (exposed)
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_APP_URL`

### Server-side (secret)
- `CLAUDE_API_KEY`
- `SENDGRID_API_KEY`
- `FROM_EMAIL`

## License

Proprietary - Alumni Ventures
