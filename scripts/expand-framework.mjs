import fs from 'fs';
import path from 'path';

const root = process.cwd();

function write(rel, content) {
  const p = path.join(root, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content);
  console.log('wrote', rel);
}

write(
  'packages/core/src/scss/components/_buttons.scss',
  `// Example: <button class="riv-btn riv-btn--primary">Pay Utility Bill</button>
.riv-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--riv-space-2);
  min-height: 2.75rem;
  min-width: 2.75rem;
  padding: var(--riv-space-2) var(--riv-space-4);
  border: 2px solid transparent;
  border-radius: 0.25rem;
  font-family: var(--riv-font-heading);
  font-weight: var(--riv-font-weight-medium);
  font-size: var(--riv-font-size-base);
  line-height: var(--riv-line-height-snug);
  cursor: pointer;
  text-decoration: none;
  transition:
    background var(--riv-duration-fast) var(--riv-ease-standard),
    border-color var(--riv-duration-fast) var(--riv-ease-standard),
    color var(--riv-duration-fast) var(--riv-ease-standard);
}

.riv-btn:disabled,
.riv-btn[aria-disabled='true'] {
  opacity: 0.55;
  cursor: not-allowed;
}

.riv-btn--primary {
  background: var(--riv-color-action-primary-bg);
  color: var(--riv-color-action-primary-text);
}

.riv-btn--primary:hover:not(:disabled) {
  filter: brightness(0.96);
}

.riv-btn--secondary {
  background: var(--riv-color-action-secondary-bg);
  color: var(--riv-color-action-secondary-text);
}

.riv-btn--secondary:hover:not(:disabled) {
  background: #002045;
}

.riv-btn--outline {
  background: transparent;
  border-color: var(--riv-color-navy);
  color: var(--riv-color-navy);
}

.riv-btn--outline:hover:not(:disabled) {
  background: var(--riv-color-bg-subtle);
}

.riv-btn--quiet {
  background: transparent;
  color: var(--riv-color-link);
}

.riv-btn--quiet:hover:not(:disabled) {
  text-decoration: underline;
}

.riv-btn--danger {
  background: var(--riv-color-error);
  color: #fff;
}

.riv-btn--icon {
  padding: var(--riv-space-2);
}

.riv-btn--sm {
  min-height: 2.25rem;
  font-size: var(--riv-font-size-sm);
  padding: var(--riv-space-1) var(--riv-space-3);
}

.riv-btn--lg {
  font-size: var(--riv-font-size-md);
  padding: var(--riv-space-3) var(--riv-space-5);
}

@media (prefers-reduced-motion: reduce) {
  .riv-btn {
    transition: none;
  }
}
`,
);

