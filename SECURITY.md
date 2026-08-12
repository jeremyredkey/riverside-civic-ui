# Security Policy

## Supported versions

| Version | Supported |
| --- | --- |
| Latest `@riverside/civic-ui` release | Yes |
| Older major versions | Security fixes by agreement only |

## Reporting a vulnerability

**Do not** open public GitHub issues for security vulnerabilities affecting City production sites.

Contact City Information Technology security channels or your project liaison. Include:

- Description and impact
- Steps to reproduce
- Affected Riverside Civic UI version
- Suggested mitigation (if known)

We will acknowledge receipt and coordinate disclosure with affected departments.

## Scope

This policy covers:

- `@riverside/civic-ui` package artifacts
- Documentation site build pipeline
- Example integrations shipped in this repository

Department-specific CMS configurations and third-party plugins are out of scope unless they ship in this monorepo.

## Secure development

- No `eval` or dynamic code execution in framework JavaScript
- CSP-friendly progressive enhancement
- Dependencies reviewed in CI
- Automated accessibility and integration tests on release candidates
