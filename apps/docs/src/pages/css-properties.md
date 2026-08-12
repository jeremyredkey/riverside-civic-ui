---
layout: ../layouts/DocLayout.astro
title: CSS custom properties
description: CSS custom properties for Riverside Civic UI.
tldr:
  - "Prefer <code>--riv-*</code> tokens over hard-coded values."
  - "Don’t invent new tokens per department."
  - "See color/typography foundations for meaning."
nextHref: /foundations/color/
nextLabel: Color tokens
---

Runtime theming uses the `--riv-` namespace:

| Token | Purpose |
| --- | --- |
| `--riv-color-primary` | City primary brand |
| `--riv-color-accent` | Approved accent |
| `--riv-font-heading` | Lato stack |
| `--riv-font-body` | Open Sans stack |
| `--riv-focus-ring-width` | Keyboard focus visibility |

Set tokens on `:root` or scoped containers—never replace with hard-coded hex in department CSS.
