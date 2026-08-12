# Riverside Civic UI

City of Riverside design system for public websites and digital services. **Liquid Civic** visual language, `riv-` namespace, progressive enhancement, WCAG 2.2 AA release gate.

## Requirements

- Node.js 20+
- [pnpm](https://pnpm.io/) 9+

Local pnpm is bootstrapped at `.tools/node_modules/.bin/pnpm` if you do not have pnpm globally.

## Install

```bash
pnpm install --frozen-lockfile
```

## Build

```bash
pnpm build
```

Builds `@riverside/civic-ui` in `packages/core/dist` and the documentation site when requested.

## Test

```bash
pnpm test
pnpm exec playwright test --config tests/integration/playwright.config.ts
```

## Lint & policy

```bash
pnpm lint
pnpm policy:check
pnpm size:check
```

Automated policy enforcement aligns with [CITYWIDE_DESIGN_POLICY.md](./CITYWIDE_DESIGN_POLICY.md).

## Documentation site

```bash
pnpm docs:dev
pnpm docs:build
```

Static site lives in `apps/docs`. Push to `main` publishes via [.github/workflows/docs.yml](./.github/workflows/docs.yml) to **GitHub Pages**.

Public docs + CDN (after deploy):

```text
https://jeremyredkey.github.io/riverside-civic-ui/
https://jeremyredkey.github.io/riverside-civic-ui/cdn/riverside-civic-ui/latest/riv.min.css
```

Local CDN while developing: `http://127.0.0.1:4321/cdn/riverside-civic-ui/latest/`. See [apps/docs CDN guide](./apps/docs/src/pages/cdn.md) or `/cdn/` on the live site.

## Publish

Versioning uses [Changesets](https://github.com/changesets/changesets). License selection is pending — see [LICENSE-DECISION.md](./LICENSE-DECISION.md) before public npm publish.

```bash
pnpm changeset
pnpm changeset:version
pnpm changeset:publish
```

## Repository layout

| Path | Purpose |
| --- | --- |
| `packages/core` | Sass, CSS, TypeScript, fonts reference |
| `apps/docs` | Astro documentation site |
| `examples/` | Drupal and Bootstrap 3 fixtures |
| `tests/` | Accessibility, integration, visual tests |
| `scripts/` | Policy, size budget, HTML validation |

## Governance

- [CITYWIDE_DESIGN_POLICY.md](./CITYWIDE_DESIGN_POLICY.md) — enforceable citywide standard
- [CONTRIBUTING.md](./CONTRIBUTING.md)
- [SECURITY.md](./SECURITY.md)
- [BROWSER_SUPPORT.md](./BROWSER_SUPPORT.md)
