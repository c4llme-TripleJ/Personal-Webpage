# Workbench v0.0.2 (alpha)

A static personal site: creative space, games, and school learning progress.
No build step. Everything is served from `public/` by Cloudflare Workers static assets.

## Edit your content
All sample content lives in `public/js/data.js`: creative pieces, games, subjects, units, notes and the learning log. Put the newest entries first. To rename the site, change "Workbench" in the header and `<title>` of each page.

## Run locally
    npm install
    npm run dev          # http://localhost:8787
Or with no install: `cd public && python3 -m http.server 8000`

## Deploy
1. Push this folder to a GitHub repo.
2. Cloudflare dashboard, Workers & Pages, Create, Import a repository.
3. Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
4. The Worker name in the dashboard must match `name` in `wrangler.jsonc`.

Or deploy from your machine: `npx wrangler login`, then `npm run deploy`.

## Add things
- New subject: add an object to `subjects` in data.js. Its page appears at `/learning/subject/?id=<id>`.
- New game: add an object to `games` in data.js. Status is `playing`, `finished` or `wishlist`; rating (1 to 5) is optional.
- Colors: each section has a pair set in `css/style.css` (`[data-theme=...]`): creative is orange and black, games is purple and red, learning is blue and yellow.

## Posts
Posts are Markdown files in `posts/`, one per post, each starting with front matter:

    ---
    title: My post
    section: games        # creative, games or learning
    date: 2026-12-06
    ---

The build step (`npm run build`) turns them into `public/posts.json` and `public/posts/*.md`, so Cloudflare must run it before deploying. Write posts at `/write/`, then use "Open on GitHub" to commit the file (set `repo` in `public/js/data.js` first). Anyone can open `/write/`, but only people with write access to your repo can publish.