write(
  'packages/core/src/scss/components/_forms.scss',
  `// Forms — Riverside Public Works service request patterns
.riv-field {
  margin-block-end: var(--riv-space-4);
}

.riv-label {
  display: block;
  font-weight: var(--riv-font-weight-medium);
  margin-block-end: var(--riv-space-1);
}

.riv-label--required::after {
  content: ' *';
  color: var(--riv-color-error);
}

.riv-label--optional::after {
  content: ' (optional)';
  font-weight: var(--riv-font-weight-normal);
  color: var(--riv-color-text-muted);
  font-size: var(--riv-font-size-sm);
}

.riv-hint {
  font-size: var(--riv-font-size-sm);
  color: var(--riv-color-text-muted);
  margin-block-start: var(--riv-space-1);
}

.riv-error {
  font-size: var(--riv-font-size-sm);
  color: var(--riv-color-error);
  margin-block-start: var(--riv-space-1);
}

.riv-input,
.riv-textarea,
.riv-select,
.riv-search {
  width: 100%;
  min-height: 2.75rem;
  padding: var(--riv-space-2) var(--riv-space-3);
  border: 1px solid var(--riv-color-border);
  border-radius: 0.25rem;
  background: var(--riv-color-bg);
  color: var(--riv-color-text);
  font: inherit;
}

.riv-textarea {
  min-height: 8rem;
  resize: vertical;
}

.riv-input:focus,
.riv-textarea:focus,
.riv-select:focus,
.riv-search:focus {
  border-color: var(--riv-color-teal);
  outline: none;
  box-shadow: var(--riv-focus-shadow);
}

.riv-input[aria-invalid='true'],
.riv-textarea[aria-invalid='true'],
.riv-select[aria-invalid='true'],
.riv-search[aria-invalid='true'] {
  border-color: var(--riv-color-error);
}

.riv-input:disabled,
.riv-textarea:disabled,
.riv-select:disabled,
.riv-search:disabled,
.riv-input[readonly],
.riv-textarea[readonly] {
  background: var(--riv-color-bg-subtle);
  opacity: 0.85;
  cursor: not-allowed;
}

.riv-input-group {
  display: flex;
  align-items: stretch;
}

.riv-input-group__prefix,
.riv-input-group__suffix {
  display: flex;
  align-items: center;
  padding-inline: var(--riv-space-3);
  background: var(--riv-color-bg-subtle);
  border: 1px solid var(--riv-color-border);
  font-size: var(--riv-font-size-sm);
  white-space: nowrap;
}

.riv-input-group__prefix {
  border-inline-end: 0;
  border-start-start-radius: 0.25rem;
  border-end-start-radius: 0.25rem;
}

.riv-input-group__suffix {
  border-inline-start: 0;
  border-start-end-radius: 0.25rem;
  border-end-end-radius: 0.25rem;
}

.riv-input-group .riv-input {
  border-radius: 0;
  flex: 1;
}

.riv-check,
.riv-radio {
  display: flex;
  gap: var(--riv-space-2);
  align-items: flex-start;
  margin-block-end: var(--riv-space-2);
  min-height: 2.75rem;
}

.riv-check input,
.riv-radio input {
  margin-block-start: 0.35rem;
  inline-size: 1.125rem;
  block-size: 1.125rem;
  accent-color: var(--riv-color-teal);
}

.riv-switch {
  display: inline-flex;
  align-items: center;
  gap: var(--riv-space-2);
  min-height: 2.75rem;
}

.riv-switch input {
  appearance: none;
  width: 2.75rem;
  height: 1.5rem;
  background: var(--riv-color-border);
  border-radius: 999px;
  position: relative;
  cursor: pointer;
}

.riv-switch input::before {
  content: '';
  position: absolute;
  width: 1.125rem;
  height: 1.125rem;
  background: #fff;
  border-radius: 50%;
  inset-block-start: 0.1875rem;
  inset-inline-start: 0.1875rem;
  transition: transform var(--riv-duration-fast);
}

.riv-switch input:checked {
  background: var(--riv-color-teal);
}

.riv-switch input:checked::before {
  transform: translateX(1.25rem);
}

.riv-switch input:focus-visible {
  outline: none;
  box-shadow: var(--riv-focus-shadow);
}

@media (prefers-reduced-motion: reduce) {
  .riv-switch input::before {
    transition: none;
  }
}

.riv-range {
  width: 100%;
  accent-color: var(--riv-color-teal);
  min-height: 2.75rem;
}

.riv-file {
  font-size: var(--riv-font-size-sm);
}

.riv-fieldset {
  border: 1px solid var(--riv-color-border);
  border-radius: 0.25rem;
  padding: var(--riv-space-4);
  margin-block-end: var(--riv-space-4);
}

.riv-fieldset legend {
  font-weight: var(--riv-font-weight-medium);
  padding-inline: var(--riv-space-2);
}

.riv-form-section {
  margin-block-end: var(--riv-space-6);
  padding-block-end: var(--riv-space-4);
  border-block-end: 1px solid var(--riv-color-border);
}

.riv-form-section__title {
  font-size: var(--riv-font-size-lg);
  margin-block-end: var(--riv-space-3);
}

.riv-error-summary {
  padding: var(--riv-space-4);
  border: 2px solid var(--riv-color-error);
  border-radius: 0.25rem;
  background: #ffebee;
  margin-block-end: var(--riv-space-4);
}

.riv-error-summary__title {
  margin: 0;
  color: var(--riv-color-error);
  font-size: var(--riv-font-size-md);
}

.riv-error-summary ul {
  margin: var(--riv-space-2) 0 0;
  padding-inline-start: var(--riv-space-5);
}

.riv-form--compact .riv-field {
  margin-block-end: var(--riv-space-2);
}

.riv-form--comfortable .riv-field {
  margin-block-end: var(--riv-space-5);
}

.riv-search-field {
  display: flex;
  gap: var(--riv-space-2);
  align-items: stretch;
}

.riv-search-field .riv-search {
  flex: 1;
}
`,
);

