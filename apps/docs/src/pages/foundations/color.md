---
layout: ../../layouts/DocLayout.astro
title: Color
description: Riverside brand colors, semantic tokens, and contrast rules
tldr:
  - "Follow <strong>Color</strong> tokens/rules — don’t hard-code one-off styles."
  - "Prefer existing utilities and components over custom CSS."
  - "When unsure, check the <a href=\"/showcase/\">showcase</a>."
nextHref: /showcase/
nextLabel: See it live
---

## Brand colors

| Name | Hex | Role |
| --- | --- | --- |
| Riverside Navy | `#002856` | Primary brand |
| Riverside Gold | `#ECAA00` | Accent and primary CTA surface |
| Riverside Teal | `#007582` | Secondary accent |
| Riverside Dark Teal | `#005870` | Dark teal surfaces |

## Non-negotiable rules

- **Never** use Riverside Gold as normal-sized text on white.
- Prefer Riverside Navy text on Gold.
- Use white on Navy or approved dark Teal only after contrast verification.
- Do not rely on color alone to communicate state.

## Semantic tokens

CSS custom properties use the `--riv-` prefix, including text, background, border, link, focus, success, warning, danger, information, and disabled states.

Automated contrast tests in `packages/core` verify documented pairings against WCAG 2.2 AA.
