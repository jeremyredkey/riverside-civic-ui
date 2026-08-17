---
layout: ../../layouts/DocLayout.astro
title: Drupal integration
description: Attach Riverside Civic UI in Drupal themes and body fields.
tldr:
  - "Attach CSS/JS once in <code>libraries.yml</code>."
  - "Prefer <code>riv-components.min.css</code> when the theme already has Bootstrap."
  - "Paste body HTML from the catalog — don’t invent classes."
nextHref: /components/catalog/
nextLabel: Copy a snippet
---

Attach Riverside Civic UI in Drupal via `libraries.yml`. Examples ship in `examples/drupal/`.

```yaml
riverside_civic_ui:
  css:
    theme:
      /libraries/riverside-civic-ui/riv-components.min.css: {}
  js:
    /libraries/riverside-civic-ui/riv.min.js: {}
```

Paste body-field HTML snippets from the repository examples. Font binaries remain in `packages/core/src/fonts/`.

See [Bootstrap 3 coexistence](/integration/bootstrap-3) when the parent theme loads legacy grid classes.

For the service finder, paste `examples/drupal/civic-services.html` and keep the server-rendered list. Optional: place `civic-services.json` at `/libraries/riverside-civic-ui/data/civic-services.json` if you add `data-riv-src` (only used when the list is empty). Architecture: [Civic services](/integration/civic-services/).
