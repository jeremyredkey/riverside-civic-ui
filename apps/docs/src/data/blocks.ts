/**
 * Section / block library — composed layouts ready to paste.
 * Safe alongside Bootstrap: only uses riv-* classes inside the block.
 */
export type BlockCategory = 'Chrome' | 'Tasks' | 'Content' | 'Forms' | 'Civic' | 'Patterns' | 'Bootstrap mix';

export interface BlockItem {
  id: string;
  title: string;
  category: BlockCategory;
  blurb: string;
  needsJs?: boolean;
  docsHref?: string;
  bootstrapNote?: string;
  html: string;
}

export const blocks: BlockItem[] = [
  {
    id: 'city-utility-bar',
    title: 'City utility bar + GTranslate',
    category: 'Chrome',
    blurb: 'riversideca.gov-style top bar: links, search, translate.',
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
        <label class="riv-visually-hidden" for="riv-city-search">Search RiversideCA.gov</label>
        <input class="riv-search" id="riv-city-search" name="q" type="search" placeholder="Search RiversideCA.gov" autocomplete="off" />
        <button class="riv-btn riv-btn--sm" type="submit">Search</button>
      </form>
      <div class="riv-gtranslate" aria-label="Translate this page">
        <div class="gtranslate_wrapper"></div>
      </div>
    </div>
  </div>
</div>

<!-- Place once before </body> -->
<script>
  window.gtranslateSettings = {
    default_language: 'en',
    native_language_names: true,
    detect_browser_language: false,
    languages: ['en', 'es', 'zh-CN', 'vi', 'ko', 'tl'],
    wrapper_selector: '.gtranslate_wrapper',
    flag_style: '2d'
  };
</script>
<script src="https://cdn.gtranslate.net/widgets/latest/dropdown.js" defer></script>`,
  },
  {
    id: 'city-header-chrome',
    title: 'City header chrome',
    category: 'Chrome',
    blurb: 'Utility bar + brand + primary nav + GTranslate.',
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
        <label class="riv-visually-hidden" for="riv-city-search-header">Search RiversideCA.gov</label>
        <input class="riv-search" id="riv-city-search-header" name="q" type="search" placeholder="Search RiversideCA.gov" autocomplete="off" />
        <button class="riv-btn riv-btn--sm" type="submit">Search</button>
      </form>
      <div class="riv-gtranslate" aria-label="Translate this page">
        <div class="gtranslate_wrapper"></div>
      </div>
    </div>
  </div>
</div>
<header class="riv-site-header" data-riv-sticky-header>
  <div class="riv-container riv-site-header__bar" data-riv-mobile-nav>
    <a class="riv-site-brand" href="/">
      <span class="riv-site-brand__org">City of Riverside</span>
      <span class="riv-site-brand__product">City of Arts &amp; Innovation</span>
    </a>
    <nav class="riv-site-nav" aria-label="Primary">
      <ul class="riv-site-nav__list">
        <li><a class="riv-site-nav__link" href="/residents/">Residents</a></li>
        <li><a class="riv-site-nav__link" href="/government/">Government</a></li>
        <li><a class="riv-site-nav__link" href="/business/">Business</a></li>
        <li><a class="riv-site-nav__link" href="/services/">Services</a></li>
        <li><a class="riv-site-nav__link" href="/media/">Media</a></li>
        <li><a class="riv-site-nav__link" href="/connect/">Connect</a></li>
        <li><a class="riv-site-nav__link" href="/jobs/">Jobs</a></li>
      </ul>
    </nav>
    <button type="button" class="riv-mobile-nav__toggle riv-site-nav__toggle" data-riv-mobile-nav-toggle aria-expanded="false">
      Menu
    </button>
  </div>
</header>

<script>
  window.gtranslateSettings = {
    default_language: 'en',
    native_language_names: true,
    languages: ['en', 'es', 'zh-CN', 'vi', 'ko', 'tl'],
    wrapper_selector: '.gtranslate_wrapper',
    flag_style: '2d'
  };
</script>
<script src="https://cdn.gtranslate.net/widgets/latest/dropdown.js" defer></script>
<script src="/path/to/riv.min.js" defer></script>`,
  },
  {
    id: 'service-finder',
    title: 'Civic service finder',
    category: 'Tasks',
    blurb: 'List-style service search. Works without JavaScript.',
    needsJs: true,
    docsHref: '/components/services/',
    html: `<section class="riv-section">
  <div class="riv-container">
    <section class="riv-services" data-riv-services aria-labelledby="block-services-heading">
      <h2 class="riv-h2" id="block-services-heading">Find a City service</h2>
      <form class="riv-service-search" role="search" method="get" action="" data-riv-service-search>
        <div class="riv-field">
          <label class="riv-label" for="block-service-q">Search services</label>
          <input class="riv-search" id="block-service-q" name="q" type="search" autocomplete="off" data-riv-service-query />
        </div>
      </form>
      <p class="riv-services-status" data-riv-service-status aria-live="polite"></p>
      <ul class="riv-services-list" data-riv-service-list>
        <li class="riv-services-item" data-riv-service-id="pw-report-graffiti" data-riv-department="public-works" data-riv-action="report" data-riv-provider="311" data-riv-keywords="graffiti">
          <a class="riv-services-link" href="https://crmweb.riversideca.gov/">Report graffiti</a>
          <p class="riv-services-summary">Request graffiti removal from City property.</p>
          <p class="riv-services-meta">Public Works · report</p>
        </li>
        <li class="riv-services-item" data-riv-service-id="rpu-pay-bill" data-riv-department="public-utilities" data-riv-action="pay" data-riv-provider="external" data-riv-keywords="pay bill">
          <a class="riv-services-link" href="https://www.riversidepublicutilities.com/">Pay electric bill</a>
          <p class="riv-services-summary">Pay your Riverside Public Utilities electric or water bill.</p>
          <p class="riv-services-meta">Public Utilities · pay</p>
        </li>
      </ul>
      <p class="riv-services-empty" data-riv-service-empty hidden>No matching services. Try a different search.</p>
    </section>
  </div>
</section>`,
  },
  {
    id: 'task-trio',
    title: 'Task trio',
    category: 'Tasks',
    blurb: 'Pay / Report / Apply columns.',
    html: `<section class="riv-section">
  <div class="riv-container">
    <h2 class="riv-h2">Top resident tasks</h2>
    <div class="riv-cols riv-cols--3">
      <div class="riv-panel riv-panel--subtle">
        <h3 class="riv-panel__title">Pay</h3>
        <p>Utility bills and fees.</p>
        <a class="riv-btn riv-btn--primary" href="/pay/">Pay now</a>
      </div>
      <div class="riv-panel riv-panel--subtle">
        <h3 class="riv-panel__title">Report</h3>
        <p>Graffiti and street issues.</p>
        <a class="riv-btn riv-btn--secondary" href="/311/">Report a problem</a>
      </div>
      <div class="riv-panel riv-panel--subtle">
        <h3 class="riv-panel__title">Apply</h3>
        <p>Permits and licenses.</p>
        <a class="riv-btn riv-btn--outline" href="/permits/">Start a permit</a>
      </div>
    </div>
  </div>
</section>`,
  },
  {
    id: 'news-cta',
    title: 'News + CTA',
    category: 'Content',
    blurb: 'Listing with gold CTA band.',
    html: `<section class="riv-section">
  <div class="riv-container">
    <h2 class="riv-h2">City news</h2>
    <ul class="riv-listing">
      <li class="riv-listing__item">
        <a class="riv-text-link" href="/news/1/">Cooling centers open this week</a>
        <p class="riv-listing__meta">Aug 7, 2026</p>
      </li>
      <li class="riv-listing__item">
        <a class="riv-text-link" href="/news/2/">Council meeting agenda posted</a>
        <p class="riv-listing__meta">Aug 8, 2026</p>
      </li>
    </ul>
  </div>
</section>
<section class="riv-cta-band">
  <div class="riv-container">
    <h2 class="riv-h2" style="margin:0 0 0.5rem;color:inherit;">Explore departments</h2>
    <a class="riv-btn riv-btn--primary" href="/departments/">Browse departments</a>
  </div>
</section>`,
  },
  {
    id: 'faq-section',
    title: 'FAQ section',
    category: 'Content',
    blurb: 'Accordion FAQ band.',
    needsJs: true,
    html: `<section class="riv-section">
  <div class="riv-container">
    <h2 class="riv-h2">Frequently asked questions</h2>
    <div class="riv-faq" data-riv-accordion>
      <h3 class="riv-h5">
        <button type="button" class="riv-accordion__trigger" data-riv-accordion-trigger aria-expanded="false" aria-controls="block-faq-1">
          What are City Hall hours?
        </button>
      </h3>
      <div id="block-faq-1" class="riv-accordion__panel" hidden>
        <p>Monday–Friday, 8 a.m. to 5 p.m.</p>
      </div>
      <h3 class="riv-h5">
        <button type="button" class="riv-accordion__trigger" data-riv-accordion-trigger aria-expanded="false" aria-controls="block-faq-2">
          How do I report a street light outage?
        </button>
      </h3>
      <div id="block-faq-2" class="riv-accordion__panel" hidden>
        <p>Use Report a Problem or call Public Works during business hours.</p>
      </div>
    </div>
  </div>
</section>`,
  },
  {
    id: 'service-index',
    title: 'Service index',
    category: 'Tasks',
    blurb: 'Scannable service links.',
    html: `<section class="riv-section">
  <div class="riv-container">
    <h2 class="riv-h2">Popular services</h2>
    <ul class="riv-list-group">
      <li><a class="riv-list-group__item" href="/pay/"><span>Pay utility bill</span></a></li>
      <li><a class="riv-list-group__item" href="/outage/"><span>Report an outage</span></a></li>
      <li><a class="riv-list-group__item" href="/permits/"><span>Apply for a permit</span></a></li>
      <li><a class="riv-list-group__item" href="/trash/"><span>Trash and recycling</span></a></li>
    </ul>
  </div>
</section>`,
  },
  {
    id: 'form-request',
    title: 'Service request form',
    category: 'Forms',
    blurb: 'Error summary + fields + actions.',
    html: `<section class="riv-section">
  <div class="riv-container riv-measure">
    <h2 class="riv-h2">Report a problem</h2>
    <div class="riv-error-summary" role="alert" tabindex="-1">
      <h3 class="riv-error-summary__title">There is 1 problem with this form</h3>
      <ul>
        <li><a href="#block-address">Enter the service address</a></li>
      </ul>
    </div>
    <form>
      <div class="riv-field">
        <label class="riv-label riv-label--required" for="block-address">Service address</label>
        <input class="riv-input" id="block-address" name="address" type="text" aria-invalid="true" />
        <p class="riv-error">Enter a street address.</p>
      </div>
      <div class="riv-field">
        <label class="riv-label" for="block-issue">Describe the issue</label>
        <textarea class="riv-textarea" id="block-issue" name="issue"></textarea>
      </div>
      <div class="riv-actions">
        <button type="submit" class="riv-btn riv-btn--primary">Submit request</button>
        <button type="button" class="riv-btn riv-btn--outline">Cancel</button>
      </div>
    </form>
  </div>
</section>`,
  },
  {
    id: 'contact-band',
    title: 'Contact band',
    category: 'Civic',
    blurb: 'Hours + contact cards.',
    html: `<section class="riv-section riv-section--subtle">
  <div class="riv-container">
    <h2 class="riv-h2">Contact Public Works</h2>
    <div class="riv-cols riv-cols--2">
      <article class="riv-contact-card">
        <h3 class="riv-h5">Public Works Counter</h3>
        <p>(951) 826-5311</p>
        <p>3900 Main Street, 3rd Floor</p>
      </article>
      <div class="riv-office-hours">
        <table>
          <thead>
            <tr><th scope="col">Day</th><th scope="col">Hours</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">Monday–Friday</th><td>8:00 a.m. – 5:00 p.m.</td></tr>
            <tr><th scope="row">Weekend</th><td>Closed</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</section>`,
  },
  {
    id: 'docs-stats',
    title: 'Documents + stats',
    category: 'Civic',
    blurb: 'Downloads with metrics.',
    html: `<section class="riv-section">
  <div class="riv-container">
    <h2 class="riv-h2">Reports and data</h2>
    <ul class="riv-document-list">
      <li>
        <a href="/files/budget.pdf">
          <span>FY2026 Adopted Budget</span>
          <span>PDF · 4.2 MB</span>
        </a>
      </li>
      <li>
        <a href="/files/agenda.pdf">
          <span>City Council agenda</span>
          <span>PDF · 812 KB</span>
        </a>
      </li>
    </ul>
  </div>
</section>
<div class="riv-stats-band" role="group" aria-label="Service highlights">
  <div>
    <p class="riv-stats-band__value">54</p>
    <p>City parks</p>
  </div>
  <div>
    <p class="riv-stats-band__value">300+</p>
    <p>Miles of streets</p>
  </div>
</div>`,
  },
  {
    id: 'notice-actions',
    title: 'Public notice + actions',
    category: 'Civic',
    blurb: 'Official notice with CTAs.',
    html: `<section class="riv-section">
  <div class="riv-container">
    <div class="riv-public-notice">
      <h2 class="riv-h3">Public notice</h2>
      <p>The City of Riverside will hold a public hearing on the proposed fee schedule.</p>
      <div class="riv-actions">
        <a class="riv-btn riv-btn--primary" href="/notices/hearing/">Read the notice</a>
        <a class="riv-btn riv-btn--outline" href="/meetings/">View agenda</a>
      </div>
    </div>
  </div>
</section>`,
  },
  {
    id: 'process-timeline',
    title: 'Process + timeline',
    category: 'Content',
    blurb: 'How-to steps with status.',
    html: `<section class="riv-section">
  <div class="riv-container">
    <h2 class="riv-h2">Permit review status</h2>
    <ol class="riv-process-steps">
      <li>Choose the correct permit type</li>
      <li>Upload plans and supporting documents</li>
      <li>Pay intake fees</li>
      <li>Track review status online</li>
    </ol>
    <hr class="riv-divider" />
    <ol class="riv-timeline">
      <li class="riv-timeline__item"><strong>August 5</strong> — Application received</li>
      <li class="riv-timeline__item"><strong>August 7</strong> — Assigned to inspector</li>
      <li class="riv-timeline__item"><strong>August 12</strong> — Site visit scheduled</li>
    </ol>
  </div>
</section>`,
  },
  {
    id: 'bs-grid-riv-panels',
    title: 'Bootstrap grid + Riv panels',
    category: 'Bootstrap mix',
    blurb: 'Keep BS layout; Riv for UI.',
    bootstrapNote: 'Uses Bootstrap .row/.col-* + riv-* panels',
    html: `<div class="container">
  <div class="row">
    <div class="col-md-4">
      <div class="riv-panel riv-panel--subtle">
        <h3 class="riv-panel__title">Pay</h3>
        <p>Utility bills and fees.</p>
        <a class="riv-btn riv-btn--primary" href="/pay/">Pay now</a>
      </div>
    </div>
    <div class="col-md-4">
      <div class="riv-panel riv-panel--subtle">
        <h3 class="riv-panel__title">Report</h3>
        <p>Graffiti and street issues.</p>
        <a class="riv-btn riv-btn--secondary" href="/311/">Report</a>
      </div>
    </div>
    <div class="col-md-4">
      <div class="riv-panel riv-panel--subtle">
        <h3 class="riv-panel__title">Apply</h3>
        <p>Permits and licenses.</p>
        <a class="riv-btn riv-btn--outline" href="/permits/">Apply</a>
      </div>
    </div>
  </div>
</div>`,
  },
  {
    id: 'bs-well-riv-alert',
    title: 'Bootstrap well + Riv alert',
    category: 'Bootstrap mix',
    blurb: 'Legacy chrome with Riv notice.',
    bootstrapNote: 'Bootstrap .well + riv-alert',
    html: `<div class="container">
  <div class="well">
    <h2 class="h3">Utilities account</h2>
    <p class="lead">This region still uses Bootstrap layout from the parent theme.</p>
    <div class="riv-alert riv-alert--warning" role="status">
      <strong>Street sweeping:</strong> Move vehicles by 8 a.m. Tuesday in Ward 1.
    </div>
    <p style="margin-top:1rem;">
      <a class="riv-btn riv-btn--primary" href="/pay/">Pay utility bill</a>
      <a class="btn btn-default" href="/account/">Bootstrap account link</a>
    </p>
  </div>
</div>`,
  },
  {
    id: 'hero-tasks',
    title: 'Hero + tasks',
    category: 'Tasks',
    blurb: 'Page opener with task columns.',
    html: `<header class="riv-hero">
  <div class="riv-container">
    <p class="riv-kicker" style="color: var(--riv-color-gold);">City of Riverside</p>
    <h1 class="riv-hero__title">How can we help you today?</h1>
    <p class="riv-lead" style="color: color-mix(in srgb, #fff 88%, transparent);">Pay bills, report issues, and find services.</p>
  </div>
</header>
<section class="riv-section">
  <div class="riv-container">
    <div class="riv-cols riv-cols--3">
      <div class="riv-panel"><h3 class="riv-panel__title">Pay</h3><p>Utility bills.</p></div>
      <div class="riv-panel"><h3 class="riv-panel__title">Report</h3><p>Street issues.</p></div>
      <div class="riv-panel"><h3 class="riv-panel__title">Apply</h3><p>Permits.</p></div>
    </div>
  </div>
</section>`,
  },
  {
    id: 'pattern-spotlight-want',
    title: 'Spotlight + I want to…',
    category: 'Patterns',
    blurb: 'Campaign opener plus resident actions. Copy both, paste, ship.',
    needsJs: true,
    docsHref: '/components/patterns/',
    html: `<header class="riv-spotlight riv-mesh" data-riv-spotlight>
  <div class="riv-spotlight__spot" aria-hidden="true"></div>
  <div class="riv-container">
    <p class="riv-kicker">City of Riverside</p>
    <h1 class="riv-spotlight__title">How can we help you today?</h1>
    <span class="riv-spotlight__rule" aria-hidden="true"></span>
    <p class="riv-lead">Pay a bill, report a problem, or find a City service.</p>
    <div class="riv-hero__actions">
      <a class="riv-btn riv-btn--primary" href="https://www.riversidepublicutilities.com/">Pay a utility bill</a>
      <a class="riv-btn riv-btn--outline riv-btn--on-dark" href="https://crmweb.riversideca.gov/">Report a problem</a>
    </div>
  </div>
</header>
<section class="riv-section">
  <div class="riv-container">
    <nav class="riv-want" aria-labelledby="block-want-title">
      <header class="riv-section-head">
        <p class="riv-kicker">Services</p>
        <h2 id="block-want-title">I want to…</h2>
      </header>
      <ul class="riv-want__list">
        <li>
          <a href="https://www.riversidepublicutilities.com/">
            <span class="riv-want__action">Pay my utility bill</span>
            <span class="riv-want__hint">Riverside Public Utilities</span>
          </a>
        </li>
        <li>
          <a href="https://crmweb.riversideca.gov/">
            <span class="riv-want__action">Report a street issue</span>
            <span class="riv-want__hint">Public Works · 311</span>
          </a>
        </li>
        <li>
          <a href="https://www.riversideca.gov/building/">
            <span class="riv-want__action">Apply for a building permit</span>
            <span class="riv-want__hint">Community and Economic Development</span>
          </a>
        </li>
      </ul>
    </nav>
  </div>
</section>`,
  },
  {
    id: 'pattern-sticky-trace',
    title: 'How it works + timeline',
    category: 'Patterns',
    blurb: 'Sticky steps and a traced project history.',
    needsJs: true,
    docsHref: '/components/patterns/',
    html: `<section class="riv-section">
  <div class="riv-container">
    <div class="riv-sticky-steps">
      <header class="riv-sticky-steps__intro riv-section-head">
        <p class="riv-kicker">How it works</p>
        <h2>Report a street problem</h2>
        <p class="riv-lead">Note the location, choose a type, submit, keep your number.</p>
      </header>
      <ol class="riv-sticky-steps__list">
        <li><h3>Note the location</h3><p>Street address or nearest cross streets.</p></li>
        <li><h3>Choose the request type</h3><p>Graffiti, potholes, lights, or missed trash.</p></li>
        <li><h3>Submit online</h3><p><a class="riv-text-link" href="https://crmweb.riversideca.gov/">Report a Problem</a></p></li>
      </ol>
    </div>
  </div>
</section>`,
  },
  {
    id: 'pattern-quote-partners',
    title: 'Quote + programs',
    category: 'Patterns',
    blurb: 'Featured quote band and a static program strip.',
    docsHref: '/components/patterns/',
    html: `<figure class="riv-quote-band">
  <div class="riv-container">
    <blockquote>
      <p>Our parks teams keep Fairmount Park welcoming for families every weekend.</p>
    </blockquote>
    <figcaption>Parks, Recreation and Community Services volunteer coordinator</figcaption>
  </div>
</figure>
<div class="riv-partners">
  <div class="riv-container">
    <p class="riv-partners__label" id="block-partners-label">City programs</p>
    <ul class="riv-partners__list" aria-labelledby="block-partners-label">
      <li><a href="https://www.engageriverside.com/">Engage Riverside</a></li>
      <li><a href="https://www.shopriverside.com/">Shop Riverside</a></li>
      <li><a href="https://www.riversidepublicutilities.com/">Riverside Public Utilities</a></li>
    </ul>
  </div>
</div>`,
  },
];

export const blockCategories = [
  'Chrome',
  'Tasks',
  'Content',
  'Forms',
  'Civic',
  'Patterns',
  'Bootstrap mix',
] as const satisfies readonly BlockCategory[];
