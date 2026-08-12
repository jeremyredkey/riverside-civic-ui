# Drupal body-field examples

Paste these snippets into Drupal body or source fields. Attach assets via `riverside_civic_ui.libraries.yml`.

Font binaries are **not** included here — reference `@riverside/civic-ui` fonts under `packages/core/src/fonts/`.

## Service callout

See `service-callout.html`.

## Public notice alert

See `public-notice-alert.html`.

## Accordion FAQ

See `accordion-faq.html`.

## Libraries

Register CSS/JS in your theme or custom module:

```yaml
# riverside_civic_ui.libraries.yml
```

Load order: parent theme → Bootstrap 3 (if required) → Riverside Civic UI components CSS → optional JS.
