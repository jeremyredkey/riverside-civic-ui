import { defineConfig } from 'astro/config';

/** Normalize Astro `base` for GitHub Pages project sites (`/repo/`). */
function normalizeBase(raw) {
  if (!raw || raw === '/') return '/';
  let base = raw.startsWith('/') ? raw : `/${raw}`;
  if (!base.endsWith('/')) base += '/';
  return base;
}

const base = normalizeBase(process.env.BASE_PATH || '/');
const site = process.env.SITE_URL || 'https://jeremyredkey.github.io';

export default defineConfig({
  site,
  base,
  output: 'static',
  build: {
    format: 'directory',
  },
  telemetry: false,
});
