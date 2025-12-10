# AV Fellows Dashboard

A React-based dashboard for managing the Alumni Ventures Fellows Program.

## Features

- **Three User Roles**: Fellow, iTeam Sponsor, Captain
- **Project Management**: Submit, track, and complete projects
- **Learning Curriculum**: 5 modules covering VC fundamentals and the AVG model
- **Workload Balancing**: Visual tools for Captains to manage Fellow assignments
- **Admin Mode**: Upload learning content, manage project templates

## Quick Start (Local Development)

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Deploy to Netlify

### Option 1: Drag & Drop (Easiest)

1. Run `npm install && npm run build` locally
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag the `dist` folder to the upload area
4. Done! You'll get a live URL immediately

### Option 2: Connect GitHub Repository

1. Push this project to a GitHub repository
2. Log in to [Netlify](https://app.netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Select your GitHub repository
5. Build settings are auto-detected from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

### Option 3: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy (creates new site)
netlify deploy --prod

# Or link to existing site first
netlify link
netlify deploy --prod
```

## Project Structure

```
av-fellows-dashboard/
├── index.html           # Entry HTML
├── netlify.toml         # Netlify config
├── package.json         # Dependencies
├── vite.config.js       # Vite bundler config
├── public/
│   └── favicon.svg      # Site icon
└── src/
    ├── main.jsx         # React entry point
    └── FellowsDashboard.jsx  # Main component
```

## Environment

- Node.js 18+ recommended
- React 18
- Vite 4
- Lucide React for icons

## User Roles

### Fellow View
- My Active Projects & My Learning Opportunities
- Browse available work and express interest
- Track learning progress through curriculum
- Fellows Directory

### iTeam Sponsor View
- Submit project requests
- Track project pipeline (Kanban view)
- Give feedback on completed work
- Browse Fellows

### Captain View
- Program overview with key metrics
- Manage all projects and Fellows
- Workload balancing tools
- Admin mode for content management

## License

Proprietary - Alumni Ventures
