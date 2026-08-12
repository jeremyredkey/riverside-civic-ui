---
layout: ../../layouts/DocLayout.astro
title: Build pages
description: Memorable, low-class patterns for Riverside Civic UI page composition.
tldr:
  - "Follow <strong>Build pages</strong> tokens/rules — don’t hard-code one-off styles."
  - "Prefer existing utilities and components over custom CSS."
  - "When unsure, check the <a href=\"/showcase/\">showcase</a>."
nextHref: /showcase/
nextLabel: See it live
---

Riverside Civic UI is meant to feel closer to a small set of **named patterns** than to Tailwind or Bootstrap utility soup. Prefer one layout class and semantic components over stacking column numbers.

## The 12 classes you will use most

| Class | Job |
| --- | --- |
| `riv-container` | Page width |
| `riv-section` | Vertical section padding |
| `riv-stack` | Vertical rhythm between children |
| `riv-cols` / `riv-cols--2\|3\|4` | Responsive columns (preferred grid) |
| `riv-span-2` / `riv-span-full` | Span tracks inside `riv-cols` |
| `riv-panel` | Contained content block |
| `riv-prose` | Long-form reading measure |
| `riv-btn riv-btn--primary` | Primary action |
| `riv-btn riv-btn--outline` | Secondary action |
| `riv-actions` | Button/link row |
| `riv-list-group` | Linked service list |
| `riv-alert` | Status / validation feedback |

Still available when you need precision: `riv-grid` + `riv-col-*` (12-column). Prefer `riv-cols` for new work.

## Minimal page skeleton

```html
<main class="riv-page">
  <header class="riv-hero">
    <div class="riv-container">
      <p class="riv-eyebrow">City of Riverside</p>
      <h1 class="riv-hero__title">Pay your utility bill</h1>
      <p class="riv-lead">Clear steps, accessible forms, one City experience.</p>
      <div class="riv-actions">
        <a class="riv-btn riv-btn--primary" href="#pay">Pay now</a>
        <a class="riv-btn riv-btn--outline" href="#help">Get help</a>
      </div>
    </div>
  </header>

  <section class="riv-section">
    <div class="riv-container riv-stack">
      <div class="riv-cols riv-cols--3">
        <div class="riv-panel">…</div>
        <div class="riv-panel">…</div>
        <div class="riv-panel">…</div>
      </div>

      <div class="riv-cols riv-cols--3">
        <article class="riv-panel riv-span-2">
          <h2 class="riv-panel__title">Why this matters</h2>
          <div class="riv-prose">
            <p>Lead with purpose, then the method, then the action.</p>
          </div>
        </article>
        <aside class="riv-panel riv-panel--subtle">Help and hours</aside>
      </div>
    </div>
  </section>
</main>
```

## Column cheatsheet

```html
<!-- Auto responsive: 1 → 2 → 3 -->
<div class="riv-cols">…</div>

<!-- Always two from md up -->
<div class="riv-cols riv-cols--2">…</div>

<!-- Three from lg; featured spans two -->
<div class="riv-cols riv-cols--3">
  <div class="riv-span-2">Featured</div>
  <div>Side</div>
</div>

<!-- Equal flex children without counting tracks -->
<div class="riv-equal">
  <div>A</div><div>B</div><div>C</div>
</div>
```

## Navigation menus

Primary disclosure menus use `data-riv-dropdown`. **Only one menu stays open at a time.** Escape closes; arrows move between items. Keep menus opaque—never glass on primary chrome.

## Next steps

- Live demos: [Showcase → Layout](/showcase/#layout)
- Narrative campaigns: [Civic storytelling](/templates/civic-story/)
- Policy: [Citywide design policy](/standards/citywide-design-policy/)
