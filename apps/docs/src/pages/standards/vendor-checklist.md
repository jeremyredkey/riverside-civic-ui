---
layout: ../../layouts/DocLayout.astro
title: Vendor compliance checklist
description: Vendor and contractor compliance checklist
tldr:
  - "Use this <strong>Vendor compliance checklist</strong> before shipping or accepting vendor work."
  - "Checklists beat memory — mark items done."
  - "Link findings back to components/templates, not custom CSS."
nextHref: /standards/citywide-design-policy/
nextLabel: Read policy
---

Use when drafting statements of work, RFPs, or acceptance criteria for vendors building City of Riverside digital properties.

## Contract language

- [ ] Require Riverside Civic UI for all new interfaces where an approved component exists
- [ ] Reference [CITYWIDE_DESIGN_POLICY.md](./CITYWIDE_DESIGN_POLICY.md) by version
- [ ] Require WCAG 2.2 Level AA conformance with release-blocking accessibility failures
- [ ] Prohibit proprietary component lock-in without documented City approval
- [ ] Require delivery of unminified source, Sass, and markup examples
- [ ] Require automated test results (unit, integration, accessibility)

## Technical delivery

- [ ] Use `riv-` prefixed public classes only
- [ ] Use `--riv-` tokens; no unapproved hex brand colors
- [ ] Lato headings and Open Sans body/UI (from `packages/core` fonts package)
- [ ] Approved breakpoints and grid only
- [ ] Liquid Civic glass with opaque fallbacks documented
- [ ] `prefers-reduced-motion` respected
- [ ] No scroll-jacking or inaccessible motion
- [ ] Bootstrap 3 coexistence tested when parent theme requires it

## Documentation deliverables

- [ ] Component mapping to Riverside Civic UI registry
- [ ] Keyboard interaction tables for custom compositions
- [ ] Drupal `*.libraries.yml` or equivalent asset registration
- [ ] Exceptions recorded in [EXCEPTIONS_LOG.md](./EXCEPTIONS_LOG.md) before launch
- [ ] Migration scorecard for legacy pages ([MIGRATION_SCORECARD.md](./MIGRATION_SCORECARD.md))

## Acceptance testing

- [ ] Design review checklist completed ([CITYWIDE_DESIGN_REVIEW_CHECKLIST.md](./CITYWIDE_DESIGN_REVIEW_CHECKLIST.md))
- [ ] `pnpm policy:check` equivalent checks pass on vendor branch
- [ ] Performance budgets met (see ARCHITECTURE.md)
- [ ] Cross-browser verification per [BROWSER_SUPPORT.md](./BROWSER_SUPPORT.md)

## Prohibited without exception

- Unapproved fonts or color systems
- Forked copies of documented components
- Accessibility regressions
- Unauthorized analytics or tracking
- Card-heavy generic SaaS templates on informational civic pages

