---
layout: ../layouts/DocLayout.astro
title: Contribute
description: How to contribute to Riverside Civic UI.
tldr:
  - "Propose shared improvements — don’t fork department-only styles."
  - "Follow accessibility and design-policy gates."
  - "Ship docs + catalog snippets with new patterns."
nextHref: /standards/design-review-checklist/
nextLabel: Review checklist
---

Read [CONTRIBUTING.md](../../../../CONTRIBUTING.md) and [CITYWIDE_DESIGN_POLICY.md](../../../../CITYWIDE_DESIGN_POLICY.md) before opening a pull request.

```bash
pnpm install --frozen-lockfile
pnpm docs:dev
pnpm policy:check
```

Propose shared components through the new-component process—do not fork approved patterns per department.
