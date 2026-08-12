---
layout: ../../layouts/DocLayout.astro
title: Accessibility
description: Accessibility non-negotiables for Riverside Civic UI.
tldr:
  - "Target <strong>WCAG 2.2 AA</strong> — non-negotiable for release."
  - "Skip link, visible focus, keyboard access, labeled forms."
  - "Honor <code>prefers-reduced-motion</code> and forced-colors."
nextHref: /standards/design-review-checklist/
nextLabel: Review checklist
---

Riverside Civic UI targets **WCAG 2.2 Level AA** as a release gate. See repository `ACCESSIBILITY.md` for the full standard.

## Non-negotiables

- Semantic landmarks and one `h1` per page
- Skip links on every template and docs page
- Visible focus (≥ 3px effective ring)
- Full keyboard operation without traps
- Form labels, hints, and error summaries
- `prefers-reduced-motion`, forced-colors, and reduced-transparency fallbacks

Every interactive component documents a keyboard table and ships automated Playwright coverage where behavior is scripted.
