# City of Riverside Digital Design and Experience Policy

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

- `CITYWIDE_DESIGN_REVIEW_CHECKLIST.md`
- `EXCEPTIONS_LOG.md`
- Riverside Civic UI documentation site → **Standards → Citywide Design Policy**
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

Third-party systems that cannot fully adopt Riverside Civic UI **must** use the closest supported configuration and document any limitations in `EXCEPTIONS_LOG.md`.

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

- City branding
- Approved color tokens
- Lato headings
- Open Sans body and interface text
- Typography scale
- Heading hierarchy
- Body-copy treatment
- Link appearance
- Visited-link behavior
- Focus indicators
- Button hierarchy
- Form controls
- Form validation
- Error summaries
- Alerts and public notices
- Emergency messaging
- Navigation behavior
- Breadcrumbs
- Search patterns
- Mobile navigation
- Header and footer structure
- Spacing scale
- Grid and breakpoints
- Content widths
- Border and radius tokens
- Icon treatment
- Motion timing
- Liquid Civic effects
- Responsive behavior
- Accessibility behavior
- Print behavior
- Component names and APIs
- Status colors and terminology
- Loading, success, warning, error, disabled, and empty states

Designers **must not** create department-specific replacements for these foundations.

---

## 5. Approved departmental expression

Departments **may** establish identity through:

- Public-service content
- Department-specific photography
- Approved illustrations
- Approved Font Awesome icons
- The order and selection of approved sections
- Approved accent-color combinations
- Department-specific programs and calls to action
- Editorial emphasis
- Relevant civic imagery
- Approved page templates
- Approved campaign variants

Departments **must not** introduce:

- Unapproved fonts
- New primary brand colors
- Unapproved gradients
- Unapproved button styles
- Independent navigation systems
- Independent grid systems
- Different focus indicators
- Conflicting form patterns
- Alternative alert colors
- Unapproved icon libraries
- Decorative logos that compete with the City identity
- Excessive glass effects
- Generic commercial templates
- SaaS-style dashboards for public informational pages
- Card-heavy visual systems
- Page-specific visual languages unrelated to Riverside Civic UI
- Different interaction behavior for an existing component
- Custom components that duplicate an approved component

Department identity **must** come from mission, services, content, photography, and approved composition—not from redesigning the City’s fundamental interface.

---

## 6. Required use of Riverside Civic UI

All new City web interfaces **must** use Riverside Civic UI components, tokens, grid, and documented page patterns where an approved solution exists.

Designers and developers **must**:

- Search the component library before creating a new pattern
- Use the documented component markup and public API
- Use CSS custom properties and Sass tokens rather than hard-coded values
- Preserve the documented accessibility behavior
- Preserve component states and keyboard interaction
- Use approved responsive patterns
- Use the `riv-` namespace
- Follow the content guidance associated with each component
- Keep components on supported versions
- Review deprecation notices before upgrading
- Test complete pages, not only isolated components

An approved component **must not** be copied and modified into a department-specific variation. Needed improvements **must** be proposed to the shared design system so all departments can benefit.

---

## 7. Controlled customization matrix

| Area | Allowed | Requires review | Prohibited |
| --- | --- | --- | --- |
| Content | Department-specific public content | Specialized legal or emergency language | Internal instructions or filler copy |
| Photography | Approved relevant photography | New illustration style | Unlicensed or unrelated stock imagery |
| Color | Approved semantic and accent tokens | New campaign palette | Unapproved hex values |
| Typography | Approved type styles | Specialized data-display treatment | New font families |
| Layout | Approved grid and section compositions | New reusable section pattern | Independent grid system |
| Components | Documented variants | New component proposal | Forked or duplicated components |
| Motion | Approved motion tokens | New scroll behavior | Scroll hijacking or inaccessible motion |
| Liquid Civic | Approved documented surfaces | New glass application | Glass behind critical content |
| Icons | Approved Font Awesome or core SVG icons | New icon category | Decorative or unexplained icon systems |

---

## 8. Standard page templates

Approved citywide templates **must** exist for:

1. Department homepage  
2. Standard content page  
3. Service landing page  
4. Individual service page  
5. Permit or application page  
6. Public notice  
7. Emergency information page  
8. Meeting and agenda page  
9. Event page  
10. Facility or location page  
11. News article  
12. Public report  
13. Recruitment campaign  
14. Community program  
15. Contact directory  
16. Document repository  
17. Resident service-request page  

Each template **must** define required/optional components, heading structure, content order, recommended length, navigation and mobile behavior, accessibility requirements, prohibited patterns, a complete realistic example, and a Drupal implementation example.

Designers **may** rearrange optional sections when the user’s task benefits. Required navigation, page identification, accessibility, and service information **must** remain predictable.

---

## 9. Professional design review process

Citywide review workflow:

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

Every review **must** evaluate citywide visual consistency, civic purpose, content clarity, heading structure, component usage, mobile usability, keyboard usability, screen-reader behavior, zoom and reflow, contrast, focus visibility, motion preferences, performance, browser compatibility, Drupal/theme compatibility, and analytics or privacy implications (if applicable).

Use `CITYWIDE_DESIGN_REVIEW_CHECKLIST.md` and the documentation checklist page.

---

## 10. New-component proposal process

A designer **may** propose a new component only when:

