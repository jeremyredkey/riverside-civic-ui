/**
 * Project starter templates — full-page copy/paste shells.
 * Every starter is Bootstrap-safe when using riv-components.min.css (no global reset).
 * Asset paths use the docs CDN; swap origin when the docs site is deployed.
 */
export interface StarterItem {
  id: string;
  title: string;
  blurb: string;
  stack: string;
  html: string;
}

const CDN = '/cdn/riverside-civic-ui/latest';

export const starters: StarterItem[] = [
  {
    id: 'standalone',
    title: 'Standalone City page',
    blurb: 'riv.min.css from the docs CDN — new sites and microsites.',
    stack: 'Riverside Civic UI',
    html: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Pay a bill · City of Riverside</title>
    <link rel="stylesheet" href="${CDN}/riv.min.css" />
  </head>
  <body>
    <a class="riv-skip-link" href="#main">Skip to main content</a>
    <main id="main" class="riv-container riv-section">
      <nav class="riv-breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li><a href="/">City of Riverside</a></li>
          <li aria-current="page">Pay a bill</li>
        </ol>
      </nav>
      <h1>Pay your utility bill</h1>
      <p class="riv-lead">Secure payment for Riverside Public Utilities.</p>
      <a class="riv-btn riv-btn--primary" href="/pay/">Continue to payment</a>
    </main>
    <script src="${CDN}/riv.min.js" defer></script>
  </body>
</html>`,
  },
  {
    id: 'bootstrap-3',
    title: 'Bootstrap 3.3.7 + Riv',
    blurb: 'Parent theme keeps BS3; add riv-components.min.css for new patterns.',
    stack: 'Bootstrap 3.3.7 + riv-components',
    html: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Department page · City of Riverside</title>
    <link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css" />
    <link rel="stylesheet" href="${CDN}/riv-components.min.css" />
  </head>
  <body>
    <a class="riv-skip-link" href="#main">Skip to main content</a>

    <nav class="navbar navbar-default">
      <div class="container">
        <div class="navbar-header">
          <a class="navbar-brand" href="/">City of Riverside</a>
        </div>
      </div>
    </nav>

    <main id="main" class="container" style="padding:2rem 15px;">
      <div class="row">
        <div class="col-md-8">
          <h1>Public Utilities</h1>
          <p class="lead">Pay bills and manage your account.</p>
          <div class="riv-alert riv-alert--info" role="status">
            <strong>Office hours.</strong> Customer service is open Monday–Friday, 8 a.m.–5 p.m.
          </div>
          <p>
            <a class="riv-btn riv-btn--primary" href="/pay/">Pay utility bill</a>
            <a class="btn btn-default" href="/account/">Legacy account page</a>
          </p>
        </div>
        <div class="col-md-4">
          <ul class="riv-list-group">
            <li><a class="riv-list-group__item" href="/outage/"><span>Report an outage</span></a></li>
            <li><a class="riv-list-group__item" href="/start-stop/"><span>Start or stop service</span></a></li>
          </ul>
        </div>
      </div>
    </main>
    <script src="${CDN}/riv.min.js" defer></script>
  </body>
</html>`,
  },
  {
    id: 'bootstrap-any',
    title: 'Any Bootstrap + Riv',
    blurb: 'Same recipe for Bootstrap 4/5 — load Bootstrap first, then riv-components.',
    stack: 'Bootstrap 4/5 + riv-components',
    html: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Service page · City of Riverside</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
    <link rel="stylesheet" href="${CDN}/riv-components.min.css" />
  </head>
  <body>
    <a class="riv-skip-link" href="#main">Skip to main content</a>
    <main id="main" class="container py-4">
      <div class="row g-4">
        <div class="col-lg-7">
          <h1 class="h2">Trash and recycling</h1>
          <p>Collection schedules and holiday changes.</p>
          <div class="riv-callout riv-callout--teal">
            <h2 class="riv-callout__title">Need help?</h2>
            <p>Call 311 or use Report a Problem online.</p>
          </div>
        </div>
        <div class="col-lg-5">
          <div class="riv-panel">
            <h2 class="riv-panel__title">Quick actions</h2>
            <div class="riv-actions">
              <a class="riv-btn riv-btn--primary" href="/trash/schedule/">View schedule</a>
              <a class="riv-btn riv-btn--outline" href="/311/">Report a missed pickup</a>
            </div>
          </div>
        </div>
      </div>
    </main>
    <script src="${CDN}/riv.min.js" defer></script>
  </body>
</html>`,
  },
  {
    id: 'tailwind',
    title: 'Tailwind + Riv',
    blurb: 'Tailwind layout utilities + riv-components for City brand UI.',
    stack: 'Tailwind + riv-components',
    html: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Service page · City of Riverside</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="${CDN}/riv-components.min.css" />
  </head>
  <body class="bg-slate-50 text-slate-900">
    <a class="riv-skip-link" href="#main">Skip to main content</a>
    <main id="main" class="mx-auto max-w-5xl px-4 py-10">
      <div class="grid gap-8 md:grid-cols-2">
        <div>
          <h1 class="text-3xl font-bold tracking-tight">Pay a City bill</h1>
          <p class="mt-3 text-slate-600">Tailwind handles the layout; Riv supplies the civic button and alert.</p>
          <div class="mt-6 riv-alert riv-alert--info" role="status">
            <strong>Tip.</strong> Keep <code>riv-*</code> classes on Riv components—use Tailwind on wrappers.
          </div>
        </div>
        <div class="riv-panel">
          <h2 class="riv-panel__title">Quick actions</h2>
          <div class="riv-actions">
            <a class="riv-btn riv-btn--primary" href="https://www.riversidepublicutilities.com/">Pay utility bill</a>
            <a class="riv-btn riv-btn--outline" href="https://www.riversideca.gov/services">More services</a>
          </div>
        </div>
      </div>
    </main>
    <script src="${CDN}/riv.min.js" defer></script>
  </body>
</html>`,
  },
  {
    id: 'drupal-region',
    title: 'Drupal region paste',
    blurb: 'Body/region HTML only — attach CSS via CDN or libraries.yml.',
    stack: 'Drupal + riv-components',
    html: `<a class="riv-skip-link" href="#main-content">Skip to main content</a>
<div id="main-content" class="riv-section">
  <div class="riv-container">
    <nav class="riv-breadcrumb" aria-label="Breadcrumb">
      <ol>
        <li><a href="/">Home</a></li>
        <li><a href="/departments/">Departments</a></li>
        <li aria-current="page">Public Works</li>
      </ol>
    </nav>
    <h1>Public Works</h1>
    <p class="riv-lead">Streets, graffiti abatement, and capital projects.</p>
    <div class="riv-cols riv-cols--3">
      <div class="riv-panel riv-panel--subtle">
        <h2 class="riv-panel__title">Report</h2>
        <p>Street issues and graffiti.</p>
        <a class="riv-btn riv-btn--primary" href="/311/">Report a problem</a>
      </div>
      <div class="riv-panel riv-panel--subtle">
        <h2 class="riv-panel__title">Projects</h2>
        <p>Active capital improvements.</p>
        <a class="riv-btn riv-btn--secondary" href="/projects/">View projects</a>
      </div>
      <div class="riv-panel riv-panel--subtle">
        <h2 class="riv-panel__title">Contact</h2>
        <p>Counter hours and phone.</p>
        <a class="riv-btn riv-btn--outline" href="/contact/">Get help</a>
      </div>
    </div>
  </div>
</div>`,
  },
  {
    id: 'department-shell',
    title: 'Department page shell',
    blurb: 'Masthead + services + contact — paste into any project.',
    stack: 'riv.min.css or riv-components',
    html: `<a class="riv-skip-link" href="#main">Skip to main content</a>
<div class="riv-department-masthead">
  <div class="riv-container">
    <p class="riv-kicker" style="color: var(--riv-color-gold);">Department</p>
    <h1 class="riv-hero__title" style="margin:0;">Public Utilities</h1>
    <p class="riv-measure" style="color: color-mix(in srgb, #fff 88%, transparent);">Reliable water and electric service for Riverside.</p>
  </div>
</div>
<main id="main" class="riv-section">
  <div class="riv-container">
    <h2 class="riv-h2">Services</h2>
    <ul class="riv-list-group">
      <li><a class="riv-list-group__item" href="/pay/"><span>Pay utility bill</span></a></li>
      <li><a class="riv-list-group__item" href="/outage/"><span>Report an outage</span></a></li>
      <li><a class="riv-list-group__item" href="/start-stop/"><span>Start or stop service</span></a></li>
    </ul>
    <hr class="riv-divider riv-divider--gold" />
    <article class="riv-contact-card">
      <h3 class="riv-h5">Utilities Customer Service</h3>
      <p>(951) 782-0330</p>
      <p>Online chat available weekdays</p>
    </article>
  </div>
</main>`,
  },
  {
    id: 'civic-services',
    title: 'Civic service finder page',
    blurb: 'Server-rendered service list plus progressive search. No combobox.',
    stack: 'Riverside Civic UI',
    html: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Find a City service · City of Riverside</title>
    <link rel="stylesheet" href="${CDN}/riv.min.css" />
  </head>
  <body>
    <a class="riv-skip-link" href="#main">Skip to main content</a>
    <main id="main" class="riv-container riv-section">
      <h1>Find a City service</h1>
      <section class="riv-services" data-riv-services aria-labelledby="starter-services-heading">
        <h2 class="riv-h2" id="starter-services-heading">Services</h2>
        <form class="riv-service-search" role="search" method="get" action="" data-riv-service-search>
          <div class="riv-field">
            <label class="riv-label" for="starter-service-q">Search services</label>
            <input class="riv-search" id="starter-service-q" name="q" type="search" autocomplete="off" data-riv-service-query />
          </div>
        </form>
        <p class="riv-services-status" data-riv-service-status aria-live="polite"></p>
        <ul class="riv-services-list" data-riv-service-list>
          <li class="riv-services-item" data-riv-service-id="pw-report-graffiti" data-riv-department="public-works" data-riv-action="report" data-riv-provider="311" data-riv-keywords="graffiti">
            <a class="riv-services-link" href="https://crmweb.riversideca.gov/">Report graffiti</a>
            <p class="riv-services-summary">Request graffiti removal from City property.</p>
          </li>
          <li class="riv-services-item" data-riv-service-id="rpu-pay-bill" data-riv-department="public-utilities" data-riv-action="pay" data-riv-provider="external" data-riv-keywords="pay bill">
            <a class="riv-services-link" href="https://www.riversidepublicutilities.com/">Pay electric bill</a>
            <p class="riv-services-summary">Pay your Riverside Public Utilities electric or water bill.</p>
          </li>
        </ul>
        <p class="riv-services-empty" data-riv-service-empty hidden>No matching services. Try a different search.</p>
      </section>
    </main>
    <script src="${CDN}/riv.min.js" defer></script>
  </body>
</html>`,
  },
  {
    id: 'head-snippets',
    title: 'Head snippets (CSS/JS)',
    blurb: 'Copy the right &lt;head&gt; links for your stack (docs CDN paths).',
    stack: 'Assets',
    html: `<!-- New Riv-only site -->
<link rel="stylesheet" href="${CDN}/riv.min.css" />
<script src="${CDN}/riv.min.js" defer></script>

<!-- Bootstrap coexistence (3.3.7, 4.x, or 5.x) -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
<link rel="stylesheet" href="${CDN}/riv-components.min.css" />
<script src="${CDN}/riv.min.js" defer></script>

<!-- Tailwind coexistence -->
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="${CDN}/riv-components.min.css" />
<script src="${CDN}/riv.min.js" defer></script>

<!-- Production: pin /cdn/riverside-civic-ui/0.1.0/ instead of latest.
     Never mix .btn and .riv-btn on the same element. -->`,
  },
];
