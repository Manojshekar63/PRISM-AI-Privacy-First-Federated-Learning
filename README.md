# PRISM-AI: Privacy-First Federated Learning for Healthcare

This repository contains the frontend for PRISM-AI — a demo app for privacy-first federated learning in healthcare.

## How to run locally

Prerequisites:
- Node.js (recommended LTS) and npm installed. If you use nvm you can install Node via nvm.

Quick start (run from the repository root):

```powershell
# install dependencies
npm install

# start dev server (Vite)
npm run dev

# build for production
npm run build

# preview production build
npm run preview
```

Open the dev server in your browser. The configured dev port is 8080 (see `vite.config.ts`) unless overridden.

## Editing the project

- Use your preferred IDE (VS Code, WebStorm, etc.).
- Edit files in `src/` and commit changes to your repo.
- You can also use GitHub Codespaces to edit in the cloud.

## What technologies are used

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## Deployment

Build the app with `npm run build` and deploy the `dist/` output to your static hosting provider (Netlify, Vercel, GitHub Pages, or any static file server).

## Notes
- Removed any project-specific references to external editing platforms.
- If you see references to third-party tooling or images that you don't want, search the repo for those URLs and update as needed.
