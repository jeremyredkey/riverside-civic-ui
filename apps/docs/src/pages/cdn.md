---
layout: ../layouts/DocLayout.astro
title: CDN usage
description: Host and pin Riverside Civic UI assets from the docs CDN for any framework.
tldr:
  - "Load CSS/JS from <code>/cdn/riverside-civic-ui/latest/</code> (or pin a version)."
  - "Bootstrap/Tailwind: prefer <code>riv-components.min.css</code> after your framework CSS."
  - "Production: pin the versioned path; SRI hashes live in <code>cdn-manifest.json</code>."
nextHref: /templates/starters/
nextLabel: Copy head snippets
---

Riverside Civic UI is **framework-agnostic**: CSS with a `riv-` prefix plus progressive `data-riv-*` JavaScript. Use it from plain HTML, Bootstrap, Tailwind, ASP, Drupal, or any JS framework that can load a stylesheet and script.

## Local docs CDN (this site)

While `pnpm docs:dev` is running, assets are served from this docs app:

| Asset | URL |
| --- | --- |
| Full framework CSS | [`/cdn/riverside-civic-ui/latest/riv.min.css`](/cdn/riverside-civic-ui/latest/riv.min.css) |
| Components only (coexistence) | [`/cdn/riverside-civic-ui/latest/riv-components.min.css`](/cdn/riverside-civic-ui/latest/riv-components.min.css) |
| Browser JS (IIFE) | [`/cdn/riverside-civic-ui/latest/riv.min.js`](/cdn/riverside-civic-ui/latest/riv.min.js) |
| ESM | [`/cdn/riverside-civic-ui/latest/riv.esm.min.js`](/cdn/riverside-civic-ui/latest/riv.esm.min.js) |
| Civic services catalog | [`/cdn/riverside-civic-ui/latest/data/civic-services.json`](/cdn/riverside-civic-ui/latest/data/civic-services.json) |
| Manifest + SRI | [`/cdn/riverside-civic-ui/cdn-manifest.json`](/cdn/riverside-civic-ui/cdn-manifest.json) |

Pin production deploys to a version folder (example: `/cdn/riverside-civic-ui/0.1.0/`). Prefer `latest` only for demos.

## GitHub Pages (free public CDN)

Push to `main` deploys this docs site (and the CDN folder) via GitHub Actions.

After the first successful **Docs** workflow run, your public URLs look like:

```text
https://<owner>.github.io/<repo>/
https://<owner>.github.io/<repo>/cdn/riverside-civic-ui/latest/riv.min.css
https://<owner>.github.io/<repo>/cdn/riverside-civic-ui/latest/riv.min.js
```

Example for this project owner:

```html
<link rel="stylesheet" href="https://jeremyredkey.github.io/riverside-civic-ui/cdn/riverside-civic-ui/latest/riv.min.css" />
<script src="https://jeremyredkey.github.io/riverside-civic-ui/cdn/riverside-civic-ui/latest/riv.min.js" defer></script>
```

Enable **Settings → Pages → Source: GitHub Actions** if the workflow asks for it on first deploy.

### Local preview

```html
<link rel="stylesheet" href="http://127.0.0.1:4321/cdn/riverside-civic-ui/latest/riv.min.css" />
<script src="http://127.0.0.1:4321/cdn/riverside-civic-ui/latest/riv.min.js" defer></script>
```

## Plain HTML / ASP

Use the full bundle when Riv owns the page chrome:

```html
<link rel="stylesheet" href="/cdn/riverside-civic-ui/latest/riv.min.css" />
<!-- … markup with riv-* classes … -->
<script src="/cdn/riverside-civic-ui/latest/riv.min.js" defer></script>
```

## Bootstrap coexistence

Load **Bootstrap first**, then **components-only** Riv CSS (no global reset):

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
<link rel="stylesheet" href="/cdn/riverside-civic-ui/latest/riv-components.min.css" />
```

Never put `.btn` and `.riv-btn` on the same element. Details: [Bootstrap 3 coexistence](/integration/bootstrap-3/).

## Tailwind coexistence

Use Tailwind for layout utilities; load Riv components for civic UI. Do not `@apply` Tailwind onto the same nodes that use `riv-*` patterns.

```html
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="/cdn/riverside-civic-ui/latest/riv-components.min.css" />
```

See [Tailwind coexistence](/integration/tailwind/).

## npm / Vite / React / Vue / Svelte

Public npm publish waits on a license decision (`LICENSE-DECISION.md`). Until then, consume from this monorepo:

```bash
# In another package in this workspace
pnpm add @riverside/civic-ui@workspace:*

# Or from a sibling project via file path
pnpm add /path/to/Next-Gen\ Pear\ Design\ Framework/packages/core
```

```js
import '@riverside/civic-ui/css';
import { Accordion, Dialog, CivicServices } from '@riverside/civic-ui';
import catalog from '@riverside/civic-ui/data/civic-services.json';
```

Or skip the bundler and load the CDN URLs in `index.html`.

## Drupal

Point a library at the same files (CDN path or a copy under `/libraries/riverside-civic-ui/`):

```yml
riverside_civic_ui:
  css:
    theme:
      /cdn/riverside-civic-ui/0.1.0/riv-components.min.css: {}
  js:
    /cdn/riverside-civic-ui/0.1.0/riv.min.js: { minified: true, preprocess: false }
```

## Refresh the CDN folder

```bash
pnpm --filter @riverside/civic-ui build   # rebuilds dist + syncs CDN
# or
pnpm cdn:sync                             # sync existing dist only
```

Manifest integrity hashes are regenerated on every sync—record them in your deploy docs for Subresource Integrity.
