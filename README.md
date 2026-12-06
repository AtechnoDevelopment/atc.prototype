# Ajarn Tutorial Center website

React + Vite + Tailwind CSS (v4). Static site, no backend.

## Run locally
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # outputs dist/
    npm run preview    # preview the built site

## Edit content
- `src/data/site.js` – contact details, menu, stats, programs
- `src/data/resources.json` – add or remove Google Drive folders (title, category, grade, description, url)
- `src/index.css` – brand colors and font (`@theme`)

## Deploy (GitHub Pages)
Push to `main`, then in the repo go to Settings → Pages → Source: GitHub Actions.