write(
  'packages/core/src/tests/contrast.test.ts',
  `import { describe, expect, it } from 'vitest';
import {
  contrastRatio,
  meetsWcagAa,
  PROHIBITED_PAIRINGS,
  REQUIRED_PAIRINGS,
} from '../ts/utils/contrast.js';

describe('WCAG contrast pairings', () => {
  for (const pairing of REQUIRED_PAIRINGS) {
    it(\`passes AA: \${pairing.name}\`, () => {
      expect(meetsWcagAa(pairing.fg, pairing.bg, pairing.largeText)).toBe(true);
      expect(contrastRatio(pairing.fg, pairing.bg)).toBeGreaterThan(
        pairing.largeText ? 3 : 4.5,
      );
    });
  }

  for (const pairing of PROHIBITED_PAIRINGS) {
    it(\`documents failure for prohibited: \${pairing.name}\`, () => {
      expect(meetsWcagAa(pairing.fg, pairing.bg, false)).toBe(false);
    });
  }
});
`,
);

write(
  'packages/core/src/tests/accordion.test.ts',
  `import { describe, expect, it, beforeEach, afterEach } from 'vitest';
import { Accordion } from '../ts/components/accordion.js';

describe('Accordion', () => {
  let root: HTMLElement;
  let accordion: Accordion;

  beforeEach(() => {
    document.body.innerHTML = \`
      <div data-riv-accordion id="faq">
        <button type="button" data-riv-accordion-trigger aria-controls="p1" aria-expanded="false">Hours</button>
        <div id="p1" hidden>City Hall is open weekdays 8 a.m. to 5 p.m.</div>
        <button type="button" data-riv-accordion-trigger aria-controls="p2" aria-expanded="false">Utilities</button>
        <div id="p2" hidden>Pay your Riverside Public Utilities bill online.</div>
      </div>
    \`;
    root = document.getElementById('faq')!;
    accordion = new Accordion(root);
    accordion.init();
  });

  afterEach(() => {
    accordion.destroy();
    document.body.innerHTML = '';
  });

  it('toggles aria-expanded and panel visibility', () => {
    const trigger = root.querySelector<HTMLButtonElement>('[aria-controls="p1"]')!;
    const panel = document.getElementById('p1')!;
    trigger.click();
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(panel.hidden).toBe(false);
    trigger.click();
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(panel.hidden).toBe(true);
  });

  it('supports arrow key navigation between triggers', () => {
    const triggers = root.querySelectorAll<HTMLButtonElement>('[data-riv-accordion-trigger]');
    triggers[0].focus();
    root.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    expect(document.activeElement).toBe(triggers[1]);
    root.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    expect(document.activeElement).toBe(triggers[0]);
  });

  it('destroy removes listeners', () => {
    accordion.destroy();
    const trigger = root.querySelector<HTMLButtonElement>('[aria-controls="p1"]')!;
    const panel = document.getElementById('p1')!;
    trigger.click();
    expect(panel.hidden).toBe(true);
  });

  it('supports multiple instances', () => {
    document.body.insertAdjacentHTML(
      'beforeend',
      \`<div data-riv-accordion id="faq2">
        <button type="button" data-riv-accordion-trigger aria-controls="q1" aria-expanded="false">Q</button>
        <div id="q1" hidden>A</div>
      </div>\`,
    );
    const root2 = document.getElementById('faq2')!;
    const a2 = new Accordion(root2);
    a2.init();
    root2.querySelector('button')!.click();
    expect(document.getElementById('q1')!.hidden).toBe(false);
    a2.destroy();
  });
});
`,
);

