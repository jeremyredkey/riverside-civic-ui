---
layout: ../../layouts/DocLayout.astro
title: Page templates
description: Approved citywide page templates for Riverside Civic UI
tldr:
  - "Pick a <a href=\"/templates/pages/\">live page shell</a>, then swap City content."
  - "Or paste from <a href=\"/components/blocks/\">blocks</a> / <a href=\"/templates/starters/\">starters</a>."
  - "Works with Bootstrap if you use <code>riv-components.min.css</code>."
nextHref: /templates/pages/
nextLabel: Open page types
---

These templates implement the [Citywide Digital Design and Experience Policy](/standards/citywide-design-policy/).

**How to use this page:** skim the tables → open one live shell → swap content. Details below are optional.

## Copy-paste libraries (Bootstrap-safe)

| Library | Use when |
|---------|----------|
| [Component catalog](/components/catalog/) | Single components (buttons, alerts, forms…) |
| [Block section library](/components/blocks/) | Whole page bands |
| [Project starters](/templates/starters/) | Full HTML shells — standalone, Bootstrap, or Tailwind |
| [Bootstrap coexistence](/integration/bootstrap-3/) | Load order + mixing rules |
| [Tailwind coexistence](/integration/tailwind/) | Layout utilities + riv-components |
| [CDN usage](/cdn/) | Hosted CSS/JS for any project |

All `riv-*` markup works inside Bootstrap `.container` / `.row` / `.col-*` regions when you load `riv-components.min.css` after Bootstrap.

## Live page-type library

Start from a live shell, then swap City content:

| Page type | Live demo | Use when |
|-----------|-----------|----------|
| City homepage | [Open](/templates/pages/homepage/) | Campaign carousel + service tabs + media cards; ASP drop-in in `examples/homepage-asp/` |
| Department subsite homepage | [Open](/templates/pages/department/) | Department masthead + service index |
| Division page | [Open](/templates/pages/division/) | Nested under a department |
| Full-width layout | [Open](/templates/pages/full-width/) | Campaigns and visual bands |
| Contained layout | [Open](/templates/pages/contained/) | Policies, guides, long-form reading |
| Civic storytelling | [Open](/templates/civic-story/) | Chaptered campaign narrative |

Browse all live shells: **[Page type library](/templates/pages/)**

Example hero video: [Vimeo placeholder 235215203](https://vimeo.com/235215203) (used on story + homepage demos)

## Content & service templates

Guidance pages (markup patterns + requirements):

- [Department homepage](/templates/department-home/)
- [Standard content page](/templates/standard-content/)
- [Service landing page](/templates/service-landing/)
- [Individual service page](/templates/service/)
- [Permit or application page](/templates/permit-application/)
- [Public notice](/templates/public-notice/)
- [Emergency information page](/templates/emergency/)
- [Meeting and agenda page](/templates/meeting-agenda/)
- [Event page](/templates/event/)
- [Facility or location page](/templates/facility/)
- [News article](/templates/news/)
- [Public report](/templates/report/)
- [Recruitment campaign](/templates/recruitment/)
- [Community program](/templates/community-program/)
- [Contact directory](/templates/contact-directory/)
- [Document repository](/templates/document-repository/)
- [Resident service-request page](/templates/service-request/)
- [Civic storytelling](/templates/storytelling/) — live example: [Open story page](/templates/civic-story/)
