# Granth Web (HTML/CSS/JS)

Standalone web version of the Granth user app (ग्रंथ प्रबंधन), written in plain HTML, CSS and JavaScript. No framework and no Flutter runtime.

## Run locally

```bash
python3 -m http.server 8765
```

Then open http://127.0.0.1:8765/. The service worker registers on localhost and HTTPS.

## What is inside

- `index.html`, `css/app.css`, `js/app.js`, `js/india.js`: the app shell, screens and logic
- `sw.js`: cache-first service worker with background refresh for repeat opens
- `data/*.json`: bundled catalog fallback (topics, granths, pramans, config, content)
- `highlighter/`: Highlight PDF tool
- `about/`, `privacy/`, `terms/`, `open/`: static pages
- `assets/`, `icons/`: fonts, logo, covers, counter images and audio

## Backend

Live data comes from `https://granth-admin.vedpuran8090.workers.dev`. After Google sign-in, admin messages are shown on the main screen (`GET /user/messages`). The app update prompt reads `GET /app-update`.

## Deploy

Any static host works (GitHub Pages, Firebase Hosting, Cloudflare Pages). Serve the repository root as is.