write(
  'packages/core/src/tests/dialog.test.ts',
  `import { describe, expect, it, beforeEach, afterEach, vi } from 'vitest';
import { Dialog } from '../ts/components/dialog.js';

describe('Dialog', () => {
  let dialogEl: HTMLDialogElement;
  let dialog: Dialog;

  beforeEach(() => {
    HTMLDialogElement.prototype.showModal = vi.fn(function (this: HTMLDialogElement) {
      this.open = true;
    });
    HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
      this.open = false;
      this.dispatchEvent(new Event('close'));
    });

    document.body.innerHTML = \`
      <button type="button" data-riv-dialog-trigger="confirm">Open</button>
      <dialog id="confirm" data-riv-dialog>
        <h2>Confirm payment</h2>
        <button type="button" data-riv-dialog-close>Cancel</button>
      </dialog>
    \`;
    dialogEl = document.getElementById('confirm') as HTMLDialogElement;
    dialog = new Dialog(dialogEl);
    dialog.init();
  });

  afterEach(() => {
    dialog.destroy();
    document.body.innerHTML = '';
  });

  it('opens and restores focus on close', () => {
    const trigger = document.querySelector<HTMLButtonElement>('[data-riv-dialog-trigger]')!;
    trigger.focus();
    dialog.open();
    expect(dialogEl.open).toBe(true);
    dialog.close();
    expect(dialogEl.open).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });
});
`,
);

function componentDoc(title, extras = '') {
  return `---
layout: ../../layouts/DocLayout.astro
title: ${title}
description: ${title} component for Riverside Civic UI
---

# ${title}

## Use when

- Residents need a clear, predictable ${title.toLowerCase()} pattern on City of Riverside websites.
- An approved Riverside Civic UI solution already exists for the task.

## Avoid when

- A simpler native HTML control meets the need without custom behavior.
- You would fork this component into a department-only variation (propose shared improvements instead).

## Keyboard interaction

| Key | Action |
| --- | --- |
| Tab | Move focus to the next focusable control |
| Shift+Tab | Move focus to the previous focusable control |
| Enter / Space | Activate buttons, links, and disclosure triggers |
| Escape | Close dialogs, menus, and drawers where documented |
| Arrow keys | Move between related controls (accordion, tabs, menus) where documented |

## Accessibility notes

- Prefer native HTML elements before ARIA.
- Provide visible focus (≥ 3px effective ring).
- Do not rely on color alone for state.
- Keep labels persistent; placeholders never replace labels.
- Test with keyboard, zoom, and reduced motion.

## Drupal

Paste body-only markup into a Drupal source field after the Riverside Civic UI library is attached. Do not import Bootstrap, jQuery, or sitewide theme assets in the body field.

## Status

Stable — see the [component status matrix](/components/).

${extras}
`;
}

const components = [
  [
    'buttons',
    'Buttons',
    `## Variants

- \`riv-btn--primary\` — Gold background, Navy text (never Gold text on white)
- \`riv-btn--secondary\` — Navy background, white text
- \`riv-btn--outline\`, \`riv-btn--quiet\`, \`riv-btn--danger\`, \`riv-btn--icon\`

\`\`\`html
<button type="button" class="riv-btn riv-btn--primary">Pay utility bill</button>
<a class="riv-btn riv-btn--secondary" href="/permits/">Start a permit application</a>
\`\`\`
`,
  ],
  [
    'forms',
    'Forms',
    `## Error summary

\`\`\`html
<div class="riv-error-summary" role="alert" tabindex="-1">
  <h2 class="riv-error-summary__title">There are 2 problems with this service request</h2>
  <ul>
    <li><a href="#address">Enter the service address</a></li>
    <li><a href="#issue">Describe the issue</a></li>
  </ul>
</div>
\`\`\`
`,
  ],
  [
    'accordion',
    'Accordion',
    `## Markup

\`\`\`html
<div data-riv-accordion>
  <h3>
    <button type="button" data-riv-accordion-trigger aria-expanded="false" aria-controls="faq-hours">
      What are City Hall hours?
    </button>
  </h3>
  <div id="faq-hours" hidden>
    <p>City Hall is open Monday through Friday, 8 a.m. to 5 p.m.</p>
  </div>
</div>
\`\`\`
`,
  ],
  ['dialog', 'Dialog', 'Uses native `<dialog>` with focus trap, Escape, and focus restoration.'],
  ['alerts', 'Alerts', 'Includes emergency alert and sitewide notification banner patterns.'],
  [
    'navigation',
    'Navigation',
    'Skip link, header, utility nav, primary nav, mega menu, mobile drawer, breadcrumb, side nav, section nav, footer, language selection.',
  ],
  ['tabs', 'Tabs', 'Arrow-key tabs with aria-selected synchronization.'],
  ['tables', 'Tables', 'Responsive and sortable enhancements with announced sort state.'],
  ['badges', 'Badges', 'Status indicators that never rely on color alone.'],
  ['breadcrumbs', 'Breadcrumbs', 'Current page indicated with aria-current="page".'],
  ['pagination', 'Pagination', 'Accessible current page and next/previous labels.'],
];

