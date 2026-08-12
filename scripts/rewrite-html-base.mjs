/**
 * Rewrite root-absolute href/src in built docs HTML so GitHub Pages project bases work.
 * Only runs when BASE_PATH is set and not "/".
 *
 * Example: href="/cdn/..." → href="/riverside-civic-ui/cdn/..."
 */
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

function normalizeBase(raw) {
  if (!raw || raw === '/') return '/';
  let base = raw.startsWith('/') ? raw : `/${raw}`;
  if (!base.endsWith('/')) base += '/';
  return base;
}

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, out);
    else if (name.endsWith('.html')) out.push(path);
  }
  return out;
}

function rewriteHtml(html, base) {
  const prefix = base.replace(/\/$/, ''); // /repo
  // Only rewrite root-absolute paths that are not already base-prefixed
  // (Astro already prefixes hashed assets under base).
  const re = new RegExp(`\\b(href|src)="/(?!/|${prefix.slice(1)}/)`, 'g');
  return html.replace(re, `$1="${prefix}/`);
}

const base = normalizeBase(process.env.BASE_PATH || '/');
if (base === '/') {
  console.log('[rewrite-html-base] BASE_PATH=/ — skip');
  process.exit(0);
}

const dist = join(process.cwd(), 'apps/docs/dist');
const files = walk(dist);
let count = 0;
for (const file of files) {
  const before = readFileSync(file, 'utf8');
  const after = rewriteHtml(before, base);
  if (after !== before) {
    writeFileSync(file, after);
    count += 1;
  }
}
console.log(`[rewrite-html-base] Rewrote ${count}/${files.length} HTML files for base ${base}`);
