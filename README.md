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
- `src/data/enroll.js` – enrollment form destination, payment QR and GCash details
- `src/index.css` – brand colors and font (`@theme`)

## Enrollment form
`/#/enroll` is a full form that emails submissions to ATC. See `ENROLL.md` for
activation, the payment QR, and the thank-you page.

## Deploy (GitHub Pages)
Push to `main`, then in the repo go to Settings → Pages → Source: GitHub Actions.