for (const [slug, title, extras] of components) {
  write(`apps/docs/src/pages/components/${slug}.md`, componentDoc(title, extras));
}

write(
  'apps/docs/src/pages/components/cards.md',
  `---
layout: ../../layouts/DocLayout.astro
title: Cards (restricted)
description: Cards are restricted in Riverside Civic UI
---

# Cards (restricted)

Riverside Civic UI is **not** a card-heavy framework.

## Use when

- A self-contained grouped interactive object genuinely requires a bounded container (rare).

## Avoid when

- Presenting service indexes, news, events, notices, or department content — prefer listings, editorial splits, content bands, and feature mosaics instead.

Informational containers must not lift, float, scale, or gain dramatic shadows on hover. Non-clickable components must not appear interactive.
`,
);

const templates = [
  ['department-home', 'Department homepage', ['department masthead', 'primary nav', 'service index', 'CTA band', 'footer'], ['feature mosaic', 'news listing', 'events']],
  ['standard-content', 'Standard content page', ['breadcrumb', 'h1', 'content band', 'side nav optional'], ['related links listing']],
  ['service-landing', 'Service landing page', ['hero or masthead', 'service index', 'how-to steps'], ['FAQ', 'contact']],
  ['service', 'Individual service page', ['breadcrumb', 'h1', 'process steps', 'CTA'], ['documents', 'FAQ']],
  ['permit-application', 'Permit or application page', ['error summary', 'form sections', 'multi-step'], ['help callout']],
  ['public-notice', 'Public notice', ['public notice panel', 'dates', 'document list'], ['contact']],
  ['emergency', 'Emergency information page', ['emergency alert', 'status message', 'actions'], ['updates listing']],
  ['meeting-agenda', 'Meeting and agenda page', ['meeting listing', 'agenda documents', 'location'], ['live stream media']],
  ['event', 'Event page', ['event listing detail', 'date/time', 'location', 'CTA'], ['related events']],
  ['facility', 'Facility or location page', ['office hours', 'map/media', 'contact'], ['services offered']],
  ['news', 'News article', ['article header', 'byline/date', 'body measure'], ['related news listing']],
  ['report', 'Public report', ['document list', 'summary band', 'download'], ['charts in accessible tables']],
  ['recruitment', 'Recruitment campaign', ['hero', 'process steps', 'CTA'], ['benefits listing']],
  ['community-program', 'Community program', ['program summary', 'schedule', 'registration CTA'], ['FAQ']],
  ['contact-directory', 'Contact directory', ['directory listing', 'search'], ['department filters']],
  ['document-repository', 'Document repository', ['document list', 'search', 'filters'], ['pagination']],
  ['service-request', 'Resident service-request page', ['form', 'error summary', 'confirmation pattern'], ['report issue callout']],
];

write(
  'apps/docs/src/pages/templates/index.md',
  `---
layout: ../../layouts/DocLayout.astro
title: Page templates
description: Approved citywide page templates for Riverside Civic UI
---

# Approved citywide page templates

These templates implement the [Citywide Digital Design and Experience Policy](/standards/citywide-design-policy/). Designers may rearrange optional sections when the user task benefits, but required navigation, page identification, accessibility, and service information must remain predictable.

${templates.map(([slug, name]) => `- [${name}](/templates/${slug}/)`).join('\n')}
`,
);

