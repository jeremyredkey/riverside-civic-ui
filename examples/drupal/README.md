# Drupal body-field examples

Paste these snippets into Drupal body or source fields. Attach assets via `riverside_civic_ui.libraries.yml`.

Font binaries are **not** included here — reference `@riverside/civic-ui` fonts under `packages/core/src/fonts/`.

## Service callout

See `service-callout.html`.

## Public notice alert

See `public-notice-alert.html`.

## Accordion FAQ

See `accordion-faq.html`.

## Civic services

See `civic-services.html`. Department-scoped Public Works list. Attach `riverside_civic_ui` so `data-riv-services` can enhance search. Links work without JavaScript.

## Libraries

Register CSS/JS in your theme or custom module:

```yaml
# riverside_civic_ui.libraries.yml
```

Load order: parent theme → Bootstrap 3 (if required) → Riverside Civic UI components CSS → optional JS.
