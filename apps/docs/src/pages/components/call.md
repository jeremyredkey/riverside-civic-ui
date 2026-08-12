---
layout: ../../layouts/DocLayout.astro
title: Call components
description: Easy reuse API for Riverside Civic UI — Astro calls and HTML snippets.
tldr:
  - "Astro/docs sites can import named Riv components."
  - "Drupal/static sites: paste HTML from the catalog instead."
  - "Same CSS either way — one brand system."
nextHref: /components/catalog/
nextLabel: Prefer catalog HTML
---

Reuse city-branded patterns without inventing new classes.

**Fastest path:** [Getting started](/getting-started/) · [Component catalog](/components/catalog/) (copy HTML)

Two call styles:

1. **HTML snippets** — paste into Drupal, Twig, or any static page
2. **Astro** — import and call with props (docs & Astro apps)

## HTML first (recommended for most City sites)

1. Load `riv.min.css` once.
2. Copy a snippet from the [catalog](/components/catalog/) or `packages/core/snippets/`.
3. Add `riv.min.js` only for interactive patterns (`data-riv-*`).

```html
<link rel="stylesheet" href="/path/to/riv.min.css" />

<a class="riv-btn riv-btn--primary" href="/pay/">Pay utility bill</a>
```

Snippets live in `packages/core/snippets/` (see `manifest.json`).

## Astro call API

Components live in the docs app at `apps/docs/src/components/riv/`.

```astro
---
import {
  RivButton,
  RivPanel,
  RivCols,
  RivCallout,
  RivAlert,
  RivActions,
  RivBadge,
  RivBreadcrumb,
  RivListGroup,
  RivSection,
} from '../components/riv';
---

<RivSection>
  <RivBreadcrumb items={[
    { href: '/', label: 'City of Riverside' },
    { label: 'Pay a bill' },
  ]} />
  <RivCols cols={3}>
    <RivPanel title="Pay a bill">
      <p>Utilities and parking.</p>
      <RivButton href="/pay" variant="primary">Pay now</RivButton>
    </RivPanel>
  </RivCols>
</RivSection>
```

### Available calls

| Call | Props | Renders |
| --- | --- | --- |
| `RivButton` | `href`, `variant` | `.riv-btn` |
| `RivPanel` | `title`, `variant` | `.riv-panel` |
| `RivCols` | `cols` | `.riv-cols` |
| `RivCallout` | `title`, `variant` | `.riv-callout` |
| `RivAlert` | `variant` | `.riv-alert` |
| `RivBadge` | `variant` | `.riv-badge` |
| `RivBreadcrumb` | `items[]` | `.riv-breadcrumb` |
| `RivListGroup` | `items[]` | `.riv-list-group` |
| `RivSection` | `tone`, `narrow`, `id` | `.riv-section` |
| `RivActions` | — | `.riv-actions` |
| `RivCarousel` | `slides[]`, `autoplay` | Accessible carousel |
| `RivStoryChapter` | chapter props | Story scene |
| `RivStoryFrame` | frame props | Story frame |
| `RivStoryChrome` | brand props | Story header |
| `RivStoryRail` | `chapters[]` | Chapter rail |

## Don’t

- Invent department-specific button or panel classes
- Put glass on primary navigation
- Require motion for meaning
- Fork components instead of proposing shared improvements