for (const [slug, name, required, optional] of templates) {
  write(
    `apps/docs/src/pages/templates/${slug}.md`,
    `---
layout: ../../layouts/DocLayout.astro
title: ${name}
description: ${name} template for City of Riverside websites
---

# ${name}

## Required components

${required.map((c) => `- ${c}`).join('\n')}

## Optional components

${optional.map((c) => `- ${c}`).join('\n')}

## Heading structure

1. Skip link
2. Site/department header
3. Breadcrumb (where nested)
4. One \`h1\` naming the page task
5. Section \`h2\`/\`h3\` for content blocks

## Content order

1. Identify the City and page purpose
2. Present the primary resident task
3. Provide supporting details, documents, and contacts
4. Offer related services without competing CTAs

## Navigation and mobile

- Sticky/header patterns must not obscure focus
- Mobile drawer uses documented Riverside Civic UI behavior
- Touch targets prefer 44×44 CSS pixels

## Accessibility requirements

- WCAG 2.2 AA
- Keyboard operable
- Error summaries for forms
- Descriptive links
- Reduced motion and reduced transparency respected

## Prohibited patterns

- Card-heavy layouts for informational content
- Unapproved fonts or brand colors
- Glass behind dense body copy without opaque fallback
- Department-specific forks of shared components

## Realistic example (body markup)

\`\`\`html
<section class="riv-section">
  <div class="riv-container">
    <nav class="riv-breadcrumb" aria-label="Breadcrumb">
      <ol>
        <li><a href="/">City of Riverside</a></li>
        <li aria-current="page">${name}</li>
      </ol>
    </nav>
    <h1>${name}</h1>
    <p class="riv-measure">Residents can complete this civic task using approved Riverside Civic UI patterns.</p>
  </div>
</section>
\`\`\`

## Drupal

Attach the \`riverside_civic_ui\` library in your theme, then paste body-only markup into the source field. See [Drupal integration](/integration/drupal/).
`,
  );
}

write(
  'apps/docs/src/pages/getting-started.md',
  `---
layout: ../layouts/DocLayout.astro
title: Getting started
description: Start building with Riverside Civic UI
---

# Getting started

Riverside Civic UI (\`@riverside/civic-ui\`) is the City of Riverside design system for public websites and digital services.

## 1. Choose an integration path

- **npm** for applications and modern build pipelines — see [Installation](/installation/)
- **Static CSS/JS** for simple sites and Drupal libraries — see [CDN / static files](/cdn/) and [Download](/download/)
- **Sass tokens** for theming and customization — see [Sass usage](/sass/)

## 2. Load the right CSS build

| Build | Use when |
| --- | --- |
| \`riv.min.css\` | Full framework |
| \`riv-components.min.css\` | Coexistence with an existing theme (including Bootstrap 3) |
| \`riv-base.min.css\` | Optional typography/base only |
| \`riv-grid.min.css\` | Standalone grid |
| \`riv-utilities.min.css\` | Optional utilities |

## 3. Progressive enhancement

Valid HTML must work before JavaScript initializes. Import components from \`@riverside/civic-ui\` or individual entry points such as \`@riverside/civic-ui/accordion\`.

## 4. Follow the citywide policy

All new City interfaces must follow the [Citywide Digital Design and Experience Policy](/standards/citywide-design-policy/).

## 5. Verify accessibility

Treat WCAG 2.2 AA as release-blocking. Use keyboard tests, axe, contrast checks, and the design review checklist before launch.
`,
);

