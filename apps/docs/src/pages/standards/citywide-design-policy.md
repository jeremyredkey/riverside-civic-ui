---
layout: ../../layouts/DocLayout.astro
title: Citywide Design Policy
description: City of Riverside Digital Design and Experience Policy — enforceable citywide digital design standard.
tldr:
  - "One City experience — departments don’t invent separate design systems."
  - "Reuse approved components, templates, and tokens."
  - "Exceptions need a documented path — don’t silent-fork."
nextHref: /getting-started/
nextLabel: Start building
---

| Field | Value |
| --- | --- |
| **Policy version** | 1.0.0 |
| **Effective date** | 2026-08-10 |
| **Policy owner** | City of Riverside Digital Experience / Design Systems |
| **Approval authority** | City Information Technology leadership (or designated digital governance body) |
| **Last reviewed** | 2026-08-10 |
| **Next review** | 2027-08-10 (or with the next major Riverside Civic UI release, whichever is sooner) |

This document is an enforceable **citywide digital design standard**. It is not optional style guidance for a single component library.

Related artifacts:

- [Design review checklist](/standards/design-review-checklist/)
- [Exceptions](/standards/exceptions/)
- [Compliance scorecard](/standards/compliance-scorecard/)
- [Vendor checklist](/standards/vendor-checklist/)
- Automated enforcement: `pnpm policy:check`

---

## 1. Purpose

Residents must experience the City of Riverside as **one unified organization**, regardless of which department, program, service, or website they visit.

Citywide digital consistency must:

- Build public trust.
- Make City services easier to recognize and use.
- Reduce the learning curve between department websites.
- Ensure accessibility across all public digital services.
- Prevent fragmented or conflicting visual identities.
- Improve development and maintenance efficiency.
- Reduce duplicated design and frontend work.
- Create predictable navigation, controls, forms, messages, and interactions.
- Maintain a professional standard across internally and externally developed websites.
- Allow departments to express their purpose through content without creating unrelated visual systems.

Consistency does **not** mean every page must share the same layout. Designers may compose approved sections differently. The underlying visual language, components, interaction patterns, accessibility behavior, and brand presentation **must** remain consistent.

---

## 2. Policy scope

This policy applies to:

- RiversideCA.gov
- All City department websites
- City program and service websites
- City campaign and recruitment websites
- City-operated event websites
- Public-facing web applications
- Public forms and application processes
- Service portals
- Digital reports and dashboards
- Temporary initiative and project websites
- Websites developed by City staff
- Websites developed by consultants, agencies, contractors, or vendors on behalf of the City
- Embedded third-party services where branding and presentation can be configured
- New websites, redesigns, new sections, and materially updated pages

Third-party systems that cannot fully adopt Riverside Civic UI **must** use the closest supported configuration and document any limitations in the exceptions log.

---

## 3. Policy language

| Term | Meaning |
| --- | --- |
| **Must** | Mandatory requirement |
| **Must not** | Prohibited practice |
| **Should** | Recommended practice; requires documented justification when not followed |
| **May** | Approved optional practice |

This policy is an operational standard for designers, developers, departments, managers, and outside vendors.

---

## 4. Required citywide foundations

The following **must** remain uniform across City websites:

City branding; approved color tokens; Lato headings; Open Sans body and interface text; typography scale; heading hierarchy; body-copy treatment; link appearance; visited-link behavior; focus indicators; button hierarchy; form controls; form validation; error summaries; alerts and public notices; emergency messaging; navigation behavior; breadcrumbs; search patterns; mobile navigation; header and footer structure; spacing scale; grid and breakpoints; content widths; border and radius tokens; icon treatment; motion timing; Liquid Civic effects; responsive behavior; accessibility behavior; print behavior; component names and APIs; status colors and terminology; loading, success, warning, error, disabled, and empty states.

Designers **must not** create department-specific replacements for these foundations.

---

## 5. Approved departmental expression

