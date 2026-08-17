---
layout: ../../layouts/DocLayout.astro
title: Service finder
description: Progressive list of City services with optional search and department, action, or provider scope.
tldr:
  - "<strong>Service finder</strong> is a labeled search field plus a list of links — not cards, not a combobox."
  - "Copy the catalog HTML. Links work without <code>riv.min.js</code>."
  - "JS filters the existing list and announces the count with <code>aria-live</code>."
nextHref: /integration/civic-services/
nextLabel: Civic services architecture
---

## Use when

- Residents need to find a City service and follow it to the system that completes the task.
- A department page should show only that department’s services.

## Avoid when

- You need a full APG combobox (not shipping).
- You would scrape or submit to 311 / CRM from this page.
- A single verified link is enough — use a [button](/components/buttons/) or [list group](/components/catalog/).

## Keyboard interaction

| Key | Action |
| --- | --- |
| Tab | Move between the search field and service links |
| Shift+Tab | Move to the previous focusable control |
| Typing | Filters the list (with JavaScript) |
| Escape | Clears the search field (with JavaScript) |
| Enter | Activates the focused link, or applies the current filter if the search form is submitted |

## Accessibility notes

- Prefer native HTML. This pattern is a search field and a list, not `role="combobox"`.
- Provide visible focus (≥ 3px effective ring).
- Keep the label visible; do not replace it with a placeholder.
- Announce result counts with `aria-live="polite"`.
- Test with keyboard, zoom, and reduced motion.

## Drupal

Paste body-only markup from `examples/drupal/civic-services.html` after the Riverside Civic UI library is attached. Do not import Bootstrap, jQuery, or sitewide theme assets in the body field.

## Status

Stable — see the [component status matrix](/components/). Architecture and providers: [Civic services](/integration/civic-services/).

## Markup

```html
<section class="riv-services" data-riv-services aria-labelledby="riv-services-heading">
  <h2 class="riv-h2" id="riv-services-heading">Find a City service</h2>
  <form class="riv-service-search" role="search" method="get" action="" data-riv-service-search>
    <div class="riv-field">
      <label class="riv-label" for="riv-service-q">Search services</label>
      <input class="riv-search" id="riv-service-q" name="q" type="search" autocomplete="off" data-riv-service-query />
    </div>
  </form>
  <p class="riv-services-status" data-riv-service-status aria-live="polite"></p>
  <ul class="riv-services-list" data-riv-service-list>
    <li
      class="riv-services-item"
      data-riv-service-id="pw-report-graffiti"
      data-riv-department="public-works"
      data-riv-action="report"
      data-riv-provider="311"
      data-riv-keywords="graffiti vandalism"
    >
      <a class="riv-services-link" href="https://crmweb.riversideca.gov/">Report graffiti</a>
      <p class="riv-services-summary">Request graffiti removal from City property.</p>
      <p class="riv-services-meta">Public Works · report</p>
    </li>
  </ul>
  <p class="riv-services-empty" data-riv-service-empty hidden>No matching services. Try a different search.</p>
</section>
```

## JavaScript API

IIFE global: `RiversideCivicUI`. Auto-init on `[data-riv-services]`.

```js
import { CivicServices, createServicesFinder } from '@riverside/civic-ui';

const router = new CivicServices(catalog);
router.get('pw-report-graffiti');
router.find('graffiti');
router.filter({ department: 'public-works', action: 'report', provider: '311' });
```

`catalog` is `@riverside/civic-ui/data/civic-services.json` (or the same file on the CDN). The finder does **not** bundle that JSON into `riv.min.js`.