write(
  'apps/docs/src/pages/installation.md',
  `---
layout: ../layouts/DocLayout.astro
title: Installation
description: Install Riverside Civic UI with npm or pnpm
---

# Installation

\`\`\`bash
pnpm add @riverside/civic-ui
# or
npm install @riverside/civic-ui
\`\`\`

## Import CSS and JavaScript

\`\`\`js
import '@riverside/civic-ui/css';
import { Accordion, Dialog, MobileNavigation } from '@riverside/civic-ui';
\`\`\`

## Individual component imports

\`\`\`js
import { Accordion } from '@riverside/civic-ui/accordion';
\`\`\`

## Sass

\`\`\`scss
@use '@riverside/civic-ui/scss';
\`\`\`

## Peer expectations

- No React, Vue, Angular, jQuery, Tailwind, or Bootstrap runtime dependency
- Local Lato and Open Sans WOFF2 fonts ship with the package (SIL OFL)
- License for the package itself must be selected before public npm distribution — see \`LICENSE-DECISION.md\`
`,
);

write(
  'apps/docs/src/pages/foundations/color.md',
  `---
layout: ../../layouts/DocLayout.astro
title: Color
description: Riverside brand colors, semantic tokens, and contrast rules
---

# Color

## Brand colors

| Name | Hex | Role |
| --- | --- | --- |
| Riverside Navy | \`#002856\` | Primary brand |
| Riverside Gold | \`#ECAA00\` | Accent and primary CTA surface |
| Riverside Teal | \`#007582\` | Secondary accent |
| Riverside Dark Teal | \`#005870\` | Dark teal surfaces |

## Non-negotiable rules

- **Never** use Riverside Gold as normal-sized text on white.
- Prefer Riverside Navy text on Gold.
- Use white on Navy or approved dark Teal only after contrast verification.
- Do not rely on color alone to communicate state.

## Semantic tokens

CSS custom properties use the \`--riv-\` prefix, including text, background, border, link, focus, success, warning, danger, information, and disabled states.

Automated contrast tests in \`packages/core\` verify documented pairings against WCAG 2.2 AA.
`,
);

write(
  'apps/docs/src/pages/foundations/liquid-civic.md',
  `---
layout: ../../layouts/DocLayout.astro
title: Liquid Civic
description: Glass and translucency guidelines for Riverside Civic UI
---

# Liquid Civic

Liquid Civic is the original visual language for restrained glass and river-inspired layering.

## Approved uses

Sticky navigation, utility bars, section navigation, compact overlays, dialog chrome, selected controls, special feature surfaces, and transitional layers between major sections.

## Requirements

- Opaque high-contrast fallback for every glass surface
- \`@supports\` for \`backdrop-filter\`
- \`prefers-reduced-transparency\` and \`.riv-reduce-transparency\`
- Forced-colors / Windows High Contrast usability
- Never depend on blur alone to separate text from background
- No expensive full-page backdrop filters
- No glass behind dense body copy without a solid fallback

## Example

\`\`\`html
<header class="riv-header riv-glass">...</header>
\`\`\`
`,
);

const checklist = fs.readFileSync(path.join(root, 'CITYWIDE_DESIGN_REVIEW_CHECKLIST.md'), 'utf8');
write(
  'apps/docs/src/pages/standards/design-review-checklist.md',
  `---
layout: ../../layouts/DocLayout.astro
title: Design review checklist
description: Citywide design review checklist for Riverside digital experiences
---

${checklist}
`,
);

const vendor = fs.readFileSync(path.join(root, 'VENDOR_COMPLIANCE_CHECKLIST.md'), 'utf8');
write(
  'apps/docs/src/pages/standards/vendor-checklist.md',
  `---
layout: ../../layouts/DocLayout.astro
title: Vendor compliance checklist
description: Vendor and contractor compliance checklist
---

${vendor}
`,
);

write(
  'apps/docs/src/pages/standards/compliance-scorecard.md',
  `---
layout: ../../layouts/DocLayout.astro
title: Compliance scorecard
description: Riverside citywide digital design compliance scorecard
---

# Compliance scorecard

Use this scorecard during design review and launch approval.

## Levels evaluated

1. **Required Compliance** — branding, typography, color, accessibility, header/footer, navigation, grid, buttons, forms, alerts, focus, mobile, core components
2. **Template Compliance** — approved templates, section patterns, content standards, responsive and accessibility testing
3. **Full Design-System Compliance** — current Riverside Civic UI release, no undocumented forks, automated a11y, registry alignment, performance budgets, documented review

## Outcome

| Outcome | Meaning |
| --- | --- |
| Compliant | Meets the required level with no open issues |
| Compliant with documented exceptions | Approved exceptions recorded in the exceptions log |
| Remediation required | Fix before broad rollout; may ship only if not launch-blocking |
| Launch blocking | Must fix before public launch — always includes accessibility failures that prevent task completion |

## Quick scorecard

- [ ] Required Compliance met
- [ ] Template Compliance met (if applicable)
- [ ] Full Design-System Compliance met (if applicable)
- [ ] Exceptions documented
- [ ] Accessibility task completion verified
`,
);

