import { defineConfig } from 'astro/config';

// Static build. Cloudflare Workers serves ./dist as static assets.
export default defineConfig({
  // site: 'https://YOUR-DOMAIN', // set once the lab has a domain
  output: 'static',
});
