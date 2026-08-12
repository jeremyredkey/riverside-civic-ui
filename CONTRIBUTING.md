# Contributing to Riverside Civic UI

Thank you for helping improve the City of Riverside digital experience.

## Before you start

1. Read [CITYWIDE_DESIGN_POLICY.md](./CITYWIDE_DESIGN_POLICY.md).
2. Search existing components and docs — propose shared patterns, not department forks.
3. Use the `riv-` namespace for all public classes and `--riv-` for custom properties.

## Development setup

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm docs:dev
```

## Pull request checklist

- [ ] `pnpm lint` passes
- [ ] `pnpm test` passes
- [ ] `pnpm policy:check` passes
- [ ] Component docs include keyboard table and realistic Riverside content
- [ ] Changeset added for user-facing `@riverside/civic-ui` changes
- [ ] Accessibility impact documented

## Proposing new components

Follow the new-component process in CITYWIDE_DESIGN_POLICY.md §10. Include civic purpose, keyboard spec, and Drupal example.

## Code style

- Prettier and ESLint (flat config) at repo root
- Stylelint enforces `riv-` class prefix
- Sass: `@use` / `@forward` only; max nesting depth 3

## Questions

Open an issue or contact City Digital Experience / Design Systems.
