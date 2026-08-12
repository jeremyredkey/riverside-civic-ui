# Changesets

We use [Changesets](https://github.com/changesets/changesets) to version `@riverside/civic-ui` and publish release notes.

## Adding a changeset

```bash
pnpm changeset
```

Follow the prompts to describe your change. Commit the generated file under `.changeset/`.

## Release workflow

Maintainers merge the release PR created by the GitHub Actions release workflow after changesets are accumulated.
