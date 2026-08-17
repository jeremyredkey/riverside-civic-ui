import { patterns } from './patterns';

/**
 * Simple component catalog — copy HTML, paste into any page.
 * Keep entries short. Pair with riv.min.css (+ riv.min.js when needsJs).
 */
export type CatalogCategory =
  | 'Actions'
  | 'Feedback'
  | 'Layout'
  | 'Navigation'
  | 'Content'
  | 'Forms'
  | 'Civic'
  | 'Patterns';

export interface CatalogItem {
  id: string;
  title: string;
  category: CatalogCategory;
  blurb: string;
  needsJs?: boolean;
  docsHref?: string;
  html: string;
}

export const catalog: CatalogItem[] = [
  {
    id: 'button-primary',
    title: 'Primary button',
    category: 'Actions',
    blurb: 'Main resident action.',
    docsHref: '/components/buttons/',
    html: `<a class="riv-btn riv-btn--primary" href="/pay/">Pay utility bill</a>`,
  },
  {
    id: 'button-secondary',
    title: 'Secondary button',
    category: 'Actions',
    blurb: 'Supporting action.',
    docsHref: '/components/buttons/',
    html: `<a class="riv-btn riv-btn--secondary" href="/permits/">Start a permit</a>`,
  },
  {
    id: 'button-outline',
    title: 'Outline button',
    category: 'Actions',
    blurb: 'Low-emphasis action.',
    docsHref: '/components/buttons/',
    html: `<a class="riv-btn riv-btn--outline" href="/meetings/">View agenda</a>`,
  },
  {
    id: 'button-group',
    title: 'Button group',
    category: 'Actions',
    blurb: 'Related choices.',
    docsHref: '/components/buttons/',
    html: `<div class="riv-btn-group" role="group" aria-label="Report format">
  <button type="button" class="riv-btn riv-btn--outline">PDF</button>
  <button type="button" class="riv-btn riv-btn--outline">Excel</button>
  <button type="button" class="riv-btn riv-btn--secondary">Print</button>
</div>`,
  },
  {
    id: 'text-link',
    title: 'Text link',
    category: 'Actions',
    blurb: 'Inline navigation.',
    html: `<p>Review the <a class="riv-text-link" href="/water/">water service page</a> for billing help.</p>`,
  },
  {
    id: 'badge',
    title: 'Badge',
    category: 'Feedback',
    blurb: 'Status label.',
    docsHref: '/components/badges/',
    html: `<span class="riv-badge riv-badge--success">Approved</span>
<span class="riv-badge riv-badge--warning">Pending</span>
<span class="riv-badge riv-badge--error">Closed</span>`,
  },
  {
    id: 'alert-info',
    title: 'Info alert',
    category: 'Feedback',
    blurb: 'Non-emergency notice.',
    docsHref: '/components/alerts/',
    html: `<div class="riv-alert riv-alert--info" role="status">
  <strong>Office hours.</strong> City Hall is open Monday–Friday, 8 a.m.–5 p.m.
</div>`,
  },
  {
    id: 'alert-warning',
    title: 'Warning alert',
    category: 'Feedback',
    blurb: 'Important caution.',
    docsHref: '/components/alerts/',
    html: `<div class="riv-alert riv-alert--warning" role="status">
  <strong>Public safety notice.</strong> Fireworks are illegal in the City of Riverside.
</div>`,
  },
  {
    id: 'callout',
    title: 'Callout',
    category: 'Feedback',
    blurb: 'Highlighted guidance.',
    html: `<aside class="riv-callout riv-callout--teal">
  <h3 class="riv-callout__title">Need help?</h3>
  <p>Call 311 during posted hours or use Report a Problem online.</p>
</aside>`,
  },
  {
    id: 'panel',
    title: 'Panel',
    category: 'Layout',
    blurb: 'Simple content block.',
    html: `<div class="riv-panel">
  <h3 class="riv-panel__title">Pay a utility bill</h3>
  <p>Accessible forms, error summaries, and confirmation states.</p>
  <div class="riv-actions">
    <a class="riv-btn riv-btn--primary" href="/pay/">Pay now</a>
  </div>
</div>`,
  },
  {
    id: 'cols-3',
    title: 'Three columns',
    category: 'Layout',
    blurb: 'Equal task columns.',
    docsHref: '/foundations/grid/',
    html: `<div class="riv-cols riv-cols--3">
  <div class="riv-panel riv-panel--subtle">
    <h3 class="riv-panel__title">Pay</h3>
    <p>Utility bills and fees.</p>
  </div>
  <div class="riv-panel riv-panel--subtle">
    <h3 class="riv-panel__title">Report</h3>
    <p>Graffiti and street issues.</p>
  </div>
  <div class="riv-panel riv-panel--subtle">
    <h3 class="riv-panel__title">Apply</h3>
    <p>Permits and licenses.</p>
  </div>
</div>`,
  },
  {
    id: 'section',
    title: 'Page section',
    category: 'Layout',
    blurb: 'Standard content band.',
    docsHref: '/foundations/build-pages/',
    html: `<section class="riv-section">
  <div class="riv-container">
    <h2 class="riv-h2">Top resident tasks</h2>
    <p class="riv-measure">Lead with the action people came to complete.</p>
  </div>
</section>`,
  },
  {
    id: 'hero',
    title: 'Simple hero',
    category: 'Layout',
    blurb: 'Navy page opener.',
    html: `<header class="riv-hero">
  <div class="riv-container">
    <p class="riv-kicker" style="color: var(--riv-color-gold);">City of Riverside</p>
    <h1 class="riv-hero__title">How can we help you today?</h1>
    <p class="riv-lead" style="color: color-mix(in srgb, #fff 88%, transparent);">Pay bills, report issues, and find services.</p>
    <div class="riv-hero__actions">
      <a class="riv-btn riv-btn--secondary" href="/pay/">Pay utility bill</a>
      <a class="riv-btn riv-btn--outline riv-btn--on-dark" href="/311/">Report a problem</a>
    </div>
  </div>
</header>`,
  },
  {
    id: 'cta-band',
    title: 'CTA band',
    category: 'Layout',
    blurb: 'Gold call-to-action strip.',
    html: `<section class="riv-cta-band">
  <div class="riv-container">
    <h2 class="riv-h2" style="margin:0 0 0.5rem;color:inherit;">Explore departments</h2>
    <p style="margin:0 0 1rem;">Consistent patterns across every City subsite.</p>
    <a class="riv-btn riv-btn--primary" href="/departments/">Browse departments</a>
  </div>
</section>`,
  },
  {
    id: 'breadcrumb',
    title: 'Breadcrumb',
    category: 'Navigation',
    blurb: 'Page location trail.',
    docsHref: '/components/breadcrumbs/',
    html: `<nav class="riv-breadcrumb" aria-label="Breadcrumb">
  <ol>
    <li><a href="/">City of Riverside</a></li>
    <li><a href="/utilities/">Public Utilities</a></li>
    <li aria-current="page">Pay a bill</li>
  </ol>
</nav>`,
  },
  {
    id: 'list-group',
    title: 'List group',
    category: 'Navigation',
    blurb: 'Scannable link list.',
    html: `<ul class="riv-list-group">
  <li><a class="riv-list-group__item" href="/pay/"><span>Pay utility bill</span></a></li>
  <li><a class="riv-list-group__item" href="/outage/"><span>Report an outage</span></a></li>
  <li><a class="riv-list-group__item" href="/start-stop/"><span>Start or stop service</span></a></li>
</ul>`,
  },
  {
    id: 'pagination',
    title: 'Pagination',
    category: 'Navigation',
    blurb: 'Result pages.',
    docsHref: '/components/pagination/',
    html: `<nav class="riv-pagination" aria-label="Pagination">
  <ul>
    <li><a href="?page=1" aria-current="page">1</a></li>
    <li><a href="?page=2">2</a></li>
    <li><a href="?page=3">3</a></li>
    <li><a href="?page=2" rel="next">Next</a></li>
  </ul>
</nav>`,
  },
  {
    id: 'accordion',
    title: 'Accordion (FAQ)',
    category: 'Content',
    blurb: 'Expandable answers.',
    needsJs: true,
    docsHref: '/components/accordion/',
    html: `<div class="riv-faq" data-riv-accordion>
  <h3 class="riv-h5">
    <button type="button" class="riv-accordion__trigger" data-riv-accordion-trigger aria-expanded="false" aria-controls="faq-hours">
      What are City Hall hours?
    </button>
  </h3>
  <div id="faq-hours" class="riv-accordion__panel" hidden>
    <p>Monday–Friday, 8 a.m. to 5 p.m.</p>
  </div>
</div>`,
  },
  {
    id: 'details',
    title: 'Details / summary',
    category: 'Content',
    blurb: 'Native disclosure—no JS.',
    html: `<details class="riv-details">
  <summary>Holiday trash schedule</summary>
  <div class="riv-details__body">
    <p>Collection shifts one day later during Thanksgiving week.</p>
  </div>
</details>`,
  },
  {
    id: 'listing',
    title: 'News listing',
    category: 'Content',
    blurb: 'Simple article list.',
    html: `<ul class="riv-listing">
  <li class="riv-listing__item">
    <a class="riv-text-link" href="/news/1/">Cooling centers open this week</a>
    <p class="riv-listing__meta">Aug 7, 2026</p>
  </li>
  <li class="riv-listing__item">
    <a class="riv-text-link" href="/news/2/">Council meeting agenda posted</a>
    <p class="riv-listing__meta">Aug 8, 2026</p>
  </li>
</ul>`,
  },
  {
    id: 'form-field',
    title: 'Form field',
    category: 'Forms',
    blurb: 'Labeled text input.',
    docsHref: '/components/forms/',
    html: `<div class="riv-field">
  <label class="riv-label" for="account">Account number</label>
  <input class="riv-input" id="account" name="account" type="text" autocomplete="off" />
</div>`,
  },
  {
    id: 'form-actions',
    title: 'Form with actions',
    category: 'Forms',
    blurb: 'Submit pattern.',
    docsHref: '/components/forms/',
    html: `<form>
  <div class="riv-field">
    <label class="riv-label" for="email">Email</label>
    <input class="riv-input" id="email" name="email" type="email" autocomplete="email" required />
  </div>
  <div class="riv-actions">
    <button type="submit" class="riv-btn riv-btn--primary">Continue</button>
    <button type="button" class="riv-btn riv-btn--outline">Cancel</button>
  </div>
</form>`,
  },
  {
    id: 'public-notice',
    title: 'Public notice',
    category: 'Civic',
    blurb: 'Official notice block.',
    html: `<div class="riv-public-notice">
  <h2 class="riv-h3">Public notice</h2>
  <p>The City of Riverside will hold a public hearing on the proposed fee schedule.</p>
  <p><a class="riv-text-link" href="/notices/">Read the full notice</a></p>
</div>`,
  },
  {
    id: 'process-steps',
    title: 'Process steps',
    category: 'Civic',
    blurb: 'Numbered how-to.',
    html: `<ol class="riv-process-steps">
  <li>Gather your account number and payment method.</li>
  <li>Enter your billing information.</li>
  <li>Review and submit—save your confirmation.</li>
</ol>`,
  },
  {
    id: 'department-masthead',
    title: 'Department masthead',
    category: 'Civic',
    blurb: 'Department page header.',
    html: `<div class="riv-department-masthead">
  <div class="riv-container">
    <p class="riv-kicker" style="color: var(--riv-color-gold);">Department</p>
    <h1 class="riv-hero__title" style="margin:0;">Public Utilities</h1>
    <p class="riv-measure" style="color: color-mix(in srgb, #fff 88%, transparent);">Reliable water and electric service for Riverside.</p>
  </div>
</div>`,
  },
  {
    id: 'tag',
    title: 'Filter tag',
    category: 'Feedback',
    blurb: 'Removable filter chip.',
    needsJs: true,
    html: `<span class="riv-tag">
  Ward 1
  <button type="button" class="riv-tag__dismiss" data-riv-tag-dismiss aria-label="Remove Ward 1 filter">×</button>
</span>`,
  },
  {
    id: 'emergency-alert',
    title: 'Emergency alert',
    category: 'Feedback',
    blurb: 'Urgent public safety banner.',
    html: `<div class="riv-emergency-alert" role="alert">
  Extreme heat warning in effect for Riverside through Friday. Cooling centers are open.
</div>`,
  },
  {
    id: 'sitewide-banner',
    title: 'Sitewide banner',
    category: 'Feedback',
    blurb: 'Citywide non-emergency notice.',
    html: `<div class="riv-sitewide-banner" role="status">
  City offices closed Monday for a holiday. Online services remain available.
</div>`,
  },
  {
    id: 'service-status',
    title: 'Service status',
    category: 'Feedback',
    blurb: 'Online service health.',
    html: `<p class="riv-service-status">
  <span class="riv-service-status__dot" aria-hidden="true"></span>
  Online bill pay is operating normally
</p>`,
  },
  {
    id: 'empty-state',
    title: 'Empty state',
    category: 'Feedback',
    blurb: 'No results / empty list.',
    html: `<div class="riv-empty-state">
  <h3 class="riv-h4">No meetings this week</h3>
  <p>Check again next Monday for updated City Council agendas.</p>
</div>`,
  },
  {
    id: 'confirmation',
    title: 'Confirmation',
    category: 'Feedback',
    blurb: 'Success after submit.',
    html: `<div class="riv-confirmation">
  <h3 class="riv-h4">Request submitted</h3>
  <p>A Public Works specialist will follow up within two business days.</p>
  <a class="riv-btn riv-btn--secondary" href="/services/">Return to services</a>
</div>`,
  },
  {
    id: 'loading',
    title: 'Loading',
    category: 'Feedback',
    blurb: 'Inline busy state.',
    html: `<p class="riv-loading" role="status">
  <span class="riv-loading__spinner" aria-hidden="true"></span>
  Checking service request status…
</p>`,
  },
  {
    id: 'progress',
    title: 'Progress bar',
    category: 'Feedback',
    blurb: 'Application progress.',
    html: `<div
  class="riv-progress__track"
  role="progressbar"
  aria-valuemin="0"
  aria-valuemax="100"
  aria-valuenow="65"
  aria-label="Permit application progress"
>
  <div class="riv-progress__bar" style="width:65%"></div>
</div>`,
  },
  {
    id: 'skip-link',
    title: 'Skip link',
    category: 'Navigation',
    blurb: 'Keyboard skip to main.',
    html: `<a class="riv-skip-link" href="#main">Skip to main content</a>`,
  },
  {
    id: 'back-link',
    title: 'Back link',
    category: 'Navigation',
    blurb: 'Return to parent page.',
    html: `<p><a class="riv-back-link" href="/services/">← Back to all services</a></p>`,
  },
  {
    id: 'tabs',
    title: 'Tabs',
    category: 'Navigation',
    blurb: 'In-page sections.',
    needsJs: true,
    docsHref: '/components/navigation/',
    html: `<div class="riv-tabs" data-riv-tabs>
  <div class="riv-tabs__list" role="tablist" aria-label="Utility account" data-riv-tabs-list>
    <button type="button" class="riv-tabs__tab" role="tab" id="tab-bill" aria-controls="panel-bill" aria-selected="true">Billing</button>
    <button type="button" class="riv-tabs__tab" role="tab" id="tab-usage" aria-controls="panel-usage" aria-selected="false" tabindex="-1">Usage</button>
  </div>
  <div class="riv-tabs__panel" role="tabpanel" id="panel-bill" aria-labelledby="tab-bill">
    <p>View and pay your Riverside Public Utilities bill.</p>
  </div>
  <div class="riv-tabs__panel" role="tabpanel" id="panel-usage" aria-labelledby="tab-usage" hidden>
    <p>Review recent water usage for your account.</p>
  </div>
</div>`,
  },
  {
    id: 'dialog',
    title: 'Dialog',
    category: 'Content',
    blurb: 'Modal confirmation.',
    needsJs: true,
    docsHref: '/components/dialog/',
    html: `<button type="button" class="riv-btn riv-btn--primary" data-riv-dialog-trigger="pay-dialog">
  Open payment confirmation
</button>
<dialog id="pay-dialog" class="riv-dialog" data-riv-dialog aria-labelledby="pay-dialog-title">
  <div class="riv-dialog__header">
    <h3 id="pay-dialog-title" class="riv-h3">Confirm utility payment</h3>
  </div>
  <div class="riv-dialog__body">
    <p>Submit a $86.40 payment to account ending in 4821?</p>
  </div>
  <div class="riv-dialog__footer">
    <button type="button" class="riv-btn riv-btn--outline" data-riv-dialog-close>Cancel</button>
    <button type="button" class="riv-btn riv-btn--primary" data-riv-dialog-close>Confirm payment</button>
  </div>
</dialog>`,
  },
  {
    id: 'table',
    title: 'Data table',
    category: 'Content',
    blurb: 'Accessible data table.',
    docsHref: '/components/tables/',
    html: `<div class="riv-table-wrap">
  <table class="riv-table">
    <thead>
      <tr>
        <th scope="col">Request</th>
        <th scope="col">Status</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Street light outage</td>
        <td>Received</td>
      </tr>
      <tr>
        <td>Pothole — Magnolia Ave</td>
        <td>In progress</td>
      </tr>
    </tbody>
  </table>
</div>`,
  },
  {
    id: 'definition-list',
    title: 'Definition list',
    category: 'Content',
    blurb: 'Label / value pairs.',
    html: `<dl class="riv-dl">
  <dt>Permit number</dt>
  <dd>BLD-2026-01482</dd>
  <dt>Status</dt>
  <dd>Under review</dd>
  <dt>Submitted</dt>
  <dd>August 7, 2026</dd>
</dl>`,
  },
  {
    id: 'quote',
    title: 'Quote',
    category: 'Content',
    blurb: 'Pull quote with citation.',
    html: `<blockquote class="riv-quote">
  <p>Our parks teams keep Fairmount Park welcoming for families every weekend.</p>
  <cite>Riverside Parks volunteer coordinator</cite>
</blockquote>`,
  },
  {
    id: 'media',
    title: 'Media object',
    category: 'Content',
    blurb: 'Image + text side-by-side.',
    html: `<div class="riv-media riv-media--side">
  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Mission_Inn%2C_Riverside%2C_CA.jpg/320px-Mission_Inn%2C_Riverside%2C_CA.jpg" width="120" height="90" alt="Mission Inn, Riverside" loading="lazy" referrerpolicy="no-referrer" />
  <div>
    <h3 class="riv-h4">Visit downtown</h3>
    <p>Explore Historic Mission Inn Avenue and nearby City services.</p>
  </div>
</div>`,
  },
  {
    id: 'divider',
    title: 'Divider',
    category: 'Layout',
    blurb: 'Section separator.',
    html: `<hr class="riv-divider riv-divider--gold" />`,
  },
  {
    id: 'figure',
    title: 'Figure',
    category: 'Layout',
    blurb: 'Image with caption.',
    html: `<figure class="riv-figure">
  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Riverside_City_Hall.jpg/640px-Riverside_City_Hall.jpg" width="640" height="400" alt="Riverside City Hall" loading="lazy" referrerpolicy="no-referrer" />
  <figcaption>Riverside City Hall</figcaption>
</figure>`,
  },
  {
    id: 'error-summary',
    title: 'Error summary',
    category: 'Forms',
    blurb: 'Form validation summary.',
    docsHref: '/components/forms/',
    html: `<div class="riv-error-summary" role="alert" tabindex="-1">
  <h3 class="riv-error-summary__title">There are 2 problems with this service request</h3>
  <ul>
    <li><a href="#address">Enter the service address</a></li>
    <li><a href="#issue">Describe the issue</a></li>
  </ul>
</div>`,
  },
  {
    id: 'select-field',
    title: 'Select field',
    category: 'Forms',
    blurb: 'Labeled dropdown.',
    docsHref: '/components/forms/',
    html: `<div class="riv-field">
  <label class="riv-label" for="ward">Ward</label>
  <select class="riv-select" id="ward" name="ward">
    <option value="">Select a ward</option>
    <option>Ward 1</option>
    <option>Ward 2</option>
    <option>Ward 3</option>
  </select>
</div>`,
  },
  {
    id: 'textarea-field',
    title: 'Textarea field',
    category: 'Forms',
    blurb: 'Multi-line input.',
    docsHref: '/components/forms/',
    html: `<div class="riv-field">
  <label class="riv-label" for="issue">Describe the issue</label>
  <textarea class="riv-textarea" id="issue" name="issue" rows="4"></textarea>
</div>`,
  },
  {
    id: 'multi-step',
    title: 'Multi-step',
    category: 'Forms',
    blurb: 'Wizard step indicator.',
    html: `<ol class="riv-multi-step" aria-label="Application steps">
  <li class="riv-multi-step__item is-complete">Contact</li>
  <li class="riv-multi-step__item is-current" aria-current="step">Project details</li>
  <li class="riv-multi-step__item">Documents</li>
  <li class="riv-multi-step__item">Review</li>
</ol>`,
  },
  {
    id: 'stats-band',
    title: 'Stats band',
    category: 'Civic',
    blurb: 'Highlight metrics.',
    html: `<div class="riv-stats-band" role="group" aria-label="Service highlights">
  <div>
    <p class="riv-stats-band__value">54</p>
    <p>City parks</p>
  </div>
  <div>
    <p class="riv-stats-band__value">300+</p>
    <p>Miles of streets maintained</p>
  </div>
  <div>
    <p class="riv-stats-band__value">24/7</p>
    <p>Emergency services</p>
  </div>
</div>`,
  },
  {
    id: 'timeline',
    title: 'Timeline',
    category: 'Civic',
    blurb: 'Status chronology.',
    html: `<ol class="riv-timeline">
  <li class="riv-timeline__item"><strong>August 5</strong> — Application received</li>
  <li class="riv-timeline__item"><strong>August 7</strong> — Assigned to inspector</li>
  <li class="riv-timeline__item"><strong>August 12</strong> — Site visit scheduled</li>
</ol>`,
  },
  {
    id: 'document-list',
    title: 'Document list',
    category: 'Civic',
    blurb: 'Downloadable files.',
    html: `<ul class="riv-document-list">
  <li>
    <a href="/files/budget.pdf">
      <span>FY2026 Adopted Budget</span>
      <span>PDF · 4.2 MB</span>
    </a>
  </li>
  <li>
    <a href="/files/agenda.pdf">
      <span>City Council agenda — August 12</span>
      <span>PDF · 812 KB</span>
    </a>
  </li>
</ul>`,
  },
  {
    id: 'office-hours',
    title: 'Office hours',
    category: 'Civic',
    blurb: 'Hours of operation.',
    html: `<div class="riv-office-hours">
  <table>
    <thead>
      <tr><th scope="col">Day</th><th scope="col">Hours</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">Monday–Thursday</th><td>8:00 a.m. – 5:00 p.m.</td></tr>
      <tr><th scope="row">Friday</th><td>8:00 a.m. – 4:00 p.m.</td></tr>
      <tr><th scope="row">Saturday–Sunday</th><td>Closed</td></tr>
    </tbody>
  </table>
</div>`,
  },
  {
    id: 'contact-card',
    title: 'Contact card',
    category: 'Civic',
    blurb: 'Office contact block.',
    html: `<article class="riv-contact-card">
  <h3 class="riv-h5">Public Works Counter</h3>
  <p>(951) 826-5311</p>
  <p>3900 Main Street, 3rd Floor</p>
</article>`,
  },
  {
    id: 'services',
    title: 'Service finder',
    category: 'Civic',
    blurb: 'Searchable list of City services. Links work without JS.',
    needsJs: true,
    docsHref: '/components/services/',
    html: `<section class="riv-services" data-riv-services aria-labelledby="cat-services-heading">
  <h2 class="riv-h2" id="cat-services-heading">Find a City service</h2>
  <form class="riv-service-search" role="search" method="get" action="" data-riv-service-search>
    <div class="riv-field">
      <label class="riv-label" for="cat-service-q">Search services</label>
      <input class="riv-search" id="cat-service-q" name="q" type="search" autocomplete="off" data-riv-service-query />
    </div>
  </form>
  <p class="riv-services-status" data-riv-service-status aria-live="polite"></p>
  <ul class="riv-services-list" data-riv-service-list>
    <li class="riv-services-item" data-riv-service-id="pw-report-graffiti" data-riv-department="public-works" data-riv-action="report" data-riv-provider="311" data-riv-keywords="graffiti vandalism">
      <a class="riv-services-link" href="https://crmweb.riversideca.gov/">Report graffiti</a>
      <p class="riv-services-summary">Request graffiti removal from City property.</p>
      <p class="riv-services-meta">Public Works · report</p>
    </li>
    <li class="riv-services-item" data-riv-service-id="rpu-pay-bill" data-riv-department="public-utilities" data-riv-action="pay" data-riv-provider="external" data-riv-keywords="pay bill electric">
      <a class="riv-services-link" href="https://www.riversidepublicutilities.com/">Pay electric bill</a>
      <p class="riv-services-summary">Pay your Riverside Public Utilities electric or water bill.</p>
      <p class="riv-services-meta">Public Utilities · pay</p>
    </li>
    <li class="riv-services-item" data-riv-service-id="cedd-building-permit" data-riv-department="cedd" data-riv-action="apply" data-riv-provider="department" data-riv-keywords="building permit">
      <a class="riv-services-link" href="https://www.riversideca.gov/building/">Apply for a building permit</a>
      <p class="riv-services-summary">Start a building permit with Community and Economic Development.</p>
      <p class="riv-services-meta">Community and Economic Development · apply</p>
    </li>
  </ul>
  <p class="riv-services-empty" data-riv-service-empty hidden>No matching services. Try a different search.</p>
</section>`,
  },
  {
    id: 'playlist',
    title: 'YouTube playlist',
    category: 'Civic',
    blurb: 'Two-pane player plus a playlist list. JSON feed stays in sync with YouTube.',
    needsJs: true,
    docsHref: '/components/playlist/',
    html: `<section class="riv-playlist" data-riv-playlist data-riv-playlist-id="PL4VKM9Wt5-6d7CJD2HoNLsFKdBlm-C7x9" data-riv-playlist-src="/data/playlists/day-in-the-life.json" aria-labelledby="cat-playlist-title">
  <div class="riv-playlist__layout">
    <div class="riv-playlist__player" role="region" aria-label="Video player">
      <div class="riv-embed">
        <iframe data-riv-playlist-frame title="This ONE Team Helps Keep Riverside Clean and Beautiful!" src="https://www.youtube-nocookie.com/embed/F5Pqc-dDJKQ" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
      </div>
      <p class="riv-visually-hidden" data-riv-playlist-status aria-live="polite"></p>
    </div>
    <div class="riv-playlist__sidebar">
      <div class="riv-playlist__header">
        <h2 class="riv-playlist__title" id="cat-playlist-title" data-riv-playlist-title>Day in the Life Playlist</h2>
        <p class="riv-playlist__count" data-riv-playlist-count>15 videos</p>
      </div>
      <ol class="riv-playlist__list" data-riv-playlist-list aria-label="Playlist videos">
        <li>
          <a class="riv-playlist__item" href="https://www.youtube.com/watch?v=F5Pqc-dDJKQ" data-riv-playlist-video="F5Pqc-dDJKQ" rel="noopener noreferrer" aria-current="true">
            <img class="riv-playlist__thumb" src="https://i.ytimg.com/vi/F5Pqc-dDJKQ/mqdefault.jpg" alt="" width="120" height="68" loading="lazy" />
            <span class="riv-playlist__item-title">This ONE Team Helps Keep Riverside Clean and Beautiful!</span>
            <span class="riv-playlist__duration">2:14</span>
          </a>
        </li>
        <li>
          <a class="riv-playlist__item" href="https://www.youtube.com/watch?v=MkpBabYeIs8" data-riv-playlist-video="MkpBabYeIs8" rel="noopener noreferrer">
            <img class="riv-playlist__thumb" src="https://i.ytimg.com/vi/MkpBabYeIs8/mqdefault.jpg" alt="" width="120" height="68" loading="lazy" />
            <span class="riv-playlist__item-title">Day in the Life - Waste Water Collections Lead Jose</span>
            <span class="riv-playlist__duration">2:00</span>
          </a>
        </li>
        <li>
          <a class="riv-playlist__item" href="https://www.youtube.com/watch?v=-AEkHw8cuog" data-riv-playlist-video="-AEkHw8cuog" rel="noopener noreferrer">
            <img class="riv-playlist__thumb" src="https://i.ytimg.com/vi/-AEkHw8cuog/mqdefault.jpg" alt="" width="120" height="68" loading="lazy" />
            <span class="riv-playlist__item-title">Day in the Life - Waste Water Collections Lead Juan</span>
            <span class="riv-playlist__duration">1:40</span>
          </a>
        </li>
      </ol>
    </div>
  </div>
</section>`,
  },
  {
    id: 'city-utility-bar',
    title: 'City utility bar + GTranslate',
    category: 'Navigation',
    blurb: 'Top bar: City links, search, translate.',
    needsJs: true,
    html: `<div class="riv-utility-bar">
  <div class="riv-container riv-utility-bar__inner">
    <nav class="riv-utility-nav" aria-label="City destinations">
      <ul>
        <li><a href="https://www.engageriverside.com/">Engage Riverside</a></li>
        <li><a href="https://www.shopriverside.com/">Shop Riverside</a></li>
        <li><a href="/utilities/">Public Utilities</a></li>
        <li><a href="/calendar/">Community calendar</a></li>
        <li><a href="/meetings/">Government meetings</a></li>
        <li><a href="/alerts/">Riverside Alerts</a></li>
      </ul>
    </nav>
    <div class="riv-utility-bar__tools">
      <form class="riv-search-field riv-utility-bar__search" role="search" action="/search" method="get">
        <label class="riv-visually-hidden" for="cat-city-search">Search RiversideCA.gov</label>
        <input class="riv-search" id="cat-city-search" name="q" type="search" placeholder="Search RiversideCA.gov" autocomplete="off" />
        <button class="riv-btn riv-btn--sm" type="submit">Search</button>
      </form>
      <div class="riv-gtranslate" aria-label="Translate this page">
        <div class="gtranslate_wrapper"></div>
      </div>
    </div>
  </div>
</div>`,
  },
  ...patterns.map((item) => ({
    id: item.id,
    title: item.title,
    category: 'Patterns' as const,
    blurb: item.blurb,
    needsJs: item.needsJs,
    docsHref: item.docsHref,
    html: item.html,
  })),
];

export const categories = [
  'Actions',
  'Feedback',
  'Layout',
  'Navigation',
  'Content',
  'Forms',
  'Civic',
  'Patterns',
] as const satisfies readonly CatalogCategory[];

export function itemsByCategory(category: CatalogCategory): CatalogItem[] {
  return catalog.filter((item) => item.category === category);
}
