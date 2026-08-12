---
layout: ../../layouts/DocLayout.astro
title: Buttons
description: Buttons component for Riverside Civic UI
tldr:
  - "Use <strong>Buttons</strong> from the catalog — HTML + CSS only."
  - "Don’t invent a department-only variation."
  - "Skim <em>Use when</em> / <em>Avoid when</em>, then copy markup."
nextHref: /components/catalog/
nextLabel: Copy from catalog
---

## Use when

- Residents need a clear, predictable buttons pattern on City of Riverside websites.
- An approved Riverside Civic UI solution already exists for the task.

## Avoid when

- A simpler native HTML control meets the need without custom behavior.
- You would fork this component into a department-only variation (propose shared improvements instead).

## Keyboard interaction

| Key | Action |
| --- | --- |
| Tab | Move focus to the next focusable control |
| Shift+Tab | Move focus to the previous focusable control |
| Enter / Space | Activate buttons, links, and disclosure triggers |
| Escape | Close dialogs, menus, and drawers where documented |
| Arrow keys | Move between related controls (accordion, tabs, menus) where documented |

## Accessibility notes

- Prefer native HTML elements before ARIA.
- Provide visible focus (≥ 3px effective ring).
- Do not rely on color alone for state.
- Keep labels persistent; placeholders never replace labels.
- Test with keyboard, zoom, and reduced motion.

## Drupal

Paste body-only markup into a Drupal source field after the Riverside Civic UI library is attached. Do not import Bootstrap, jQuery, or sitewide theme assets in the body field.

## Status

Stable — see the [component status matrix](/components/).

## Variants

- `riv-btn--primary` — Gold background, Navy text (never Gold text on white)
- `riv-btn--secondary` — Navy background, white text
- `riv-btn--outline`, `riv-btn--quiet`, `riv-btn--danger`, `riv-btn--icon`

```html
<button type="button" class="riv-btn riv-btn--primary">Pay utility bill</button>
<a class="riv-btn riv-btn--secondary" href="/permits/">Start a permit application</a>
```

