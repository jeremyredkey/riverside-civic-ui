---
layout: ../../layouts/DocLayout.astro
title: Layout
description: Layout primitives and page composition for Riverside Civic UI.
tldr:
  - "Follow <strong>Layout</strong> tokens/rules — don’t hard-code one-off styles."
  - "Prefer existing utilities and components over custom CSS."
  - "When unsure, check the <a href=\"/showcase/\">showcase</a>."
nextHref: /showcase/
nextLabel: See it live
---

Compose pages with a short list of named patterns—not per-pixel utilities.

## Start here

1. [Build pages](/foundations/build-pages/) — the 12 classes you will use most
2. [Grid & columns](/foundations/grid/) — `riv-cols` first, 12-column when needed

## Primitives

| Class | Use |
| --- | --- |
| `riv-container` | Constrained page width |
| `riv-section` | Vertical section rhythm |
| `riv-stack` / `--tight` / `--loose` | Vertical gaps between siblings |
| `riv-cluster` | Wrapped horizontal group |
| `riv-equal` | Equal flex children |
| `riv-sidebar-layout` | Main + aside |
| `riv-editorial-split` | Two editorial columns |
| `riv-feature-mosaic` | Service feature tiles |
| `riv-content-band` | Focused reading band |

Required navigation and identification stay predictable across departments—do not invent department-specific chrome.