Departments **may** establish identity through public-service content, department-specific photography, approved illustrations, approved Font Awesome icons, the order and selection of approved sections, approved accent-color combinations, department-specific programs and calls to action, editorial emphasis, relevant civic imagery, approved page templates, and approved campaign variants.

Departments **must not** introduce unapproved fonts, new primary brand colors, unapproved gradients, unapproved button styles, independent navigation or grid systems, different focus indicators, conflicting form patterns, alternative alert colors, unapproved icon libraries, decorative logos that compete with the City identity, excessive glass effects, generic commercial templates, SaaS-style dashboards for public informational pages, card-heavy visual systems, page-specific visual languages unrelated to Riverside Civic UI, different interaction behavior for an existing component, or custom components that duplicate an approved component.

Department identity **must** come from mission, services, content, photography, and approved composition—not from redesigning the City’s fundamental interface.

---

## 6. Required use of Riverside Civic UI

All new City web interfaces **must** use Riverside Civic UI components, tokens, grid, and documented page patterns where an approved solution exists.

Designers and developers **must** search the component library before creating a new pattern; use documented markup and public APIs; use CSS custom properties and Sass tokens rather than hard-coded values; preserve accessibility behavior and keyboard interaction; use approved responsive patterns and the `riv-` namespace; follow content guidance; keep components on supported versions; review deprecation notices before upgrading; and test complete pages.

An approved component **must not** be copied and modified into a department-specific variation. Needed improvements **must** be proposed to the shared design system.

---

## 7. Controlled customization matrix

<table>
  <caption>Citywide customization controls for Riverside digital experiences</caption>
  <thead>
    <tr>
      <th scope="col">Area</th>
      <th scope="col">Allowed</th>
      <th scope="col">Requires review</th>
      <th scope="col">Prohibited</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Content</th>
      <td>Department-specific public content</td>
      <td>Specialized legal or emergency language</td>
      <td>Internal instructions or filler copy</td>
    </tr>
    <tr>
      <th scope="row">Photography</th>
      <td>Approved relevant photography</td>
      <td>New illustration style</td>
      <td>Unlicensed or unrelated stock imagery</td>
    </tr>
    <tr>
      <th scope="row">Color</th>
      <td>Approved semantic and accent tokens</td>
      <td>New campaign palette</td>
      <td>Unapproved hex values</td>
    </tr>
    <tr>
      <th scope="row">Typography</th>
      <td>Approved type styles</td>
      <td>Specialized data-display treatment</td>
      <td>New font families</td>
    </tr>
    <tr>
      <th scope="row">Layout</th>
      <td>Approved grid and section compositions</td>
      <td>New reusable section pattern</td>
      <td>Independent grid system</td>
    </tr>
    <tr>
      <th scope="row">Components</th>
      <td>Documented variants</td>
      <td>New component proposal</td>
      <td>Forked or duplicated components</td>
    </tr>
    <tr>
      <th scope="row">Motion</th>
      <td>Approved motion tokens</td>
      <td>New scroll behavior</td>
      <td>Scroll hijacking or inaccessible motion</td>
    </tr>
    <tr>
      <th scope="row">Liquid Civic</th>
      <td>Approved documented surfaces</td>
      <td>New glass application</td>
      <td>Glass behind critical content</td>
    </tr>
    <tr>
      <th scope="row">Icons</th>
      <td>Approved Font Awesome or core SVG icons</td>
      <td>New icon category</td>
      <td>Decorative or unexplained icon systems</td>
    </tr>
  </tbody>
</table>

---

## 8. Standard page templates

Approved citywide templates **must** exist for department homepage; standard content page; service landing; individual service; permit or application; public notice; emergency information; meeting and agenda; event; facility or location; news article; public report; recruitment campaign; community program; contact directory; document repository; and resident service-request page.

Each template **must** define required and optional components, heading structure, content order, recommended length, navigation and mobile behavior, accessibility requirements, prohibited patterns, a complete realistic example, and a Drupal implementation example.

