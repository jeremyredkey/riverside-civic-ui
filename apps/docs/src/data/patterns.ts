/**
 * Copy-paste pattern kit — premium civic sections.
 * HTML matches packages/core/snippets/. Keep them in sync.
 */
export interface PatternKnob {
  name: string;
  meaning: string;
}

export interface PatternItem {
  id: string;
  title: string;
  blurb: string;
  needsJs?: boolean;
  docsHref: string;
  html: string;
  when: string[];
  avoid: string[];
  knobs: PatternKnob[];
  attributes?: PatternKnob[];
  motion: string;
  a11y: string[];
}

export const patterns: PatternItem[] = [
  {
    id: 'spotlight',
    title: 'Spotlight hero',
    blurb: 'Navy campaign opener with a gold rule and optional pointer spotlight.',
    needsJs: true,
    docsHref: '/components/patterns/spotlight/',
    html: `<header class="riv-spotlight riv-mesh" data-riv-spotlight>
  <div class="riv-spotlight__spot" aria-hidden="true"></div>
  <div class="riv-container">
    <p class="riv-kicker">City of Riverside</p>
    <h1 class="riv-spotlight__title">How can we help you today?</h1>
    <span class="riv-spotlight__rule" aria-hidden="true"></span>
    <p class="riv-lead">Pay a bill, report a problem, or find a City service. Keyboard and screen-reader access come first; the spotlight is decoration only.</p>
    <div class="riv-hero__actions">
      <a class="riv-btn riv-btn--primary" href="https://www.riversidepublicutilities.com/">Pay a utility bill</a>
      <a class="riv-btn riv-btn--outline riv-btn--on-dark" href="https://crmweb.riversideca.gov/">Report a problem</a>
    </div>
  </div>
</header>`,
    when: [
      'A department or campaign landing needs a full-width opener with a clear H1 and two actions.',
      'You want a restrained spotlight or grid texture without a card grid.',
    ],
    avoid: [
      'Interior service pages — use the simple navy hero or a page title.',
      'Any design that makes the moving light required to read the text.',
    ],
    knobs: [
      { name: '--riv-spotlight-x / --riv-spotlight-y', meaning: 'Spot position. JS updates these on fine pointers.' },
      { name: '--riv-spotlight-size', meaning: 'Radius of the gold wash.' },
      { name: '--riv-spotlight-spot', meaning: 'Spot color. Keep it a low-opacity gold mix.' },
      { name: '--riv-mesh-size / --riv-mesh-color', meaning: 'Grid scale and line color on .riv-mesh.' },
    ],
    attributes: [
      { name: 'data-riv-spotlight', meaning: 'Optional pointer follow. Hero is complete without it.' },
    ],
    motion: 'Pointer follow runs only for fine pointers with hover, and never when prefers-reduced-motion or .riv-reduce-motion is set. The default spot stays in place for keyboard and touch.',
    a11y: [
      'H1 is the page title. Actions are real links with visible focus.',
      'Spot and mesh are aria-hidden decoration.',
      'Text is white on navy. Gold is a 4px rule and button fill (navy on gold) — never white-on-gold.',
    ],
  },
  {
    id: 'mesh',
    title: 'Background mesh',
    blurb: 'CSS-only grid or dots behind a section. Contrast stays on the text layer.',
    docsHref: '/components/patterns/mesh/',
    html: `<section class="riv-section riv-section--navy riv-mesh riv-mesh--dots">
  <div class="riv-container">
    <header class="riv-section-head riv-section-head--inverse">
      <p class="riv-kicker">Background</p>
      <h2>A dotted field that never covers the words</h2>
      <p class="riv-lead">The grid sits on a decorative layer. Body text stays white on navy.</p>
    </header>
  </div>
</section>`,
    when: ['A navy or light band needs quiet texture without photos or illustration.'],
    avoid: ['Placing the mesh on the text itself or lowering type contrast to “see the grid.”'],
    knobs: [
      { name: '.riv-mesh--dots', meaning: 'Dotted field instead of lines.' },
      { name: '.riv-mesh--on-light', meaning: 'Navy-tinted lines for light surfaces.' },
      { name: '--riv-mesh-size', meaning: 'Grid cell size.' },
      { name: '--riv-mesh-color', meaning: 'Line or dot color.' },
    ],
    motion: 'None.',
    a11y: ['Decorative ::before only. Direct children with aria-hidden stay behind the content layer.'],
  },
  {
    id: 'section-head',
    title: 'Section header',
    blurb: 'Kicker, title, and lede so bands compose quickly.',
    docsHref: '/components/patterns/section-head/',
    html: `<header class="riv-section-head">
  <p class="riv-kicker">Residents</p>
  <h2>Start a building permit</h2>
  <p class="riv-lead">Gather your project address and plans, then apply online with Community and Economic Development.</p>
</header>`,
    when: ['Every content band should open with a kicker, heading, and one-sentence lede.'],
    avoid: ['Using gold text on white for the kicker — .riv-kicker is teal on light, gold on navy (.riv-section-head--inverse).'],
    knobs: [
      { name: '.riv-section-head--center', meaning: 'Centered block for campaign bands.' },
      { name: '.riv-section-head--inverse', meaning: 'White type and gold kicker on navy.' },
    ],
    motion: 'None.',
    a11y: ['Use a real heading level for the page outline. Kicker is not a heading.'],
  },
  {
    id: 'mark',
    title: 'Phrase mark',
    blurb: 'Gold underline on a short phrase. Navy (or inherited) text stays.',
    docsHref: '/components/patterns/mark/',
    html: `<p>Riverside is a <mark class="riv-mark">City of Arts &amp; Innovation</mark> — the gold mark is an underline, never gold text on white.</p>`,
    when: ['You need to stress a short official phrase inside a sentence.'],
    avoid: ['Highlighting whole paragraphs, or filling the mark with gold and white type.'],
    knobs: [],
    motion: 'None.',
    a11y: ['Uses semantic mark. Color is not the only cue — a 3px gold underline remains if color is ignored.'],
  },
  {
    id: 'feature-split',
    title: 'Editorial feature split',
    blurb: 'Photo plus prose. Not a card. Ships in riv-components.',
    needsJs: true,
    docsHref: '/components/patterns/feature-split/',
    html: `<section class="riv-section riv-mesh riv-mesh--on-light">
  <div class="riv-container">
    <div class="riv-feature-split">
      <figure class="riv-feature-split__media riv-figure">
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Riverside_City_Hall.jpg/960px-Riverside_City_Hall.jpg" width="960" height="640" alt="Riverside City Hall" loading="lazy" referrerpolicy="no-referrer" />
        <figcaption>Riverside City Hall</figcaption>
      </figure>
      <div class="riv-feature-split__copy" data-riv-reveal>
        <header class="riv-section-head">
          <p class="riv-kicker">City Hall</p>
          <h2>Visit us downtown</h2>
        </header>
        <p>City offices are at 3900 Main Street. Bring a photo ID for counter services. Online services stay available when the building is closed.</p>
        <div class="riv-actions">
          <a class="riv-btn riv-btn--primary" href="https://www.riversideca.gov/building/">Building permits</a>
          <a class="riv-btn riv-btn--outline" href="https://crmweb.riversideca.gov/">Report a problem</a>
        </div>
      </div>
    </div>
  </div>
</section>`,
    when: ['A department story needs one photograph and a short explanation, not a mosaic of cards.'],
    avoid: ['Hover-tilt images, bento cells, or treating the figure as a clickable card.'],
    knobs: [
      { name: '.riv-feature-split--media-end', meaning: 'Photo on the right from the md breakpoint up.' },
      { name: 'data-riv-reveal', meaning: 'Optional fade-in on the copy. Instant with reduced motion.' },
    ],
    motion: 'Reveal is optional. Reduced motion shows the copy immediately.',
    a11y: ['Figure + figcaption. Heading in the copy. Meaningful alt on the photo.'],
  },
  {
    id: 'trace',
    title: 'Trace timeline',
    blurb: 'Semantic project timeline. Optional gold beam follows scroll.',
    needsJs: true,
    docsHref: '/components/patterns/trace/',
    html: `<section class="riv-section">
  <div class="riv-container">
    <header class="riv-section-head">
      <p class="riv-kicker">Capital projects</p>
      <h2>Market Street improvements</h2>
      <p class="riv-lead">A simple project history. The gold beam fills as you scroll; the dates stay readable without it.</p>
    </header>
    <ol class="riv-trace" data-riv-trace>
      <li>
        <time datetime="2025-01">January 2025</time>
        <h3 class="riv-trace__title">Community meetings</h3>
        <p>Residents reviewed the draft alignment and parking changes.</p>
      </li>
      <li>
        <time datetime="2025-06">June 2025</time>
        <h3 class="riv-trace__title">Council approval</h3>
        <p>City Council adopted the construction contract.</p>
      </li>
      <li>
        <time datetime="2026-03">March 2026</time>
        <h3 class="riv-trace__title">Construction underway</h3>
        <p>Lane reductions are posted on Riverside Alerts during work hours.</p>
      </li>
      <li>
        <time datetime="2026-11">November 2026</time>
        <h3 class="riv-trace__title">Planned reopening</h3>
        <p>Full street access returns after striping and signal testing.</p>
      </li>
    </ol>
  </div>
</section>`,
    when: ['A capital project, ordinance history, or permit path needs a dated sequence.'],
    avoid: [
      'Replacing the existing compact .riv-timeline on a status page — this is the editorial version.',
      'Auto-playing content or requiring the beam to understand the order.',
    ],
    knobs: [{ name: '--riv-trace-progress', meaning: 'Beam fill. 100% by default (complete without JS).' }],
    attributes: [{ name: 'data-riv-trace', meaning: 'Scroll updates --riv-trace-progress. Skipped when motion is reduced.' }],
    motion: 'Without JS, or with reduced motion, the beam is fully gold. Scroll tracing is extra.',
    a11y: ['Ordered list + time + headings. Dots are not the only cue — dates are in text.'],
  },
  {
    id: 'sticky-steps',
    title: 'Sticky how-it-works',
    blurb: 'Stacked steps. Intro can stick on large screens. CSS only.',
    docsHref: '/components/patterns/sticky-steps/',
    html: `<section class="riv-section">
  <div class="riv-container">
    <div class="riv-sticky-steps">
      <header class="riv-sticky-steps__intro riv-section-head">
        <p class="riv-kicker">How it works</p>
        <h2>Report a street problem</h2>
        <p class="riv-lead">Four steps. On a wide screen this intro stays in view while you read the list.</p>
      </header>
      <ol class="riv-sticky-steps__list">
        <li>
          <h3>Note the location</h3>
          <p>Use a street address or the nearest cross streets. A photo helps Public Works find the issue.</p>
        </li>
        <li>
          <h3>Choose the request type</h3>
          <p>Graffiti, potholes, street lights, and missed trash each route to a different crew.</p>
        </li>
        <li>
          <h3>Submit online or call 311</h3>
          <p>Use <a class="riv-text-link" href="https://crmweb.riversideca.gov/">Report a Problem</a> or call 311 during posted hours.</p>
        </li>
        <li>
          <h3>Keep your confirmation number</h3>
          <p>You can check status with that number. Crews typically follow up within two business days.</p>
        </li>
      </ol>
    </div>
  </div>
</section>`,
    when: ['A resident task has 3–6 steps and a short intro worth keeping on screen.'],
    avoid: ['Using this instead of .riv-process-steps inside a tight form. Don’t scroll-jack or snap the page.'],
    knobs: [],
    motion: 'position: sticky only. No parallax. Text does not move independently of the page.',
    a11y: ['Numbered ol. Gold numerals with navy text. Sticky intro is visual only — the list remains in DOM order.'],
  },
  {
    id: 'quote-band',
    title: 'Quote band',
    blurb: 'One featured quote on navy. Not a carousel of faces.',
    docsHref: '/components/patterns/quote-band/',
    html: `<figure class="riv-quote-band">
  <div class="riv-container">
    <blockquote>
      <p>Our parks teams keep Fairmount Park welcoming for families every weekend.</p>
    </blockquote>
    <figcaption>Parks, Recreation and Community Services volunteer coordinator</figcaption>
  </div>
</figure>`,
    when: ['A campaign or annual report needs one attributed quote.'],
    avoid: ['Card carousels of headshots. Use the existing quote component for an inline pull quote.'],
    knobs: [],
    motion: 'None.',
    a11y: ['figure / blockquote / figcaption. Gold caption on navy. Quote text is white, not italic-only.'],
  },
  {
    id: 'partners',
    title: 'Partner strip',
    blurb: 'Static program wordmarks. Marquee is opt-in and must pause.',
    needsJs: true,
    docsHref: '/components/patterns/partners/',
    html: `<div class="riv-partners" data-riv-partners>
  <div class="riv-container">
    <p class="riv-partners__label" id="riv-partners-label">City programs</p>
    <div class="riv-partners__viewport">
      <div class="riv-partners__track">
        <ul class="riv-partners__list" aria-labelledby="riv-partners-label">
          <li><a href="https://www.engageriverside.com/">Engage Riverside</a></li>
          <li><a href="https://www.shopriverside.com/">Shop Riverside</a></li>
          <li><a href="https://www.riversidepublicutilities.com/">Riverside Public Utilities</a></li>
          <li><a href="https://crmweb.riversideca.gov/">Report a Problem</a></li>
        </ul>
      </div>
    </div>
  </div>
</div>`,
    when: ['You need to name City programs or partners without a logo lockup file.'],
    avoid: [
      'Defaulting to a marquee. If you add .riv-partners--marquee, include the pause button and riv.min.js.',
      'Fake official seals or invented partner URLs.',
    ],
    knobs: [
      { name: '.riv-partners--marquee', meaning: 'Opt-in motion. Animates only after JS adds .is-enhanced.' },
      { name: '--riv-partners-duration', meaning: 'Loop length when enhanced.' },
    ],
    attributes: [
      { name: 'data-riv-partners', meaning: 'Enables marquee clone + pause when the marquee class is present.' },
      { name: 'data-riv-partners-pause', meaning: 'Pause/play control. Hidden until enhanced.' },
    ],
    motion:
      'Static by default. Marquee starts only with JS, pauses on hover, focus-within, and the pause button, and is disabled for reduced motion.',
    a11y: [
      'Wordmarks are text links, not images without names.',
      'Cloned marquee list is aria-hidden with tabindex=-1 on links.',
    ],
  },
  {
    id: 'ribbon',
    title: 'Announcement ribbon',
    blurb: 'High-contrast strip. Optional dismiss stored for the session.',
    needsJs: true,
    docsHref: '/components/patterns/ribbon/',
    html: `<div class="riv-ribbon" data-riv-ribbon data-riv-ribbon-id="cooling-centers" role="status">
  <div class="riv-container riv-ribbon__inner">
    <p>
      Cooling centers are open during extreme heat.
      <a href="https://www.engageriverside.com/">Find locations on Engage Riverside</a>.
    </p>
    <button type="button" class="riv-ribbon__dismiss" data-riv-ribbon-dismiss>Dismiss</button>
  </div>
</div>`,
    when: ['A short, citywide, non-emergency notice should sit above the page.'],
    avoid: [
      'Emergencies — use .riv-emergency-alert.',
      'Toasts or stacked notifications. This is not a toast library.',
    ],
    knobs: [
      { name: '.riv-ribbon--navy', meaning: 'Navy field, white text, gold focus ring.' },
      { name: '--riv-ribbon-bg / --riv-ribbon-fg', meaning: 'Surface and text. Default is navy on gold.' },
    ],
    attributes: [
      { name: 'data-riv-ribbon', meaning: 'Wires dismiss.' },
      { name: 'data-riv-ribbon-id', meaning: 'Session key so dismiss lasts for the tab session.' },
      { name: 'data-riv-ribbon-dismiss', meaning: 'Dismiss button.' },
    ],
    motion: 'None besides hiding. Without JS the ribbon stays; the button does nothing.',
    a11y: [
      'role="status" for non-urgent notices.',
      'Navy text on gold. Focus ring is navy on the gold ribbon.',
      'Dismiss is 2.75rem tall.',
    ],
  },
  {
    id: 'want',
    title: 'I want to… list',
    blurb: 'Editorial action list in the same language as the service finder.',
    docsHref: '/components/patterns/want/',
    html: `<nav class="riv-want" aria-labelledby="riv-want-title">
  <header class="riv-section-head">
    <p class="riv-kicker">Services</p>
    <h2 id="riv-want-title">I want to…</h2>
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
        <span class="riv-want__action">Report graffiti or a street issue</span>
        <span class="riv-want__hint">Public Works · 311</span>
      </a>
    </li>
    <li>
      <a href="https://www.riversideca.gov/building/">
        <span class="riv-want__action">Apply for a building permit</span>
        <span class="riv-want__hint">Community and Economic Development</span>
      </a>
    </li>
    <li>
      <a href="https://www.engageriverside.com/">
        <span class="riv-want__action">Comment on a City project</span>
        <span class="riv-want__hint">Engage Riverside</span>
      </a>
    </li>
  </ul>
</nav>`,
    when: ['A landing page should answer “I want to…” without a searchable catalog.'],
    avoid: [
      'Forking .riv-services styles. For a searchable finder, use the service finder.',
      'Cards, hover lift, or a combobox.',
    ],
    knobs: [],
    motion: 'None. Hover/focus uses a teal start border and a light background — no elevation.',
    a11y: ['Nav labelled by the heading. Links include the destination name in adjacent text.'],
  },
  {
    id: 'compare',
    title: 'Before / after',
    blurb: 'Two photos and a range control. 50/50 without JavaScript.',
    needsJs: true,
    docsHref: '/components/patterns/compare/',
    html: `<figure class="riv-compare riv-compare--demo" data-riv-compare>
  <div class="riv-compare__frame">
    <img class="riv-compare__after" src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Riverside_City_Hall.jpg/960px-Riverside_City_Hall.jpg" width="960" height="640" alt="Riverside City Hall in color" loading="lazy" referrerpolicy="no-referrer" />
    <img class="riv-compare__before" src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Riverside_City_Hall.jpg/960px-Riverside_City_Hall.jpg" width="960" height="640" alt="Riverside City Hall in grayscale, standing in for an archival photo" loading="lazy" referrerpolicy="no-referrer" />
    <span class="riv-compare__rule" aria-hidden="true"></span>
  </div>
  <div class="riv-compare__control">
    <label class="riv-label" for="riv-compare-range">Compare before and after</label>
    <input id="riv-compare-range" type="range" min="0" max="100" value="50" data-riv-compare-range />
  </div>
  <figcaption>Demo comparison — replace both images with your project photos.</figcaption>
</figure>`,
    when: ['A capital project has archival and current photos worth comparing.'],
    avoid: ['Dragging the image as the only control. The range is the accessible control.'],
    knobs: [
      { name: '--riv-compare-pos', meaning: 'Clip position. Defaults to 50%.' },
      { name: '.riv-compare--demo', meaning: 'Grayscale on the before layer for this demo photo. Remove for real pairs.' },
    ],
    attributes: [
      { name: 'data-riv-compare', meaning: 'Syncs the range to --riv-compare-pos.' },
      { name: 'data-riv-compare-range', meaning: 'Native range input.' },
    ],
    motion: 'Clip updates with the range. No autoplay. Reduced motion does not hide either photo.',
    a11y: [
      'Both images keep distinct alt text.',
      'The slider has a visible label. Keyboard users can move it.',
      'Gold rule is decorative.',
    ],
  },
  {
    id: 'reveal',
    title: 'Scroll reveal',
    blurb: 'Existing Civic UI helper. Content is visible without JS.',
    needsJs: true,
    docsHref: '/components/patterns/reveal/',
    html: `<div data-riv-reveal>
  <h2>This heading fades in on scroll</h2>
  <p>Without JavaScript, or with reduced motion, the content is fully visible. Motion is never required to read it.</p>
</div>`,
    when: ['A pattern band should ease in as it enters the viewport.'],
    avoid: ['Revealing the only copy of critical information. Never delay meaning.'],
    knobs: [],
    attributes: [{ name: 'data-riv-reveal', meaning: 'Adds .riv-reveal and .is-visible via Intersection Observer.' }],
    motion: 'prefers-reduced-motion and .riv-reduce-motion skip the fade and show content immediately.',
    a11y: ['If JS fails, there is no .riv-reveal class, so opacity is not applied. Reduced motion forces .is-visible.'],
  },
];

export function getPattern(id: string): PatternItem | undefined {
  return patterns.find((item) => item.id === id);
}
