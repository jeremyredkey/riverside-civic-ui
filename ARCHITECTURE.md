# Riverside Civic UI — Architecture

**Package:** `@riverside/civic-ui`  
**Visual language:** Liquid Civic  
**Namespace:** `riv-` / `--riv-` / `data-riv-` / `riv:`

## Purpose

Riverside Civic UI is a production design system for City of Riverside websites and digital services. It provides tokens, Sass, CSS, progressive-enhancement TypeScript, documentation, Drupal body examples, and Bootstrap 3 coexistence guidance—without depending on Bootstrap, jQuery, React, Vue, Angular, or Tailwind.

## Monorepo layout

```
packages/core/          # Sass, CSS, TypeScript, dist
apps/docs/              # Astro documentation site
tests/accessibility/    # axe / contrast / preference tests
tests/integration/      # Playwright interaction tests
tests/visual/           # Visual regression
examples/drupal/        # Body/source-field examples + libraries.yml
examples/bootstrap-3-compatibility/
scripts/                # build, size-budget, policy, release
.changeset/             # versioning
```

## Build outputs (`packages/core/dist`)

| Artifact | Role |
| --- | --- |
| `riv.css` / `riv.min.css` | Complete framework |
| `riv-base.css` | Optional base/typography |
| `riv-components.css` | Components only (no global reset) |
| `riv-utilities.css` | Utilities |
| `riv-grid.css` | Standalone grid |
| `riv.esm.js` / `riv.esm.min.js` | Tree-shakable ESM |
| `riv.js` / `riv.min.js` | IIFE-friendly browser bundle |
| `*.map` | Source maps |
| `*.d.ts` | TypeScript declarations |
| `data/civic-services.json` | Published civic service catalog (unpublished records excluded) |
| `scss/` | Published Sass entry points |

## Sass public API

Stable entry points (import these):

- `@riverside/civic-ui/scss`
- `@riverside/civic-ui/scss/tokens`
- `@riverside/civic-ui/scss/tools`
- `@riverside/civic-ui/scss/components`
- `@riverside/civic-ui/scss/utilities`

Internal `_private/` paths are not part of the public contract.

Architecture layers (Dart Sass `@use` / `@forward` only):

1. Settings & tokens  
2. Color/contrast tools  
3. Typography, motion, breakpoints, spacing, elevation, borders  
4. Layout tools  
5. Components  
6. Utilities  
7. Accessibility helpers & theme generation  

Nesting depth is capped at three levels. Prefer CSS custom properties for runtime theming and Sass maps for compile-time customization.

## JavaScript API

- Progressive enhancement over valid HTML  
- Auto-init via `data-riv-*` and explicit `init()` / class constructors  
- Idempotent initialization; `destroy()` where listeners/observers exist  
- Custom events: `riv:open`, `riv:close`, `riv:change`, etc.  
- Individual exports: `@riverside/civic-ui/accordion`, `@riverside/civic-ui/patterns`, etc.  
- CSP-friendly: no `eval`, no inline-script requirements, no HTML injection of untrusted strings  

Copy-paste **pattern kit** (spotlight, timelines, action lists, ribbons) lives in `packages/core/src/scss/components/_patterns.scss` with snippets under `packages/core/snippets/` and docs at `/components/patterns/`. Motion helpers register on `data-riv-spotlight`, `data-riv-partners`, `data-riv-ribbon`, `data-riv-compare`, and `data-riv-trace`. They skip work when `prefers-reduced-motion` or `.riv-reduce-motion` is set.

## CSS coexistence

- Public classes always use the `riv-` prefix  
- Component-only CSS does not reset global elements  
- Designed to coexist with RiversideCA.gov parent themes and Bootstrap 3.3.7  

## Design decisions (defaults)

| Decision | Choice | Rationale |
| --- | --- | --- |
| Docs tooling | Astro | Lightweight static site, no SPA framework tax |
| Package manager | pnpm workspaces | Strict linking, efficient installs |
| CSS pipeline | Sass → PostCSS (Autoprefixer) → cssnano | Predictable civic CSS |
| JS bundler | Vite (library mode) | ESM + browser builds + declarations |
| Testing | Vitest + Playwright + axe-core | Unit + cross-browser + a11y |
| Versioning | Changesets | Explicit changelog control |
| License | Deferred (`LICENSE-DECISION.md`) | Owner must select before public npm publish |

## Performance budgets (gzip)

| Bundle | Budget |
| --- | --- |
| `riv-components.min.css` | ≤ 20 KB |
| `riv.min.css` | ≤ 35 KB |
| `riv.min.js` / `riv.esm.min.js` | ≤ 35 KB |

## Policy enforcement

`pnpm policy:check` validates fonts, colors, prefixes, registry completeness, glass fallbacks, reduced-motion, breakpoints, and related citywide design-policy rules. See `CITYWIDE_DESIGN_POLICY.md`.

## Related documents

- `DESIGN-PRINCIPLES.md`
- `ACCESSIBILITY.md`
- `CITYWIDE_DESIGN_POLICY.md`
- `CITYWIDE_DESIGN_REVIEW_CHECKLIST.md`
- `EXCEPTIONS_LOG.md`
- `IMPLEMENTATION_STATUS.md`
- `IMPLEMENTATION_CHECKLIST.md`
