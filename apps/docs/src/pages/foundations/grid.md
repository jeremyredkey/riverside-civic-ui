---
layout: ../../layouts/DocLayout.astro
title: Grid & columns
description: Compact riv-cols system and optional 12-column grid for Riverside Civic UI.
tldr:
  - "Follow <strong>Grid & columns</strong> tokens/rules — don’t hard-code one-off styles."
  - "Prefer existing utilities and components over custom CSS."
  - "When unsure, check the <a href=\"/showcase/\">showcase</a>."
nextHref: /showcase/
nextLabel: See it live
---

## Prefer `riv-cols` (few classes)

```html
<div class="riv-cols riv-cols--3">
  <div>One</div>
  <div>Two</div>
  <div>Three</div>
</div>
```

| Class | Behavior |
| --- | --- |
| `riv-cols` | 1 → 2 (md) → 3 (lg) |
| `riv-cols--2` | 1 → 2 (md) |
| `riv-cols--3` | 1 → 2 (md) → 3 (lg) |
| `riv-cols--4` | 1 → 2 (sm) → 4 (lg) |
| `riv-span-2` | Child spans two tracks from md |
| `riv-span-full` | Child spans the full row |
| `riv-equal` | Flex equal children (no track math) |

Breakpoints: 576 (`sm`), 768 (`md`), 992 (`lg`), 1200 (`xl`), 1440 (`2xl`).

## Optional 12-column grid

Use when a design requires exact Bootstrap-like spans:

```html
<div class="riv-grid">
  <div class="riv-col-12 riv-col-md-8">Main</div>
  <div class="riv-col-12 riv-col-md-4">Aside</div>
</div>
```

For day-to-day page building, start with [Build pages](/foundations/build-pages/).
