# BuyerForeSight — User Directory Dashboard

A production-ready React dashboard for the BuyerForeSight Frontend Engineer Assessment.

## Tech Stack
- React 18 + Vite, React Router v6, CSS Modules

## Features
- Dashboard table: Name, Email, Phone, Company
- Real-time search by name or email
- Sort ascending/descending by Name or Company
- User Detail page with full profile info
- Skeleton loading, error handling, 404 page
- Fully responsive, accessible (ARIA, keyboard nav)

## Local Development
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build → dist/
npm run preview    # preview build
```

## Deployment Options

### Netlify (Recommended)
1. Push to GitHub
2. Netlify → New site → Import from Git
3. Build: `npm run build` | Publish: `dist`
4. Deploy — `public/_redirects` handles SPA routing

### Vercel
1. Push to GitHub
2. Vercel → New Project → Import → Deploy
3. `vercel.json` handles SPA rewrites automatically

### Docker + Nginx
```bash
docker build -t buyersforesight .
docker run -p 8080:80 buyersforesight
# http://localhost:8080
```

### GitHub Pages
```bash
npm install --save-dev gh-pages
# Add to package.json: "deploy": "gh-pages -d dist"
# Set vite.config.js base: '/<REPO_NAME>/'
npm run build && npm run deploy
```

### GitHub Actions (Auto CI/CD)
Add secrets: NETLIFY_AUTH_TOKEN, NETLIFY_SITE_ID → push to main → auto-deploys.
