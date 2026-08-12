---
layout: ../layouts/DocLayout.astro
title: Browser support
description: Browser support expectations for Riverside Civic UI.
tldr:
  - "Support modern evergreen browsers used by residents."
  - "Don’t require bleeding-edge CSS without a fallback."
  - "Test keyboard + screen reader on critical flows."
nextHref: /standards/accessibility/
nextLabel: Accessibility
---

Riverside Civic UI supports current Chrome, Firefox, Safari (macOS and iOS), Edge, and Samsung Internet (last two major versions where applicable).

Internet Explorer is not supported. Browsers without `backdrop-filter` receive opaque Liquid Civic fallbacks.

Full matrix: [BROWSER_SUPPORT.md](../../../../BROWSER_SUPPORT.md).