- No existing component solves the identified civic need  
- The need occurs or is likely to occur across multiple pages or departments  
- The proposed component does not duplicate an existing pattern  
- The public benefit is clearly documented  
- Content, mobile, and accessibility behavior are defined  
- Maintenance responsibility is identified  
- Performance impact is acceptable  

Every proposal **must** include: problem statement, public audience, primary civic task, research or evidence, existing-pattern analysis, content model, wireframe or prototype, required states, accessibility specification, responsive specification, technical API, example City use cases, and testing plan.

New components **must** enter the shared library. Isolated department-only copies of reusable interface patterns **must not** be approved.

---

## 11. Exception process

Exceptions **must** be rare, documented, temporary where possible, and approved before launch.

Every exception request **must** include: requested deviation; business or public-service reason; components or pages affected; why approved patterns are insufficient; accessibility impact; brand and consistency impact; maintenance impact; proposed mitigation; responsible owner; expiration or review date.

No exception **may**:

- Reduce WCAG 2.2 AA conformance  
- Remove keyboard access  
- Obscure focus  
- Introduce an inaccessible color combination  
- Replace required City identification  
- Make emergency information harder to find  
- Create misleading interaction behavior  
- Circumvent security or privacy requirements  

Approved exceptions **must** be recorded in `EXCEPTIONS_LOG.md`.

---

## 12. Legacy website transition

Remediation priority:

1. Critical accessibility barriers  
2. Emergency and public-safety information  
3. High-use resident services  
4. Forms and application processes  
5. Headers, navigation, search, and footers  
6. Typography, color, buttons, and form controls  
7. Page templates and section layouts  
8. Lower-traffic legacy content  

New pages and materially redesigned pages **must** conform immediately. Existing pages **should** be migrated through planned releases without delaying critical accessibility corrections.

Use the citywide website inventory template and migration scorecard shipped with Riverside Civic UI documentation.

---

## 13. Compliance levels

### Required Compliance

Mandatory for every City website: branding, typography, color, accessibility, header and footer, navigation, grid, buttons, forms, alerts, focus behavior, mobile behavior, and core Riverside Civic UI components.

### Template Compliance

Required for new sites, redesigned sites, and major new sections: approved page templates, section patterns, content standards, standardized service and department structures, and complete responsive and accessibility testing.

### Full Design-System Compliance

Required for flagship redesigns and newly developed City platforms: current Riverside Civic UI release; no undocumented component forks; automated accessibility testing; component-registry alignment; performance budgets; documented design review; complete template and policy compliance.

### Scorecard outcomes

- **Compliant**  
- **Compliant with documented exceptions**  
- **Remediation required**  
- **Launch blocking**  

Accessibility failures that prevent task completion are always **launch blocking**.

---

## 14. Vendor and contractor requirements

Vendor statements of work and technical requirements **should** require:

- Riverside Civic UI adoption  
- Citywide policy compliance  
- WCAG 2.2 AA conformance  
- Semantic, maintainable code  
- Use of approved tokens and components  
- Delivery of unminified source files  
- Automated test results  
- Accessibility documentation  
- No proprietary component lock-in without approval  
- No inaccessible third-party dependency  
- No unauthorized tracking  
- Documentation for all approved deviations  
- City ownership or appropriate licensing of deliverables  

Use the vendor-compliance checklist in the documentation site.

---

## 15. Automated policy enforcement

`pnpm policy:check` **must** identify (at minimum):

- Unapproved font families  
- Unapproved hard-coded brand colors  
- Unprefixed public classes  
- Duplicated component implementations  
- Missing component-registry entries  
- Missing accessibility documentation  
- Missing Drupal examples  
- Missing civic-purpose metadata  
- Unauthorized motion values  
- Glass effects without fallbacks  
- Nonstandard breakpoints  
- Missing reduced-motion handling  
- Ambiguous links  
- Empty accessible names  
- Improper heading structure  
- Page templates missing required components  

Automated checks supplement professional review; they do not replace manual design, content, mobile, or accessibility evaluation.

---

## 16. Policy ownership and maintenance

Review this policy:

- With every major Riverside Civic UI release  
- When City branding changes  
- When accessibility requirements change  
- When recurring design exceptions reveal a missing shared pattern  
- At least once every twelve months  

All updates **must** be version controlled and communicated through the documentation website and changelog.

### Change history

| Version | Date | Summary |
| --- | --- | --- |
| 1.0.0 | 2026-08-10 | Initial citywide digital design and experience policy |

### Related standards

- `ARCHITECTURE.md`
- `DESIGN-PRINCIPLES.md`
- `ACCESSIBILITY.md`
- Riverside Civic UI component documentation
- WCAG 2.2

### Contact / contribution

Propose policy or component changes through the Riverside Civic UI contribution process documented in `CONTRIBUTING.md`.

---

## 17. Required outcome

Different designers, departments, internal teams, and outside vendors **must** be able to create distinct pages for different civic purposes while producing **one recognizable City of Riverside digital experience**.

A resident moving from a Parks page to a Finance service, Fire recruitment page, public meeting notice, utility form, or community program **must** encounter consistent City identification, navigation logic, typography, color usage, buttons, forms, alerts, focus behavior, responsive behavior, accessibility, content clarity, and interaction patterns.

Uniformity is achieved through shared foundations, approved components, templates, governance, and review—not by forcing every department page into an identical generic layout.
