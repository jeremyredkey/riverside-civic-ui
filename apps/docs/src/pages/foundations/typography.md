---
layout: ../../layouts/DocLayout.astro
title: Typography
description: Typography foundations for Riverside Civic UI.
tldr:
  - "Follow <strong>Typography</strong> tokens/rules — don’t hard-code one-off styles."
  - "Prefer existing utilities and components over custom CSS."
  - "When unsure, check the <a href=\"/showcase/\">showcase</a>."
nextHref: /showcase/
nextLabel: See it live
---

**Lato** is used for headings; **Open Sans** for body and interface text. Font files are referenced from `packages/core/src/fonts/` — do not claim or embed binaries outside the core package.

Maintain logical heading hierarchy with a single `h1` per page.
