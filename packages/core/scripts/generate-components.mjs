#!/usr/bin/env node
/**
 * Generates lean component SCSS partials for Riverside Civic UI.
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dir = resolve(__dirname, '../src/scss/components');
mkdirSync(dir, { recursive: true });

const components = {
  '_foundations.scss': `// Foundations — icon sizing, civic seal placeholder
.riv-seal { max-width: 120px; height: auto; }
.riv-kicker { font-size: var(--riv-font-size-sm); font-weight: var(--riv-font-weight-medium); text-transform: uppercase; letter-spacing: 0.05em; color: var(--riv-color-teal); }
`,

  '_buttons.scss': `// Example: <button class="riv-btn riv-btn--primary">Pay Utility Bill</button>
.riv-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--riv-space-2);
  padding: var(--riv-space-2) var(--riv-space-4);
  border: 2px solid transparent;
  border-radius: 0.25rem;
  font-family: var(--riv-font-heading);
  font-weight: var(--riv-font-weight-medium);
  font-size: var(--riv-font-size-base);
  line-height: var(--riv-line-height-snug);
  cursor: pointer;
  text-decoration: none;
  transition: background var(--riv-duration-fast) var(--riv-ease-standard);

  &:disabled, &[aria-disabled='true'] { opacity: 0.55; cursor: not-allowed; }
}

.riv-btn--primary { background: var(--riv-color-action-primary-bg); color: var(--riv-color-action-primary-text); }
.riv-btn--secondary { background: var(--riv-color-action-secondary-bg); color: var(--riv-color-action-secondary-text); }
.riv-btn--outline { background: transparent; border-color: var(--riv-color-navy); color: var(--riv-color-navy); }
.riv-btn--quiet { background: transparent; color: var(--riv-color-link); }
.riv-btn--danger { background: var(--riv-color-error); color: #fff; }
.riv-btn--icon { padding: var(--riv-space-2); border-radius: 50%; }
.riv-btn--sm { font-size: var(--riv-font-size-sm); padding: var(--riv-space-1) var(--riv-space-3); }
.riv-btn--lg { font-size: var(--riv-font-size-md); padding: var(--riv-space-3) var(--riv-space-5); }
`,

  '_button-groups.scss': `.riv-btn-group { display: inline-flex; flex-wrap: wrap; gap: var(--riv-space-2); }
.riv-btn-group--attached { gap: 0; .riv-btn { border-radius: 0; &:first-child { border-start-start-radius: 0.25rem; border-end-start-radius: 0.25rem; } &:last-child { border-start-end-radius: 0.25rem; border-end-end-radius: 0.25rem; } } }
`,

  '_text-links.scss': `.riv-text-link { font-weight: var(--riv-font-weight-medium); }
.riv-text-link--external::after { content: ' ↗'; font-size: 0.85em; }
.riv-text-link--document::before { content: '📄 '; }
`,

  '_badges.scss': `.riv-badge { display: inline-block; padding: 0.125rem 0.5rem; font-size: var(--riv-font-size-xs); font-weight: var(--riv-font-weight-medium); border-radius: 999px; background: var(--riv-color-bg-subtle); color: var(--riv-color-navy); }
.riv-badge--success { background: #e8f5e9; color: var(--riv-color-success); }
.riv-badge--warning { background: #fff3e0; color: var(--riv-color-warning); }
.riv-badge--error { background: #ffebee; color: var(--riv-color-error); }
`,

  '_tags.scss': `// Example: <span class="riv-tag" data-riv-tag-dismiss>Water Conservation<button aria-label="Remove">×</button></span>
.riv-tag { display: inline-flex; align-items: center; gap: var(--riv-space-1); padding: 0.125rem 0.5rem; background: var(--riv-color-bg-subtle); border: 1px solid var(--riv-color-border); border-radius: 999px; font-size: var(--riv-font-size-sm); }
.riv-tag button { background: none; border: 0; cursor: pointer; padding: 0 0.25rem; line-height: 1; }
`,

  '_progress.scss': `.riv-progress { appearance: none; width: 100%; height: 0.5rem; border: 0; border-radius: 999px; overflow: hidden; background: var(--riv-color-border); }
.riv-progress::-webkit-progress-bar { background: var(--riv-color-border); }
.riv-progress::-webkit-progress-value { background: var(--riv-color-teal); }
.riv-progress::-moz-progress-bar { background: var(--riv-color-teal); }
`,

  '_multi-step.scss': `.riv-multi-step { display: flex; gap: var(--riv-space-2); list-style: none; padding: 0; counter-reset: step; }
.riv-multi-step__item { flex: 1; text-align: center; font-size: var(--riv-font-size-sm); position: relative; padding-block-start: var(--riv-space-4); }
.riv-multi-step__item::before { counter-increment: step; content: counter(step); position: absolute; inset-block-start: 0; inset-inline-start: 50%; transform: translateX(-50%); width: 1.75rem; height: 1.75rem; line-height: 1.75rem; border-radius: 50%; background: var(--riv-color-border); }
.riv-multi-step__item[aria-current='step']::before { background: var(--riv-color-gold); color: var(--riv-color-navy); font-weight: var(--riv-font-weight-bold); }
`,

  '_loading.scss': `.riv-loading { display: inline-block; width: 1.25rem; height: 1.25rem; border: 2px solid var(--riv-color-border); border-block-start-color: var(--riv-color-teal); border-radius: 50%; animation: riv-spin var(--riv-duration-slow) linear infinite; }
@keyframes riv-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .riv-loading { animation: none; border-block-start-color: var(--riv-color-teal); } }
`,

  '_skeleton.scss': `.riv-skeleton { background: linear-gradient(90deg, var(--riv-color-bg-subtle) 25%, var(--riv-color-border) 50%, var(--riv-color-bg-subtle) 75%); background-size: 200% 100%; animation: riv-shimmer 1.5s infinite; border-radius: 0.25rem; min-height: 1rem; }
[aria-busy='true'] .riv-skeleton, .riv-skeleton[aria-busy='true'] { pointer-events: none; }
@keyframes riv-shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
@media (prefers-reduced-motion: reduce) { .riv-skeleton { animation: none; background: var(--riv-color-bg-subtle); } }
`,

  '_forms.scss': `// Forms — Riverside Public Works service request example
.riv-field { margin-block-end: var(--riv-space-4); }
.riv-label { display: block; font-weight: var(--riv-font-weight-medium); margin-block-end: var(--riv-space-1); }
.riv-label--required::after { content: ' *'; color: var(--riv-color-error); }
.riv-label--optional::after { content: ' (optional)'; font-weight: var(--riv-font-weight-normal); color: var(--riv-color-text-muted); font-size: var(--riv-font-size-sm); }
.riv-hint { font-size: var(--riv-font-size-sm); color: var(--riv-color-text-muted); margin-block-start: var(--riv-space-1); }
.riv-error { font-size: var(--riv-font-size-sm); color: var(--riv-color-error); margin-block-start: var(--riv-space-1); }
.riv-input, .riv-textarea, .riv-select { width: 100%; padding: var(--riv-space-2) var(--riv-space-3); border: 1px solid var(--riv-color-border); border-radius: 0.25rem; background: var(--riv-color-bg); color: var(--riv-color-text); }
.riv-input:focus, .riv-textarea:focus, .riv-select:focus { border-color: var(--riv-color-teal); outline: none; box-shadow: var(--riv-focus-shadow); }
.riv-input[aria-invalid='true'], .riv-textarea[aria-invalid='true'], .riv-select[aria-invalid='true'] { border-color: var(--riv-color-error); }
.riv-input:disabled, .riv-textarea:disabled, .riv-select:disabled, .riv-input[readonly] { background: var(--riv-color-bg-subtle); opacity: 0.8; }
.riv-input-group { display: flex; align-items: stretch; }
.riv-input-group__prefix, .riv-input-group__suffix { display: flex; align-items: center; padding-inline: var(--riv-space-3); background: var(--riv-color-bg-subtle); border: 1px solid var(--riv-color-border); font-size: var(--riv-font-size-sm); }
.riv-input-group__prefix { border-inline-end: 0; border-radius: 0.25rem 0 0 0.25rem; }
.riv-input-group__suffix { border-inline-start: 0; border-radius: 0 0.25rem 0.25rem 0; }
.riv-input-group .riv-input { border-radius: 0; flex: 1; }
.riv-check, .riv-radio { display: flex; gap: var(--riv-space-2); align-items: flex-start; margin-block-end: var(--riv-space-2); }
.riv-switch { display: inline-flex; align-items: center; gap: var(--riv-space-2); }
.riv-switch input { appearance: none; width: 2.5rem; height: 1.25rem; background: var(--riv-color-border); border-radius: 999px; position: relative; cursor: pointer; }
.riv-switch input::before { content: ''; position: absolute; width: 1rem; height: 1rem; background: #fff; border-radius: 50%; inset-block-start: 0.125rem; inset-inline-start: 0.125rem; transition: transform var(--riv-duration-fast); }
.riv-switch input:checked { background: var(--riv-color-teal); }
.riv-switch input:checked::before { transform: translateX(1.25rem); }
.riv-range { width: 100%; accent-color: var(--riv-color-teal); }
.riv-file { font-size: var(--riv-font-size-sm); }
.riv-fieldset { border: 1px solid var(--riv-color-border); border-radius: 0.25rem; padding: var(--riv-space-4); margin-block-end: var(--riv-space-4); }
.riv-fieldset legend { font-weight: var(--riv-font-weight-medium); padding-inline: var(--riv-space-2); }
.riv-form-section { margin-block-end: var(--riv-space-6); padding-block-end: var(--riv-space-4); border-block-end: 1px solid var(--riv-color-border); }
.riv-form-section__title { font-size: var(--riv-font-size-lg); margin-block-end: var(--riv-space-3); }
.riv-error-summary { padding: var(--riv-space-4); border: 2px solid var(--riv-color-error); border-radius: 0.25rem; background: #ffebee; margin-block-end: var(--riv-space-4); }
.riv-error-summary ul { margin: var(--riv-space-2) 0 0; padding-inline-start: var(--riv-space-5); }
.riv-form--compact .riv-field { margin-block-end: var(--riv-space-2); }
`,

  '_navigation.scss': `// Skip link
.riv-skip-link { position: absolute; inset-inline-start: var(--riv-space-3); inset-block-start: -100%; z-index: var(--riv-z-tooltip); padding: var(--riv-space-2) var(--riv-space-4); background: var(--riv-color-gold); color: var(--riv-color-navy); font-weight: var(--riv-font-weight-bold); text-decoration: none; }
.riv-skip-link:focus { inset-block-start: var(--riv-space-3); }

// Header
.riv-header { background: var(--riv-color-navy); color: var(--riv-color-text-inverse); }
.riv-header__inner { display: flex; align-items: center; justify-content: space-between; padding-block: var(--riv-space-3); gap: var(--riv-space-4); }
.riv-header__logo { font-family: var(--riv-font-heading); font-weight: var(--riv-font-weight-bold); color: inherit; text-decoration: none; }

// Utility nav
.riv-utility-nav ul { display: flex; flex-wrap: wrap; gap: var(--riv-space-3); list-style: none; padding: 0; font-size: var(--riv-font-size-sm); }
.riv-utility-nav a { color: inherit; text-decoration: none; &:hover { text-decoration: underline; } }

// Primary nav
.riv-primary-nav ul { display: flex; flex-wrap: wrap; gap: var(--riv-space-1); list-style: none; padding: 0; }
.riv-primary-nav a { display: block; padding: var(--riv-space-2) var(--riv-space-3); color: inherit; text-decoration: none; border-radius: 0.25rem; &:hover, &[aria-current='page'] { background: rgb(255 255 255 / 12%); } }

// Dropdown — data-riv-dropdown
.riv-dropdown { position: relative; display: inline-block; }
.riv-dropdown__menu { position: absolute; inset-inline-start: 0; inset-block-start: 100%; min-width: 12rem; padding: var(--riv-space-2); background: var(--riv-color-bg); border: 1px solid var(--riv-color-border); border-radius: 0.25rem; box-shadow: var(--riv-glass-shadow); z-index: var(--riv-z-dropdown); list-style: none; }
.riv-dropdown__menu[hidden] { display: none; }

// Mega menu — data-riv-mega-menu
.riv-mega-menu { position: relative; }
.riv-mega-menu__panel { position: absolute; inset-inline: 0; inset-block-start: 100%; padding: var(--riv-space-5); background: var(--riv-glass-bg); border-block-end: 1px solid var(--riv-color-border); z-index: var(--riv-z-dropdown); }
.riv-mega-menu__panel[hidden] { display: none; }
.riv-mega-menu__grid { display: grid; gap: var(--riv-space-4); grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); }

// Mobile drawer — data-riv-mobile-nav
.riv-mobile-nav__toggle { background: none; border: 0; color: inherit; cursor: pointer; padding: var(--riv-space-2); }
.riv-mobile-nav__drawer { position: fixed; inset: 0; z-index: var(--riv-z-modal); visibility: hidden; }
.riv-mobile-nav__drawer.is-open { visibility: visible; }
.riv-mobile-nav__overlay { position: absolute; inset: 0; background: rgb(0 0 0 / 50%); }
.riv-mobile-nav__panel { position: absolute; inset-block: 0; inset-inline-end: 0; width: min(320px, 85vw); background: var(--riv-color-bg); padding: var(--riv-space-4); overflow-y: auto; transform: translateX(100%); transition: transform var(--riv-duration-normal); }
.riv-mobile-nav__drawer.is-open .riv-mobile-nav__panel { transform: translateX(0); }

// Breadcrumb
.riv-breadcrumb ol { display: flex; flex-wrap: wrap; gap: var(--riv-space-1); list-style: none; padding: 0; font-size: var(--riv-font-size-sm); }
.riv-breadcrumb li:not(:last-child)::after { content: '/'; margin-inline-start: var(--riv-space-1); color: var(--riv-color-text-muted); }

// Side nav
.riv-side-nav ul { list-style: none; padding: 0; }
.riv-side-nav a { display: block; padding: var(--riv-space-2) var(--riv-space-3); text-decoration: none; color: var(--riv-color-text); border-inline-start: 3px solid transparent; &:hover, &[aria-current='page'] { background: var(--riv-color-bg-subtle); border-color: var(--riv-color-teal); } }

// Section nav
.riv-section-nav { position: sticky; inset-block-start: var(--riv-space-4); }
.riv-section-nav ul { list-style: none; padding: 0; font-size: var(--riv-font-size-sm); }
.riv-section-nav a { display: block; padding: var(--riv-space-1) var(--riv-space-2); text-decoration: none; color: var(--riv-color-text-muted); &[aria-current='true'] { color: var(--riv-color-navy); font-weight: var(--riv-font-weight-medium); border-inline-start: 2px solid var(--riv-color-gold); } }

// Tabs — data-riv-tabs
.riv-tabs__list { display: flex; flex-wrap: wrap; gap: var(--riv-space-1); border-block-end: 1px solid var(--riv-color-border); list-style: none; padding: 0; }
.riv-tabs__tab { padding: var(--riv-space-2) var(--riv-space-4); background: none; border: 0; border-block-end: 3px solid transparent; cursor: pointer; font-weight: var(--riv-font-weight-medium); color: var(--riv-color-text-muted); }
.riv-tabs__tab[aria-selected='true'] { color: var(--riv-color-navy); border-color: var(--riv-color-gold); }
.riv-tabs__panel[hidden] { display: none; }

// Pagination
.riv-pagination ul { display: flex; flex-wrap: wrap; gap: var(--riv-space-1); list-style: none; padding: 0; }
.riv-pagination a, .riv-pagination span { display: block; padding: var(--riv-space-2) var(--riv-space-3); border: 1px solid var(--riv-color-border); border-radius: 0.25rem; text-decoration: none; }
.riv-pagination [aria-current='page'] { background: var(--riv-color-navy); color: var(--riv-color-text-inverse); border-color: var(--riv-color-navy); }

// Back link, footer, language
.riv-back-link { display: inline-flex; align-items: center; gap: var(--riv-space-1); font-size: var(--riv-font-size-sm); }
.riv-footer { background: var(--riv-color-navy); color: var(--riv-color-text-inverse); padding-block: var(--riv-space-6); margin-block-start: var(--riv-space-7); }
.riv-footer a { color: inherit; }
.riv-footer__grid { display: grid; gap: var(--riv-space-5); grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); }
.riv-language-select { font-size: var(--riv-font-size-sm); }
`,

  '_disclosure.scss': `// Accordion — data-riv-accordion
.riv-accordion__trigger { width: 100%; display: flex; justify-content: space-between; align-items: center; padding: var(--riv-space-3) var(--riv-space-4); background: var(--riv-color-bg-subtle); border: 1px solid var(--riv-color-border); border-radius: 0.25rem; cursor: pointer; font-weight: var(--riv-font-weight-medium); text-align: start; }
.riv-accordion__panel { padding: var(--riv-space-4); border: 1px solid var(--riv-color-border); border-block-start: 0; }
.riv-accordion__panel[hidden] { display: none; }

// Details enhance
.riv-details summary { cursor: pointer; font-weight: var(--riv-font-weight-medium); padding: var(--riv-space-2); }
.riv-details__body { padding: var(--riv-space-3); }

// Alerts
.riv-alert { padding: var(--riv-space-4); border-radius: 0.25rem; border-inline-start: 4px solid; margin-block-end: var(--riv-space-4); }
.riv-alert--info { background: #e6f3f4; border-color: var(--riv-color-teal); }
.riv-alert--success { background: #e8f5e9; border-color: var(--riv-color-success); }
.riv-alert--warning { background: #fff3e0; border-color: var(--riv-color-warning); }
.riv-alert--error { background: #ffebee; border-color: var(--riv-color-error); }
.riv-emergency-alert { background: var(--riv-color-error); color: #fff; padding: var(--riv-space-3); text-align: center; font-weight: var(--riv-font-weight-bold); }
.riv-sitewide-banner { background: var(--riv-color-gold); color: var(--riv-color-navy); padding: var(--riv-space-2) var(--riv-space-4); text-align: center; }
.riv-callout { padding: var(--riv-space-4); background: var(--riv-color-bg-subtle); border: 1px solid var(--riv-color-border); border-radius: 0.375rem; }
.riv-service-status { display: flex; align-items: center; gap: var(--riv-space-2); }
.riv-service-status__dot { width: 0.625rem; height: 0.625rem; border-radius: 50%; background: var(--riv-color-success); }
.riv-service-status--disrupted .riv-service-status__dot { background: var(--riv-color-error); }

// Dialog — data-riv-dialog
.riv-dialog::backdrop { background: rgb(0 0 0 / 55%); }
.riv-dialog { border: 0; border-radius: 0.375rem; padding: 0; max-width: min(560px, 92vw); }
.riv-dialog__header, .riv-dialog__body, .riv-dialog__footer { padding: var(--riv-space-4); }
.riv-dialog__footer { display: flex; justify-content: flex-end; gap: var(--riv-space-2); border-block-start: 1px solid var(--riv-color-border); }

// Toast — data-riv-toast-region
.riv-toast-region { position: fixed; inset-block-end: var(--riv-space-4); inset-inline-end: var(--riv-space-4); z-index: var(--riv-z-toast); display: flex; flex-direction: column; gap: var(--riv-space-2); max-width: 24rem; }
.riv-toast { padding: var(--riv-space-3) var(--riv-space-4); background: var(--riv-color-navy); color: var(--riv-color-text-inverse); border-radius: 0.25rem; box-shadow: var(--riv-glass-shadow); }

// Tooltip — data-riv-tooltip
.riv-tooltip { position: absolute; z-index: var(--riv-z-tooltip); padding: var(--riv-space-1) var(--riv-space-2); font-size: var(--riv-font-size-sm); background: var(--riv-color-navy); color: var(--riv-color-text-inverse); border-radius: 0.25rem; max-width: 16rem; }

// Disclosure menu — data-riv-disclosure-menu
.riv-disclosure-menu { position: relative; }
.riv-disclosure-menu__menu { position: absolute; min-width: 10rem; background: var(--riv-color-bg); border: 1px solid var(--riv-color-border); border-radius: 0.25rem; padding: var(--riv-space-2); list-style: none; z-index: var(--riv-z-dropdown); }
.riv-disclosure-menu__menu[hidden] { display: none; }

.riv-empty-state { text-align: center; padding: var(--riv-space-6); color: var(--riv-color-text-muted); }
.riv-confirmation { padding: var(--riv-space-5); text-align: center; border: 1px solid var(--riv-color-border); border-radius: 0.375rem; }
`,

  '_civic-patterns.scss': `// Civic content patterns — Riverside examples
.riv-table { width: 100%; border-collapse: collapse; font-size: var(--riv-font-size-sm); }
.riv-table th, .riv-table td { padding: var(--riv-space-2) var(--riv-space-3); border-block-end: 1px solid var(--riv-color-border); text-align: start; }
.riv-table th { background: var(--riv-color-bg-subtle); font-weight: var(--riv-font-weight-medium); }
.riv-table th[data-sortable] { cursor: pointer; }
.riv-table th[aria-sort='ascending']::after { content: ' ↑'; }
.riv-table th[aria-sort='descending']::after { content: ' ↓'; }

.riv-dl { display: grid; gap: var(--riv-space-2); }
.riv-dl dt { font-weight: var(--riv-font-weight-medium); color: var(--riv-color-navy); }
.riv-dl dd { margin-inline-start: 0; margin-block-end: var(--riv-space-3); }

.riv-stats-band { display: grid; gap: var(--riv-space-4); grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); text-align: center; padding: var(--riv-space-5); background: var(--riv-color-navy); color: var(--riv-color-text-inverse); }
.riv-stats-band__value { font-size: var(--riv-font-size-2xl); font-weight: var(--riv-font-weight-bold); color: var(--riv-color-gold); }

.riv-timeline { position: relative; padding-inline-start: var(--riv-space-5); border-inline-start: 2px solid var(--riv-color-border); }
.riv-timeline__item { position: relative; padding-block-end: var(--riv-space-4); }
.riv-timeline__item::before { content: ''; position: absolute; inset-inline-start: calc(-1 * var(--riv-space-5) - 5px); width: 10px; height: 10px; border-radius: 50%; background: var(--riv-color-teal); }

.riv-process-steps { counter-reset: proc; list-style: none; padding: 0; }
.riv-process-steps li { counter-increment: proc; padding-inline-start: var(--riv-space-6); position: relative; margin-block-end: var(--riv-space-4); }
.riv-process-steps li::before { content: counter(proc); position: absolute; inset-inline-start: 0; width: 2rem; height: 2rem; line-height: 2rem; text-align: center; border-radius: 50%; background: var(--riv-color-gold); color: var(--riv-color-navy); font-weight: var(--riv-font-weight-bold); }

.riv-listing { list-style: none; padding: 0; }
.riv-listing__item { padding-block: var(--riv-space-3); border-block-end: 1px solid var(--riv-color-border); }
.riv-listing__meta { font-size: var(--riv-font-size-sm); color: var(--riv-color-text-muted); }

.riv-public-notice { padding: var(--riv-space-4); border: 2px solid var(--riv-color-navy); background: var(--riv-color-bg-subtle); }
.riv-document-list { list-style: none; padding: 0; }
.riv-document-list a { display: flex; justify-content: space-between; padding: var(--riv-space-2); text-decoration: none; &:hover { background: var(--riv-color-bg-subtle); } }

.riv-contact-directory { display: grid; gap: var(--riv-space-4); grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }
.riv-contact-card { padding: var(--riv-space-4); border: 1px solid var(--riv-color-border); border-radius: 0.375rem; }

.riv-office-hours table { width: 100%; font-size: var(--riv-font-size-sm); }
.riv-department-masthead { padding-block: var(--riv-space-5); background: linear-gradient(135deg, var(--riv-color-navy), var(--riv-color-dark-teal)); color: var(--riv-color-text-inverse); }
.riv-service-index { columns: 2; gap: var(--riv-space-4); }
.riv-permit-info { padding: var(--riv-space-4); border-inline-start: 4px solid var(--riv-color-teal); background: var(--riv-color-bg-subtle); }

.riv-faq .riv-accordion__item { margin-block-end: var(--riv-space-2); }
.riv-quote { padding: var(--riv-space-4); border-inline-start: 4px solid var(--riv-color-gold); font-style: italic; }
.riv-quote cite { display: block; margin-block-start: var(--riv-space-2); font-style: normal; font-size: var(--riv-font-size-sm); color: var(--riv-color-text-muted); }

.riv-media { display: grid; gap: var(--riv-space-3); }
.riv-media--side { grid-template-columns: 120px 1fr; align-items: start; }

.riv-hero { padding-block: var(--riv-space-7); background: var(--riv-color-navy); color: var(--riv-color-text-inverse); }
.riv-hero__title { font-size: var(--riv-font-size-3xl); color: var(--riv-color-text-inverse); }
.riv-hero__actions { display: flex; flex-wrap: wrap; gap: var(--riv-space-3); margin-block-start: var(--riv-space-4); }

.riv-cta-band { padding: var(--riv-space-5); background: var(--riv-color-gold); color: var(--riv-color-navy); text-align: center; }
.riv-sticky-section-nav { position: sticky; inset-block-start: 0; z-index: var(--riv-z-sticky); background: var(--riv-glass-bg); border-block-end: 1px solid var(--riv-color-border); padding-block: var(--riv-space-2); }

.riv-reveal { opacity: 0; transform: translateY(1rem); transition: opacity var(--riv-duration-slow), transform var(--riv-duration-slow); }
.riv-reveal.is-visible { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .riv-reveal { opacity: 1; transform: none; transition: none; } }

.riv-resident-feedback { padding: var(--riv-space-4); border: 1px dashed var(--riv-color-border); border-radius: 0.375rem; }
.riv-translation-notice { font-size: var(--riv-font-size-sm); padding: var(--riv-space-2); background: var(--riv-color-bg-subtle); border-radius: 0.25rem; }
.riv-report-issue { display: inline-flex; align-items: center; gap: var(--riv-space-2); font-size: var(--riv-font-size-sm); }
`,

  '_glass-surfaces.scss': `@use '../tools/mixins' as *;
.riv-glass { @include riv-glass-surface; border-radius: 0.375rem; padding: var(--riv-space-4); }
.riv-glass-card { @include riv-glass-surface; border-radius: 0.5rem; overflow: hidden; }
`,
};

for (const [file, content] of Object.entries(components)) {
  writeFileSync(resolve(dir, file), content, 'utf8');
}

// components index
const imports = Object.keys(components)
  .map((f) => `@forward '${f.replace(/^_/, '').replace('.scss', '')}';`)
  .join('\n');

writeFileSync(resolve(dir, '_index.scss'), imports + '\n', 'utf8');
console.log(`Generated ${Object.keys(components).length} component partials`);
