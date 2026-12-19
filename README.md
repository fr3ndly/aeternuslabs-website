# Aeternus website

Site for Aeternus, an independent research lab. Built with [Astro](https://astro.build) as a static site and deployed to **Cloudflare Workers** (static assets only).

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
```

## Publish a lab note

1. Copy `src/content/notes/_template.md` to a new file, e.g. `src/content/notes/agent-drift.md`. The file name becomes the URL: `/notes/agent-drift/`.
2. Fill in the header (title, date, area, summary) and write the note in Markdown below it.
3. Set `draft: false` (or delete that line).
4. Commit and push to `main`. Cloudflare rebuilds and the note appears on its own page and in the homepage's Lab notes list.

The Lab notes section and the Notes menu link only show once at least one published note exists.

## Project layout

```
public/favicon.svg          hexagon mark (browser tab)
public/brand/               logo and mark as SVG, white and black
src/layouts/Base.astro      header, footer, fonts, page head
src/pages/index.astro       home page
src/pages/notes/[slug].astro  lab note page template
src/content/notes/          lab notes, one Markdown file each
src/content.config.ts       note fields (title, date, area, summary, draft)
src/styles/global.css       shared styles and note typography
wrangler.jsonc              Cloudflare Workers config
```

## Deploy (Cloudflare Workers + GitHub)

1. Cloudflare dashboard → **Workers & Pages → Create → Import a repository** → pick this repo.
2. Build command: `npm run build` · Deploy command: `npx wrangler deploy`.
3. Add a custom domain under the Worker's **Domains & Routes** when there is one.

Every push to `main` redeploys.
