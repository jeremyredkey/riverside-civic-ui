# Implementation Checklist

Track delivery against the Riverside Civic UI definition of done. Mark items complete only when implementation, documentation, and tests are finished. Mirror status in `IMPLEMENTATION_STATUS.md`.

## Milestone 1 — Repository inspection

- [x] Inspect existing repository contents
- [x] Preserve useful existing work (none; greenfield)

## Milestone 2 — Architecture & policy

- [x] `ARCHITECTURE.md`
- [x] `ACCESSIBILITY.md`
- [x] `DESIGN-PRINCIPLES.md`
- [x] `CITYWIDE_DESIGN_POLICY.md`
- [x] `CITYWIDE_DESIGN_REVIEW_CHECKLIST.md`
- [x] `EXCEPTIONS_LOG.md`
- [x] `IMPLEMENTATION_STATUS.md` (maintained continuously)
- [x] `LICENSE-DECISION.md`
- [x] `SECURITY.md`
- [x] `CONTRIBUTING.md`
- [x] `CODE_OF_CONDUCT.md`
- [x] `BROWSER_SUPPORT.md`
- [x] `CHANGELOG.md`
- [x] `README.md`
- [x] `COMPLETION_REPORT.md`

## Milestone 3 — Workspace scaffold

- [x] pnpm workspace root
- [x] `packages/core` package scaffolding
- [x] `apps/docs` Astro app
- [x] ESLint, Stylelint, Prettier, HTML validation
- [x] Vitest, Playwright, axe-core
- [x] Changesets
- [x] CI workflows
- [x] `pnpm policy:check` script

## Milestone 4 — Tokens, grid, layout

- [x] Color scales + contrast validation
- [x] Typography + local fonts + licenses
- [x] Motion, spacing, elevation, radii, z-index, focus tokens
- [x] Breakpoints and containers
- [x] Grid system
- [x] Layout primitives
- [x] Light / dark civic themes
- [x] High-contrast / forced-colors / reduced-transparency

## Milestone 5–8 — Components & patterns

- [x] Foundations (base, type, links, lists, media, icons, focus, embeds)
- [x] Actions and indicators
- [x] Forms and validation
- [x] Navigation
- [x] Disclosure and feedback
- [x] Civic content patterns
- [x] Liquid Civic surfaces
- [x] Motion / reveal / scroll-story

## Milestone 9–10 — Documentation

- [x] Docs site IA and homepage showcase
- [x] Getting started / install / CDN / Sass / tokens
- [x] Component pages with keyboard tables
- [x] Standards: a11y, motion, Liquid Civic, citywide policy
- [x] Drupal + Bootstrap 3 docs
- [x] Templates, compliance scorecard, vendor checklist
- [x] Download page and changelog

## Milestone 11 — Compatibility fixtures

- [x] Drupal examples + `*.libraries.yml`
- [x] Bootstrap 3 coexistence fixture

## Milestone 12–14 — Tests, builds, validation

- [x] Unit tests
- [x] Accessibility / contrast / preference tests
- [x] Playwright interaction tests (Chromium validated; FF/WebKit via CI browser install)
- [x] Visual regression placeholder config
- [x] Distribution builds + source maps + types
- [x] Size budgets
- [x] Full suite green (unit, policy, size, docs, chromium playwright, axe)
- [x] Completion report
