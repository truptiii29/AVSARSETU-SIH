# AvsarSetu — AI-powered internship portal

This is a cleaned, upload-ready copy of the AvsarSetu project (Smart India Hackathon 2025).

Contents (high level)
- Frontend: `src/` (React + Vite + Tailwind)
- Backend: `server.mjs`, `routes/`, `models/`
- AI helper: `recommendation_model.py`, `avsarsetu_model.joblib`
- Configs: `package.json`, `vite.config.ts`, `Block.env` (reference)

Quick start (local)
1. Install dependencies:
   npm install
2. Start backend:
   node server.mjs
3. Start frontend in another terminal:
   npm run dev

Notes
- Copy `.env.example` to `.env` and fill in your MongoDB URI, JWT secret, and other secrets before running.
- This folder excludes `node_modules/` and git metadata; it's ready for direct upload to GitHub as a single folder.

If you want me to prepare a GitHub-friendly commit history and push this folder to a repo (programmatically), provide a GitHub Personal Access Token (PAT) with repo scope and I can upload the files for you.
