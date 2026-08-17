---
layout: ../../layouts/DocLayout.astro
title: Components
description: Component library status matrix and live showcase for Riverside Civic UI.
tldr:
  - "Start at the <a href=\"/components/catalog/\">catalog</a> — copy HTML, paste into any page."
  - "This matrix is for status and deep docs, not day-to-day building."
  - "Bootstrap themes: load <code>riv-components.min.css</code> after Bootstrap."
nextHref: /components/catalog/
nextLabel: Open catalog
---

**Start simple:** [Component catalog](/components/catalog/) — copy HTML and paste into any page.

Also: [Pattern kit](/components/patterns/) · [Block section library](/components/blocks/) · [Project starters](/templates/starters/) · [Bootstrap coexistence](/integration/bootstrap-3/)

Live interactive demos for the full system are on the **[Component showcase](/showcase/)**.

Getting started recipe: **[Add City components in 3 steps](/getting-started/)**.

Use this section for API notes, keyboard tables, and Drupal guidance. Registry entries stay aligned with `packages/core/component-registry.json`.

| Component | Docs | Keyboard table | Live demo | Status |
| --- | --- | --- | --- | --- |
| [Buttons](/components/buttons/) | Yes | Yes | [Showcase · Actions](/showcase/#actions) | Stable |
| [Forms](/components/forms/) | Yes | Yes | [Showcase · Forms](/showcase/#forms) | Stable |
| [Navigation](/components/navigation/) | Yes | Yes | [Showcase · Navigation](/showcase/#navigation) | Stable |
| [Accordion](/components/accordion/) | Yes | Yes | [Showcase · Disclosure](/showcase/#disclosure) | Stable |
| [Dialog](/components/dialog/) | Yes | Yes | [Showcase · Disclosure](/showcase/#disclosure) | Stable |
| [Alerts](/components/alerts/) | Yes | Yes | [Showcase · Feedback](/showcase/#feedback) | Stable |
| [Tables](/components/tables/) | Yes | Yes | [Showcase · Data](/showcase/#data) | Stable |
| [Breadcrumbs](/components/breadcrumbs/) | Yes | Yes | [Showcase · Navigation](/showcase/#navigation) | Stable |
| [Cards (restricted)](/components/cards/) | Yes | N/A | Avoid for info layouts | Restricted |
| [Badges](/components/badges/) | Yes | Yes | [Showcase · Actions](/showcase/#actions) | Stable |
| [Tabs](/components/tabs/) | Yes | Yes | [Showcase · Navigation](/showcase/#navigation) | Stable |
| [Pagination](/components/pagination/) | Yes | Yes | [Showcase · Navigation](/showcase/#navigation) | Stable |
| [Call / reuse API](/components/call/) | Yes | N/A | [Catalog](/components/catalog/) | Stable |
| [Service finder](/components/services/) | Yes | Yes | [Catalog](/components/catalog/) | Stable |
| [Playlist](/components/playlist/) | Yes | Yes | [Catalog](/components/catalog/#cat-civic) | Stable |
| [Pattern kit](/components/patterns/) | Yes | N/A | [Patterns](/components/patterns/) | Stable |
| Civic patterns | Yes | N/A | [Showcase · Civic](/showcase/#civic) | Stable |
| Layout primitives | Yes | N/A | [Showcase · Layout](/showcase/#layout) | Stable |
| Liquid Civic | Yes | N/A | [Showcase · Liquid](/showcase/#liquid) | Stable |

**Status key:** Stable = documented API and examples; Restricted = intentionally limited; Experimental / not-shipping = not release-blocking.

Combobox remains **not shipping** until a complete APG keyboard and screen-reader model is implemented and tested.
