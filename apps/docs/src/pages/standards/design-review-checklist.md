---
layout: ../../layouts/DocLayout.astro
title: Design review checklist
description: Citywide design review checklist for Riverside digital experiences
tldr:
  - "Use this <strong>Design review checklist</strong> before shipping or accepting vendor work."
  - "Checklists beat memory — mark items done."
  - "Link findings back to components/templates, not custom CSS."
nextHref: /standards/citywide-design-policy/
nextLabel: Read policy
---

Use this checklist for every new City website, redesign, major section, campaign site, or public application before launch approval.

**Project / page:** _______________________  
**Department:** _______________________  
**Reviewer:** _______________________  
**Date:** _______________________  
**Template used:** _______________________  
**Riverside Civic UI version:** _______________________

## 1. Purpose and task

- [ ] Public need and primary user task are documented
- [ ] Closest approved template is selected
- [ ] Existing components and sections are used before proposing new patterns
- [ ] Content follows civic content and tone guidance

## 2. Citywide visual consistency

- [ ] City identification is clear in the first viewport
- [ ] Approved brand colors / tokens only
- [ ] Lato headings and Open Sans body/UI text
- [ ] Approved spacing, radius, and elevation tokens
- [ ] No card-heavy or generic commercial template aesthetic
- [ ] Liquid Civic used only on approved surfaces with opaque fallbacks

## 3. Components and patterns

- [ ] Documented Riverside Civic UI components used
- [ ] No forked or duplicated components
- [ ] Documented variants only (or approved proposal in progress)
- [ ] Status colors and terminology match the system
- [ ] Loading / empty / error / disabled states are correct

## 4. Navigation and structure

- [ ] Skip link present and functional
- [ ] Header / utility / primary / footer patterns follow standards
- [ ] Breadcrumbs present where required
- [ ] Mobile navigation drawer behavior matches documentation
- [ ] Current-page / selected states are accessible

## 5. Content and headings

- [ ] Logical heading hierarchy (one `h1`)
- [ ] Descriptive link text (no “click here”)
- [ ] Realistic public-facing content; no filler copy
- [ ] Images have appropriate alt text or are decorative
- [ ] Media captions / transcripts where needed

## 6. Forms (if applicable)

- [ ] Persistent labels (placeholders do not replace labels)
- [ ] Required / optional indicated in text
- [ ] Hints associated via `aria-describedby`
- [ ] Error summary links to and focuses invalid fields
- [ ] Inline validation does not rely on color alone

## 7. Accessibility

- [ ] Keyboard operable end-to-end
- [ ] Visible focus (≥ 3px effective ring), not obscured
- [ ] Focus restored after dialogs / menus / drawers
- [ ] Escape behavior where expected
- [ ] Screen-reader names, states, and relationships verified
- [ ] Contrast meets WCAG 2.2 AA for all text and UI states
- [ ] Touch targets meet preferred 44×44 CSS px where practical
- [ ] Usable at 320 CSS px without unintended 2D scrolling
- [ ] Text resize 200% and zoom/reflow checked
- [ ] `prefers-reduced-motion` respected
- [ ] Reduced-transparency / forced-colors usable

## 8. Motion and performance

- [ ] No scroll-jacking or mandatory snap
- [ ] Motion uses approved tokens
- [ ] Content visible if JavaScript fails
- [ ] Performance budgets considered for page assets
- [ ] No unauthorized tracking or telemetry

## 9. Technical compatibility

- [ ] `riv-` namespace used for public classes
- [ ] Tokens via CSS custom properties / Sass (no rogue hex/fonts)
- [ ] Drupal / parent-theme coexistence verified if applicable
- [ ] Bootstrap 3 coexistence verified if applicable
- [ ] Browser support policy met

## 10. Governance

- [ ] Deviations documented and approved (see `EXCEPTIONS_LOG.md`)
- [ ] Vendor deliverables include source and accessibility evidence (if vendor)
- [ ] Launch approval obtained
- [ ] Post-launch QA planned

## Outcome

- [ ] Compliant
- [ ] Compliant with documented exceptions
- [ ] Remediation required
- [ ] Launch blocking

**Notes:**

________________________________________________________________

**Approver signature / date:** _______________________

