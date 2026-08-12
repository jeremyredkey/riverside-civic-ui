---
layout: ../layouts/DocLayout.astro
title: Sass
description: Sass entry points and customization rules.
tldr:
  - "Import only public Sass entry points."
  - "Customize with variables before <code>@use</code> or <code>--riv-*</code> at runtime."
  - "Never import <code>_private/</code> paths."
nextHref: /installation/
nextLabel: Install package
---

Import stable Sass entry points only:

```scss
@use '@riverside/civic-ui/scss' as riv;
@use '@riverside/civic-ui/scss/tokens';
```

Do not import `_private/` paths. Customize via Sass variables before `@use` or `--riv-` custom properties at runtime.
