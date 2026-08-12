---
layout: ../../layouts/DocLayout.astro
title: Accordion
description: Accordion component for Riverside Civic UI
tldr:
  - "<strong>Accordion</strong> needs <code>riv.min.js</code> (look for <code>data-riv-*</code>)."
  - "Copy the catalog HTML — don’t rebuild interaction yourself."
  - "Keyboard behavior is documented below; keep it intact."
nextHref: /components/catalog/
nextLabel: Copy from catalog
---

## Use when

- Residents need a clear, predictable accordion pattern on City of Riverside websites.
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

## Markup

```html
<div data-riv-accordion>
  <h3>
    <button type="button" data-riv-accordion-trigger aria-expanded="false" aria-controls="faq-hours">
      What are City Hall hours?
    </button>
  </h3>
  <div id="faq-hours" hidden>
    <p>City Hall is open Monday through Friday, 8 a.m. to 5 p.m.</p>
  </div>
</div>
```

