---
layout: ../../layouts/DocLayout.astro
title: Liquid Civic
description: Glass and translucency guidelines for Riverside Civic UI
tldr:
  - "Follow <strong>Liquid Civic</strong> tokens/rules — don’t hard-code one-off styles."
  - "Prefer existing utilities and components over custom CSS."
  - "When unsure, check the <a href=\"/showcase/\">showcase</a>."
nextHref: /showcase/
nextLabel: See it live
---

Liquid Civic is the original visual language for restrained glass and river-inspired layering.

## Approved uses

Sticky navigation, utility bars, section navigation, compact overlays, dialog chrome, selected controls, special feature surfaces, and transitional layers between major sections.

## Requirements

- Opaque high-contrast fallback for every glass surface
- `@supports` for `backdrop-filter`
- `prefers-reduced-transparency` and `.riv-reduce-transparency`
- Forced-colors / Windows High Contrast usability
- Never depend on blur alone to separate text from background
- No expensive full-page backdrop filters
- No glass behind dense body copy without a solid fallback

## Example

```html
<header class="riv-header riv-glass">...</header>
```
