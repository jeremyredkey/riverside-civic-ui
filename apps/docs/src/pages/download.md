---
layout: ../layouts/DocLayout.astro
title: Download
description: Built CSS and JS artifacts for Riverside Civic UI.
tldr:
  - "Prefer the <a href=\"/cdn/\">docs CDN</a> for any project."
  - "Build also writes <code>packages/core/dist</code> and syncs <code>public/cdn/</code>."
  - "Bootstrap/Tailwind → <code>riv-components.min.css</code>; full pages → <code>riv.min.css</code>."
nextHref: /cdn/
nextLabel: CDN usage
---

## Hosted CDN (recommended)

After `pnpm docs:dev` or `pnpm cdn:sync`, assets are available at:

- [`/cdn/riverside-civic-ui/latest/`](/cdn/riverside-civic-ui/latest/riv.min.css)
- [`/cdn/riverside-civic-ui/0.1.0/`](/cdn/riverside-civic-ui/0.1.0/riv.min.css) (pin in production)
- [`cdn-manifest.json`](/cdn/riverside-civic-ui/cdn-manifest.json) (SRI hashes)

## Package dist

Build artifacts are also published from `packages/core/dist` after `pnpm --filter @riverside/civic-ui build` (that command syncs the CDN folder too).

| File | Description |
| --- | --- |
| `riv.min.css` | Complete framework CSS |
| `riv-components.min.css` | Components only (Bootstrap / Tailwind coexistence) |
| `riv.min.js` | IIFE browser bundle |
| `riv.esm.min.js` | ESM bundle |
| `scss/` | Sass entry points (npm / file install) |

License selection pending — see `LICENSE-DECISION.md` before public npm distribution.
