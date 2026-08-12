---
layout: ../../layouts/DocLayout.astro
title: Tailwind coexistence
description: Use Riverside Civic UI components alongside Tailwind CSS.
tldr:
  - "Tailwind for layout utilities; Riv for civic components."
  - "Load <code>riv-components.min.css</code> after Tailwind (or after your built CSS)."
  - "Do not mix Tailwind @apply onto the same elements that use riv-* patterns."
nextHref: /cdn/
nextLabel: CDN URLs
---

Riverside Civic UI does not depend on Tailwind. Use both on the same page when Tailwind owns spacing/layout utilities and Riv owns branded civic components (`riv-btn`, `riv-alert`, tabs, etc.).

## Recipe

1. Load Tailwind (CDN for demos, or your built CSS in production).
2. Load **`riv-components.min.css`** (components only — avoids Riv’s base reset fighting Tailwind Preflight).
3. Optionally load `riv.min.js` for interactive `data-riv-*` widgets.

```html
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="/cdn/riverside-civic-ui/latest/riv-components.min.css" />
<script src="/cdn/riverside-civic-ui/latest/riv.min.js" defer></script>
```

## Do / don’t

| Do | Don’t |
| --- | --- |
| Use Tailwind classes on wrappers (`flex`, `grid`, `max-w-*`, `p-*`) | Restyle `.riv-btn` with `@apply` / conflicting utilities |
| Use `riv-*` for buttons, alerts, forms, civic chrome | Put Tailwind button styles and `.riv-btn` on the same node |
| Keep focus and contrast from Riv components | Override Riv focus rings without an accessible replacement |

## Example

See `examples/tailwind-compatibility/index.html` in the monorepo, or open the [CDN starter](/cdn/) and paste Riv catalog snippets into a Tailwind layout.

## Tokens later

Mapping all `--riv-*` tokens into `tailwind.config` is optional and out of scope for the default coexistence path. Prefer Riv components for City brand UI; use Tailwind for page structure.
