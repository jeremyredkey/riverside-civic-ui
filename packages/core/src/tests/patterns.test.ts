import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  civicMotionOff,
  createCompare,
  createPartners,
  createRibbon,
  createSpotlight,
  createTrace,
  readRibbonDismissed,
  writeRibbonDismissed,
} from '../ts/components/patterns.js';

const snippetsDir = resolve(dirname(fileURLToPath(import.meta.url)), '../../snippets');

function snippet(name: string): string {
  return readFileSync(resolve(snippetsDir, name), 'utf8');
}

describe('civicMotionOff', () => {
  afterEach(() => {
    document.documentElement.classList.remove('riv-reduce-motion');
    document.body.classList.remove('riv-reduce-motion');
  });

  it('is true when .riv-reduce-motion is on the document', () => {
    document.documentElement.classList.add('riv-reduce-motion');
    expect(civicMotionOff()).toBe(true);
  });
});

describe('Spotlight', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    document.documentElement.classList.remove('riv-reduce-motion');
  });

  it('does not follow the pointer when motion is reduced', () => {
    document.documentElement.classList.add('riv-reduce-motion');
    document.body.innerHTML = snippet('spotlight.html');
    const root = document.querySelector('[data-riv-spotlight]') as HTMLElement;
    const spot = createSpotlight(root);
    spot.init();
    root.dispatchEvent(new Event('pointermove'));
    expect(root.style.getPropertyValue('--riv-spotlight-x')).toBe('');
    spot.destroy();
  });
});

describe('Partners', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('leaves a static strip alone', () => {
    document.body.innerHTML = snippet('partners.html');
    const root = document.querySelector('[data-riv-partners]') as HTMLElement;
    const partners = createPartners(root);
    partners.init();
    expect(root.classList.contains('is-enhanced')).toBe(false);
    expect(root.querySelectorAll('.riv-partners__list')).toHaveLength(1);
    partners.destroy();
  });

  it('pauses an enhanced marquee', () => {
    document.body.innerHTML = snippet('partners-marquee.html');
    const root = document.querySelector('[data-riv-partners]') as HTMLElement;
    const partners = createPartners(root);
    partners.init();
    expect(root.classList.contains('is-enhanced')).toBe(true);
    const pause = root.querySelector('[data-riv-partners-pause]') as HTMLButtonElement;
    expect(pause.hidden).toBe(false);
    pause.click();
    expect(root.classList.contains('is-paused')).toBe(true);
    expect(pause.getAttribute('aria-pressed')).toBe('true');
    partners.destroy();
    expect(root.classList.contains('is-enhanced')).toBe(false);
  });
});

describe('Ribbon', () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  afterEach(() => {
    document.body.innerHTML = '';
    sessionStorage.clear();
  });

  it('dismisses and remembers the session key', () => {
    document.body.innerHTML = snippet('ribbon.html');
    const root = document.querySelector('[data-riv-ribbon]') as HTMLElement;
    const ribbon = createRibbon(root);
    ribbon.init();
    (root.querySelector('[data-riv-ribbon-dismiss]') as HTMLButtonElement).click();
    expect(root.hidden).toBe(true);
    expect(readRibbonDismissed('cooling-centers')).toBe(true);
    ribbon.destroy();
  });

  it('stays hidden when already dismissed this session', () => {
    writeRibbonDismissed('cooling-centers');
    document.body.innerHTML = snippet('ribbon.html');
    const root = document.querySelector('[data-riv-ribbon]') as HTMLElement;
    const ribbon = createRibbon(root);
    ribbon.init();
    expect(root.hidden).toBe(true);
    ribbon.destroy();
  });
});

describe('Compare', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('updates --riv-compare-pos from the range', () => {
    document.body.innerHTML = snippet('compare.html');
    const root = document.querySelector('[data-riv-compare]') as HTMLElement;
    const compare = createCompare(root);
    compare.init();
    const input = root.querySelector('[data-riv-compare-range]') as HTMLInputElement;
    input.value = '25';
    input.dispatchEvent(new Event('input'));
    expect(root.style.getPropertyValue('--riv-compare-pos')).toBe('25%');
    compare.destroy();
  });
});

describe('Trace', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    document.documentElement.classList.remove('riv-reduce-motion');
  });

  it('fills the beam when motion is reduced', () => {
    document.documentElement.classList.add('riv-reduce-motion');
    document.body.innerHTML = snippet('trace.html');
    const root = document.querySelector('[data-riv-trace]') as HTMLElement;
    const trace = createTrace(root);
    trace.init();
    expect(root.style.getPropertyValue('--riv-trace-progress')).toBe('100%');
    trace.destroy();
  });
});

describe('pattern snippets', () => {
  it('spotlight is a header with an h1 and actions', () => {
    const html = snippet('spotlight.html');
    expect(html).toContain('<header');
    expect(html).toContain('<h1');
    expect(html).toContain('data-riv-spotlight');
    expect(html).toContain('riv-btn--primary');
  });

  it('trace is a semantic ol of timed items', () => {
    const html = snippet('trace.html');
    expect(html).toContain('<ol class="riv-trace"');
    expect(html).toContain('<time ');
    expect(html).not.toContain('riv-trace__beam');
  });

  it('want list is a labelled nav of links', () => {
    const html = snippet('want.html');
    expect(html).toContain('<nav class="riv-want"');
    expect(html).toContain('aria-labelledby');
    expect(html).toContain('riv-want__action');
    expect(html).not.toContain('combobox');
  });

  it('sticky steps use an ordered list', () => {
    expect(snippet('sticky-steps.html')).toContain('<ol class="riv-sticky-steps__list"');
  });

  it('quote band uses figure and blockquote', () => {
    const html = snippet('quote-band.html');
    expect(html).toContain('<figure class="riv-quote-band"');
    expect(html).toContain('<blockquote>');
    expect(html).toContain('<figcaption>');
  });

  it('ribbon is a status region with a dismiss control', () => {
    const html = snippet('ribbon.html');
    expect(html).toContain('role="status"');
    expect(html).toContain('data-riv-ribbon-dismiss');
  });

  it('compare exposes a labelled range', () => {
    const html = snippet('compare.html');
    expect(html).toContain('type="range"');
    expect(html).toContain('<label');
    expect(html).toContain('data-riv-compare-range');
  });

  it('partners default strip is a list of real City destinations', () => {
    const html = snippet('partners.html');
    expect(html).toContain('https://www.engageriverside.com/');
    expect(html).toContain('https://www.riversidepublicutilities.com/');
    expect(html).not.toContain('riv-partners--marquee');
  });
});
