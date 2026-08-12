---
layout: ../../layouts/DocLayout.astro
title: Cards (restricted)
description: Cards are restricted in Riverside Civic UI
tldr:
  - "Use the approved <strong>Cards (restricted)</strong> pattern — don’t invent a department-only version."
  - "Copy HTML from the <a href=\"/components/catalog/\">catalog</a> when you can."
  - "Add <code>riv.min.js</code> only for interactive <code>data-riv-*</code> patterns."
nextHref: /components/catalog/
nextLabel: Copy from catalog
---

Riverside Civic UI is **not** a card-heavy framework.

## Use when

- A self-contained grouped interactive object genuinely requires a bounded container (rare).

## Avoid when

- Presenting service indexes, news, events, notices, or department content — prefer listings, editorial splits, content bands, and feature mosaics instead.

Informational containers must not lift, float, scale, or gain dramatic shadows on hover. Non-clickable components must not appear interactive.
