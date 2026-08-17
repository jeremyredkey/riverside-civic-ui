---
layout: ../../layouts/DocLayout.astro
title: Motion
description: Motion foundations for Riverside Civic UI.
tldr:
  - "Follow <strong>Motion</strong> tokens/rules — don’t hard-code one-off styles."
  - "Prefer existing utilities and components over custom CSS."
  - "When unsure, check the <a href=\"/showcase/\">showcase</a>."
nextHref: /showcase/
nextLabel: See it live
---

Motion uses approved duration and easing tokens. Respect `prefers-reduced-motion: reduce`—animations must not block task completion or cause vestibular discomfort.

Scroll-jacking and mandatory snap scrolling are prohibited.

The [pattern kit](/components/patterns/) uses CSS-first motion: pointer spotlight (fine pointers only), optional partner-strip pause, and a scroll-traced timeline beam. All of it is decoration. `.riv-reduce-motion` and `prefers-reduced-motion` skip the enhancement.