write(
  'apps/docs/src/pages/standards/exceptions.md',
  `---
layout: ../../layouts/DocLayout.astro
title: Exceptions
description: Exception process for the citywide design policy
---

# Exceptions

Exceptions must be rare, documented, temporary where possible, and approved before launch.

## Request must include

Requested deviation; business or public-service reason; components or pages affected; why approved patterns are insufficient; accessibility impact; brand and consistency impact; maintenance impact; proposed mitigation; responsible owner; expiration or review date.

## Hard limits

No exception may reduce WCAG 2.2 AA conformance, remove keyboard access, obscure focus, introduce inaccessible color, replace required City identification, make emergency information harder to find, create misleading interaction behavior, or circumvent security or privacy requirements.

Repository log: \`EXCEPTIONS_LOG.md\` (currently no exceptions recorded).
`,
);

write(
  'examples/drupal/form-error-summary.html',
  `<!-- Drupal body/source field example: service request error summary -->
<div class="riv-error-summary" role="alert" tabindex="-1">
  <h2 class="riv-error-summary__title">There is a problem with this service request</h2>
  <ul>
    <li><a href="#service-address">Enter the service address in Riverside</a></li>
  </ul>
</div>
<div class="riv-field">
  <label class="riv-label riv-label--required" for="service-address">Service address</label>
  <input class="riv-input" id="service-address" name="service-address" type="text" aria-invalid="true" aria-describedby="service-address-error">
  <p class="riv-error" id="service-address-error">Enter a street address within City of Riverside limits.</p>
</div>
`,
);

// Patch bootstrap fixture
const bsPath = path.join(root, 'examples/bootstrap-3-compatibility/index.html');
let bs = fs.readFileSync(bsPath, 'utf8');
if (!bs.includes('riv grid span 6')) {
  bs = bs.replace(
    '</main>',
    `    <div class="demo-row">
      <h2>Grids</h2>
      <div class="row">
        <div class="col-sm-6"><div class="well">Bootstrap .col-sm-6</div></div>
        <div class="col-sm-6"><div class="well">Bootstrap .col-sm-6</div></div>
      </div>
      <div class="riv-grid" style="display:grid;grid-template-columns:repeat(12,1fr);gap:1rem;margin-top:1rem;">
        <div class="riv-col" style="grid-column:span 6;background:#e6ebf0;padding:.75rem;">riv grid span 6</div>
        <div class="riv-col" style="grid-column:span 6;background:#e6ebf0;padding:.75rem;">riv grid span 6</div>
      </div>
    </div>

    <div class="demo-row">
      <h2>Tables and forms</h2>
      <table class="table"><thead><tr><th>Bootstrap</th><th>Status</th></tr></thead><tbody><tr><td>Service request</td><td>Open</td></tr></tbody></table>
      <table class="riv-table"><thead><tr><th scope="col">Riverside Civic UI</th><th scope="col">Status</th></tr></thead><tbody><tr><td>Street light outage</td><td>Received</td></tr></tbody></table>
      <form style="margin-top:1rem;">
        <div class="form-group"><label for="bs-email">Bootstrap email</label><input class="form-control" id="bs-email" type="email"></div>
        <div class="riv-field"><label class="riv-label" for="riv-email">Riverside email</label><input class="riv-input" id="riv-email" type="email"></div>
      </form>
    </div>
</main>`,
  );
  fs.writeFileSync(bsPath, bs);
  console.log('patched bootstrap fixture');
}

console.log('expansion complete');
