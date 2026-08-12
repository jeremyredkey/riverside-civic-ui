---
layout: ../layouts/DocLayout.astro
title: Installation
description: Install Riverside Civic UI via CDN, workspace package, or file path
tldr:
  - "Fastest: link CSS/JS from the <a href=\"/cdn/\">docs CDN</a>."
  - "Bundlers: workspace or <code>file:</code> path to <code>packages/core</code>."
  - "Public npm waits on license — see <code>LICENSE-DECISION.md</code>."
nextHref: /getting-started/
nextLabel: 3-step recipe
---

## Option A — CDN (any framework)

Works with plain HTML, Bootstrap, Tailwind, ASP, and SPA shells. See [CDN usage](/cdn/) for coexistence recipes.

```html
<!-- Full Riv page -->
<link rel="stylesheet" href="/cdn/riverside-civic-ui/latest/riv.min.css" />
<script src="/cdn/riverside-civic-ui/latest/riv.min.js" defer></script>

<!-- Or with Bootstrap / Tailwind: components only -->
<link rel="stylesheet" href="/cdn/riverside-civic-ui/latest/riv-components.min.css" />
```

Pin production to `/cdn/riverside-civic-ui/0.1.0/` (or the current version in [`cdn-manifest.json`](/cdn/riverside-civic-ui/cdn-manifest.json)).

## Option B — Workspace / file install

```bash
# Inside this monorepo
pnpm add @riverside/civic-ui@workspace:*

# Outside the monorepo (local path)
pnpm add /absolute/path/to/packages/core
# or
npm install /absolute/path/to/packages/core
```

### Import CSS and JavaScript

```js
import '@riverside/civic-ui/css';
import { Accordion, Dialog, MobileNavigation } from '@riverside/civic-ui';
```

### Individual component imports

```js
import { Accordion } from '@riverside/civic-ui/accordion';
```

### Sass

```scss
@use '@riverside/civic-ui/scss';
```

## Peer expectations

- No React, Vue, Angular, jQuery, Tailwind, or Bootstrap **runtime** dependency — Riv is CSS + progressive JS you can drop into those stacks
- Local Lato and Open Sans WOFF2 fonts ship with the package (SIL OFL)
- License for the package itself must be selected before **public** npm distribution — see `LICENSE-DECISION.md`

## Next

- [Getting started](/getting-started/) — three-step recipe  
- [Project starters](/templates/starters/) — copy-paste HTML shells  
- [Bootstrap](/integration/bootstrap-3/) · [Tailwind](/integration/tailwind/)
