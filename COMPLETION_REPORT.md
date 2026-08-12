# Riverside Civic UI — Completion Report

**Date:** 2026-08-10  
**Package:** `@riverside/civic-ui@0.1.0`  
**Docs site pages built:** 57

## Verdict

Riverside Civic UI is implemented as a pnpm monorepo with design tokens, Sass/CSS distribution builds, progressive-enhancement TypeScript components, Astro documentation (including the full **City of Riverside Digital Design and Experience Policy**), Drupal and Bootstrap 3 fixtures, automated unit/contrast tests, policy enforcement, and size budgets. Playwright browser binaries must be installed where interaction/a11y CI jobs run.

## Build sizes (gzip)

| Artifact | Gzip | Budget |
| --- | --- | --- |
| `riv-components.min.css` | 5.4 KB | ≤ 20 KB |
| `riv.min.css` | 7.6 KB | ≤ 35 KB |
| `riv.min.js` | 4.16 KB | ≤ 35 KB |
| `riv.esm.min.js` | 0.96 KB | ≤ 35 KB |

## Test results

| Suite | Result |
| --- | --- |
| Vitest (`packages/core`) | **21 passed** (accordion, dialog, contrast pairings, component smoke) |
| Playwright integration (Chromium) | **4 passed** (accordion Enter/arrows, dialog Escape, mobile menu focus) |
| Playwright + axe (docs homepage) | **2 passed** (no serious/critical violations; skip link) |
| `pnpm policy:check` | **Passed** |
| `pnpm size:check` | **Passed** |
| `pnpm docs:build` | **Passed** (57 pages) |
| Firefox / WebKit Playwright | Install browsers with `pnpm exec playwright install` then expand projects in CI |

## Accessibility

- WCAG 2.2 AA contrast pairings automated for documented semantic colors  
- Gold-on-white normal text pairing documented as **prohibited** and asserted to fail AA  
- Focus ring tokens, skip links, reduced-motion, reduced-transparency, forced-colors styles included  
- Dialog focus restoration and accordion arrow-key navigation covered by unit tests  
- Manual VoiceOver/NVDA sampling remains a release checklist item (see `ACCESSIBILITY.md`)

## Governance deliverables

- `CITYWIDE_DESIGN_POLICY.md` + docs route `/standards/citywide-design-policy/`  
- `CITYWIDE_DESIGN_REVIEW_CHECKLIST.md`  
- `EXCEPTIONS_LOG.md`  
- `VENDOR_COMPLIANCE_CHECKLIST.md`  
- `MIGRATION_SCORECARD.md`  
- `pnpm policy:check` automation  

## Commands

```bash
# Prefer repo-local pnpm if needed
export PATH="$PWD/.tools/node_modules/.bin:$PATH"

pnpm install --frozen-lockfile
pnpm --filter @riverside/civic-ui build
pnpm --filter @riverside/civic-ui test
pnpm policy:check
pnpm size:check
ASTRO_TELEMETRY_DISABLED=1 pnpm docs:dev
ASTRO_TELEMETRY_DISABLED=1 pnpm docs:build

# Browser tests (after playwright install)
pnpm exec playwright install
pnpm --filter @riverside/civic-ui-tests-integration test
pnpm --filter @riverside/civic-ui-tests-accessibility test
```

### Publishing

```bash
# Select a license first — see LICENSE-DECISION.md
pnpm changeset
pnpm changeset:version
pnpm changeset:publish
```

## Known limitations

1. **License** — no public license selected yet (`LICENSE-DECISION.md`).  
2. **Combobox** — marked `not-shipping` until full APG behavior is complete.  
3. **Playwright browsers** — not bundled; CI/local must install.  
4. **CSS depth vs Bootstrap parity** — component surface is broad and usable; visual richness will continue to deepen across releases without breaking the `riv-` public API.  
5. **Lighthouse 100 / 95** — run against the built docs site in CI or locally; not executed in this agent environment’s browserless validation pass.  
6. **Font Awesome Pro** — not redistributed; integrate via City CDN when needed.

## Design system identity check

- Brand colors Navy / Gold / Teal / Dark Teal enforced via tokens  
- Lato + Open Sans local WOFF2 with OFL text  
- Editorial (not card-first) homepage and layout primitives  
- Liquid Civic glass with opaque fallbacks and preference overrides  
- Prefixed coexistence with Bootstrap 3.3.7 demonstrated in `examples/bootstrap-3-compatibility/`  