Browse the [templates index](/templates/).

---

## 9. Professional design review process

1. Identify the public need and primary user task.
2. Select the closest approved template.
3. Select existing components and sections.
4. Prepare content using the civic content policy.
5. Complete responsive design review.
6. Complete accessibility review.
7. Complete Riverside brand review.
8. Complete technical and performance review.
9. Resolve deviations.
10. Obtain launch approval.
11. Conduct post-launch quality assurance.

Use the [design review checklist](/standards/design-review-checklist/).

---

## 10. New-component proposal process

Propose a new component only when no existing component solves the civic need; the need is likely across multiple pages or departments; the pattern is not a duplicate; public benefit, content, mobile, and accessibility behavior are defined; maintenance responsibility is identified; and performance impact is acceptable.

New components **must** enter the shared library. Isolated department-only copies **must not** be approved.

---

## 11. Exception process

Exceptions **must** be rare, documented, temporary where possible, and approved before launch. No exception **may** reduce WCAG 2.2 AA conformance, remove keyboard access, obscure focus, introduce inaccessible color, replace required City identification, make emergency information harder to find, create misleading interaction behavior, or circumvent security or privacy requirements.

See [exceptions](/standards/exceptions/) and repository `EXCEPTIONS_LOG.md`.

---

## 12. Legacy website transition

Remediate in this order: critical accessibility barriers; emergency and public-safety information; high-use resident services; forms and applications; headers, navigation, search, and footers; typography, color, buttons, and form controls; page templates and section layouts; lower-traffic legacy content.

New and materially redesigned pages **must** conform immediately.

---

## 13. Compliance levels

### Required Compliance

Mandatory for every City website: branding, typography, color, accessibility, header and footer, navigation, grid, buttons, forms, alerts, focus behavior, mobile behavior, and core Riverside Civic UI components.

### Template Compliance

Required for new sites, redesigned sites, and major new sections.

### Full Design-System Compliance

Required for flagship redesigns and newly developed City platforms.

Scorecard outcomes: **Compliant**, **Compliant with documented exceptions**, **Remediation required**, **Launch blocking**. Accessibility failures that prevent task completion are always launch blocking.

Use the [compliance scorecard](/standards/compliance-scorecard/).

---

## 14. Vendor and contractor requirements

Statements of work **should** require Riverside Civic UI adoption, citywide policy compliance, WCAG 2.2 AA, semantic maintainable code, approved tokens and components, unminified source delivery, automated test results, accessibility documentation, no proprietary lock-in without approval, no inaccessible third-party dependency, no unauthorized tracking, documented deviations, and City ownership or appropriate licensing of deliverables.

See the [vendor checklist](/standards/vendor-checklist/).

---

## 15. Automated policy enforcement

`pnpm policy:check` identifies unapproved fonts and hard-coded brand colors, unprefixed public classes, duplicated components, missing registry or accessibility or Drupal metadata, unauthorized motion values, glass without fallbacks, nonstandard breakpoints, missing reduced-motion handling, ambiguous links, empty accessible names, improper heading structure, and templates missing required components.

Automated checks supplement—not replace—professional review.

---

## 16. Policy ownership and maintenance

Review with every major Riverside Civic UI release; when City branding or accessibility requirements change; when recurring exceptions reveal a missing shared pattern; and at least once every twelve months.

### Change history

| Version | Date | Summary |
| --- | --- | --- |
| 1.0.0 | 2026-08-10 | Initial citywide digital design and experience policy |

---

## 17. Required outcome

Different designers, departments, internal teams, and outside vendors **must** be able to create distinct pages for different civic purposes while producing **one recognizable City of Riverside digital experience**.

A resident moving from a Parks page to a Finance service, Fire recruitment page, public meeting notice, utility form, or community program **must** encounter consistent City identification, navigation logic, typography, color usage, buttons, forms, alerts, focus behavior, responsive behavior, accessibility, content clarity, and interaction patterns.
