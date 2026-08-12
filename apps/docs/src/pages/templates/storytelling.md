---
layout: ../../layouts/DocLayout.astro
title: Civic storytelling template
description: Clear chaptered storytelling for Riverside campaigns.
tldr:
  - "<strong>Civic storytelling template</strong>: include the required pieces below — optional sections can move."
  - "Reuse catalog components; don’t fork brand or form patterns."
  - "See live shells in the <a href=\"/templates/pages/\">page type library</a>."
nextHref: /templates/pages/
nextLabel: See live shells
---

Use for major initiatives, recruitment, and service launches that need a **chaptered narrative**—not a brochure grid.

## Live experience

**[Open immersive story](/templates/civic-story/)**

## Clear messaging structure

1. **Open** — brand + full-bleed muted autoplay hero video  
2. **Purpose** — why this matters for residents  
3. **Method** — how the City delivers accessibly  
4. **Watch** — dedicated player with controls  
5. **Actions** — what to do next  
6. **Close** — shared foundations CTA  

## Swap the hero video

In `civic-story.astro`, edit `heroMedia`:

```js
const heroMedia = {
  title: 'City of Riverside campaign video',
  poster: 'https://placehold.co/1280x720/002856/ECAA00?text=Hero+video',
  srcWebm: '/media/campaign-hero.webm',
  srcMp4: '/media/campaign-hero.mp4',
};
```

Hero uses a muted looping HTML5 video behind the overlay (placeholder flower clip by default). With `prefers-reduced-motion`, the poster shows instead.

## Call the story components

```astro
import { RivStoryChapter, RivStoryFrame, RivStoryChrome, RivStoryRail } from '../components/riv';
```

See [Call components](/components/call/) for the reuse API and HTML snippets.

## Policy

- Opaque story chrome (no glass on primary UI)
- Optional reveals only; content visible without JS / with reduced motion
- No scroll-jacking or mandatory snap
- Navy / Gold / Teal only
- Chapter rail stays high-contrast on a solid navy stack over every section
