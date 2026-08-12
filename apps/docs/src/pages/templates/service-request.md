---
layout: ../../layouts/DocLayout.astro
title: Resident service-request page
description: Resident service-request page template for City of Riverside websites
tldr:
  - "<strong>Resident service-request page</strong>: include the required pieces below — optional sections can move."
  - "Reuse catalog components; don’t fork brand or form patterns."
  - "See live shells in the <a href=\"/templates/pages/\">page type library</a>."
nextHref: /templates/pages/
nextLabel: See live shells
---

## Required components

- form
- error summary
- confirmation pattern

## Optional components

- report issue callout

## Heading structure

1. Skip link
2. Site/department header
3. Breadcrumb (where nested)
4. One `h1` naming the page task
5. Section `h2`/`h3` for content blocks

## Content order

1. Identify the City and page purpose
2. Present the primary resident task
3. Provide supporting details, documents, and contacts
4. Offer related services without competing CTAs

## Navigation and mobile

- Sticky/header patterns must not obscure focus
- Mobile drawer uses documented Riverside Civic UI behavior
- Touch targets prefer 44×44 CSS pixels

## Accessibility requirements

- WCAG 2.2 AA
- Keyboard operable
- Error summaries for forms
- Descriptive links
- Reduced motion and reduced transparency respected

## Prohibited patterns

- Card-heavy layouts for informational content
- Unapproved fonts or brand colors
- Glass behind dense body copy without opaque fallback
- Department-specific forks of shared components

## Realistic example (body markup)

```html
<section class="riv-section">
  <div class="riv-container">
    <nav class="riv-breadcrumb" aria-label="Breadcrumb">
      <ol>
        <li><a href="/">City of Riverside</a></li>
        <li aria-current="page">Resident service-request page</li>
      </ol>
    </nav>
    <h1>Resident service-request page</h1>
    <p class="riv-measure">Residents can complete this civic task using approved Riverside Civic UI patterns.</p>
  </div>
</section>
```

## Drupal

Attach the `riverside_civic_ui` library in your theme, then paste body-only markup into the source field. See [Drupal integration](/integration/drupal/).
