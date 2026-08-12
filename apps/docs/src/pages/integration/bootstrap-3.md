---
layout: ../../layouts/DocLayout.astro
title: Bootstrap coexistence
description: Use Riverside Civic UI alongside Bootstrap 3.3.7 or any Bootstrap version.
tldr:
  - "Bootstrap first, then <code>riv-components.min.css</code> (not full <code>riv.min.css</code>)."
  - "Keep <code>.btn</code> and <code>.riv-btn</code> on separate elements."
  - "Paste catalog/blocks inside Bootstrap <code>.row</code> / <code>.col-*</code>."
nextHref: /templates/starters/
nextLabel: Copy a starter
---

Riverside Civic UI loads **next to** Bootstrap—including **3.3.7** and Bootstrap 4/5.

## One rule

| Site type | CSS to load |
|-----------|-------------|
| New Riv-only page | `riv.min.css` |
| Bootstrap parent theme (any version) | Bootstrap CSS **first**, then **`riv-components.min.css`** |

`riv-components.min.css` is components **without** a global reset, so Bootstrap globals stay intact. Never put both `.btn` and `.riv-btn` on the same element.

## Copy into &lt;head&gt;

### Bootstrap 3.3.7

```html
<link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css" />
<link rel="stylesheet" href="/cdn/riverside-civic-ui/latest/riv-components.min.css" />
<script src="/cdn/riverside-civic-ui/latest/riv.min.js" defer></script>
```

### Any Bootstrap (4 / 5 / theme bundle)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
<link rel="stylesheet" href="/cdn/riverside-civic-ui/latest/riv-components.min.css" />
<script src="/cdn/riverside-civic-ui/latest/riv.min.js" defer></script>
```

Pin production to `/cdn/riverside-civic-ui/0.1.0/` (see [CDN usage](/cdn/)). Full page shells: **[Project starters](/templates/starters/)**.

## How to mix layouts

1. Keep Bootstrap for **legacy regions** (`.container`, `.row`, `.col-*`, `.navbar`, `.well`).
2. Paste **`riv-*` components** inside those regions for new civic UI.
3. Prefer catalog / block snippets—don’t invent department-only classes.

Example (Bootstrap grid + Riv panels):

```html
<div class="container">
  <div class="row">
    <div class="col-md-4">
      <div class="riv-panel">
        <h3 class="riv-panel__title">Pay</h3>
        <a class="riv-btn riv-btn--primary" href="/pay/">Pay now</a>
      </div>
    </div>
  </div>
</div>
```

More composed examples: **[Block section library → Bootstrap mix](/components/blocks/#block-bootstrap-mix)**.

## What stays isolated

- All public classes use the `riv-` prefix (`stylelint`-enforced).
- Tokens use `--riv-*`.
- JS hooks use `data-riv-*`.
- Interactive patterns (tabs, dialog, accordion, carousel) initialize from `riv.min.js` and do not require Bootstrap JS.

## Verify locally

Open the fixture after building `@riverside/civic-ui`:

`examples/bootstrap-3-compatibility/index.html`

## Related

- [CDN usage](/cdn/)
- [Tailwind coexistence](/integration/tailwind/)
- [Project starters](/templates/starters/)
- [Component catalog](/components/catalog/)
- [Block sections](/components/blocks/)
- [Page type library](/templates/pages/)
- [Drupal integration](/integration/drupal/)
- [Download](/download/)
