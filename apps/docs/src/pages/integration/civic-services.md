---
layout: ../../layouts/DocLayout.astro
title: Civic services
description: Discover, present, and route residents to City services without replacing 311 or department systems.
tldr:
  - "Civic UI is discovery, presentation, and routing — City systems stay the systems of record."
  - "Department is not the provider. Example: Report graffiti → Public Works → 311 → crmweb.riversideca.gov."
  - "Paste the <a href=\"/components/services/\">service finder</a> list. JavaScript only filters. Links work without JS."
nextHref: /components/services/
nextLabel: Service finder markup
---

## What this is

Riverside Civic Services is a **catalog + router + progressive finder**. Residents search or browse a list and follow a verified destination. Civic UI does **not** replace 311, CRM, utility billing, or permit systems. It does not scrape those systems, invent APIs, or submit requests.

**Resident intent → Civic service → Responsible department → Transaction provider → Destination**

## Department vs provider

| Role | Meaning | Example |
| --- | --- | --- |
| Department | Owns the service | Public Works |
| Provider | System that completes the transaction | `311`, `department`, or `external` |
| Destination | Where the resident goes next | `https://crmweb.riversideca.gov/` |

Do not fork foundations per department. Add or edit a department manifest instead.

## Data model

Source of truth lives in `@riverside/civic-ui`:

- Schema: `packages/core/src/services/schema/civic-service.schema.json`
- Actions: `packages/core/src/services/actions.json` — apply, pay, report, request, register, find, learn, contact
- Providers: `packages/core/src/services/providers.json`
- Departments: `packages/core/src/services/departments.json` plus `departments/*.json` manifests

`pnpm --filter @riverside/civic-ui build` validates manifests, rejects duplicate ids and unknown department/provider refs, drops unpublished records, and writes a deterministic catalog to:

- Package: `@riverside/civic-ui/data/civic-services.json`
- CDN: `/cdn/riverside-civic-ui/latest/data/civic-services.json`

## Providers

| Provider | Use | Destination today |
| --- | --- | --- |
| `311` | Report / request that belongs in 311 | `https://crmweb.riversideca.gov/` |
| `department` | Department website or verified department path | Department `destination` |
| `external` | Specialized City or partner system | Verified URL only (example: Riverside Public Utilities) |

311 info page (not the CRM): `https://www.riversideca.gov/311`.

**311 / CRM guidance:** Civic UI opens the portal home. Category IDs, query parameters, deep-links, and APIs are **not assumed**. Confirm those with the CRM owner before adding them to a destination.

## Static / CDN

```html
<link rel="stylesheet" href="/cdn/riverside-civic-ui/latest/riv.min.css" />
<!-- paste the service finder list from the catalog -->
<script src="/cdn/riverside-civic-ui/latest/riv.min.js" defer></script>
```

Optional catalog fetch (only when the list is empty):

```html
<section class="riv-services" data-riv-services data-riv-src="/cdn/riverside-civic-ui/latest/data/civic-services.json">
```

Prefer a **server-rendered list**. `data-riv-src` is a progressive fallback, not a replacement for links in HTML.

Pin production to `/cdn/riverside-civic-ui/0.1.0/`.

## Drupal

Attach `riv-components.min.css` and `riv.min.js` in `libraries.yml`. Paste `examples/drupal/civic-services.html` into a body or source field. Do not load Bootstrap or jQuery in the body field. See [Drupal integration](/integration/drupal/).

## Classic ASP

`examples/civic-services-asp/` loads Civic UI from the docs CDN, includes a server-rendered list via SSI, and can filter with `Request.QueryString("q")` when JavaScript is off. No npm.

## Bootstrap and Tailwind

Load framework CSS first, then `riv-components.min.css`. Keep `riv-services` markup unchanged. Never mix `.btn` and `.riv-btn` on the same element.

- [Bootstrap 3](/integration/bootstrap-3/)
- [Tailwind](/integration/tailwind/)

## Scoped finders

Department page:

```html
<section class="riv-services" data-riv-services data-riv-department="public-works">
```

Payments only:

```html
<section class="riv-services" data-riv-services data-riv-action="pay">
```

311 reports only:

```html
<section class="riv-services" data-riv-services data-riv-provider="311" data-riv-action="report">
```

## No-JS fallback

The list is real links. Without JavaScript, residents still see every in-scope service. Classic ASP can also filter on `?q=`. JavaScript only hides non-matching rows and updates the polite live status.

## Accessibility

- Native `<input type="search">` and a list of links — **not** an ARIA combobox
- Visible labels and focus (≥ 3px ring via `--riv-focus-shadow`)
- Result count in `aria-live="polite"`
- No hover lift on informational rows
- Honors `prefers-reduced-motion` (no motion in this pattern)

## Content governance

- Edit department manifests; do not invent official URLs
- Mark unverified destinations `demo: true` / `verified: false` and keep them unpublished until confirmed
- Resident-facing titles use plain language (say “Community and Economic Development”, not the internal acronym)
- Unpublished records never ship in `civic-services.json`

## Limitations

- Civic UI does not submit to CRM, process payments, or issue permits
- Language-aware metadata is optional on records; translated UI is follow-up work
- This slice seeds Public Works, Public Utilities, Parks and Recreation, and Community and Economic Development only
