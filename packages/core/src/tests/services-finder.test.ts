import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { ServicesFinder } from '../ts/components/services.js';

const markup = `
  <section class="riv-services" data-riv-services id="finder">
    <form class="riv-service-search" role="search" data-riv-service-search>
      <label class="riv-label" for="q">Search services</label>
      <input class="riv-search" id="q" name="q" type="search" data-riv-service-query />
    </form>
    <p class="riv-services-status" data-riv-service-status aria-live="polite" aria-atomic="true"></p>
    <ul class="riv-services-list" data-riv-service-list>
      <li class="riv-services-item" data-riv-service-id="pw-report-graffiti" data-riv-department="public-works" data-riv-action="report" data-riv-provider="311" data-riv-keywords="graffiti vandalism">
        <a class="riv-services-link" href="https://crmweb.riversideca.gov/">Report graffiti</a>
        <p class="riv-services-summary">Request graffiti removal from City property.</p>
      </li>
      <li class="riv-services-item" data-riv-service-id="rpu-pay-bill" data-riv-department="public-utilities" data-riv-action="pay" data-riv-provider="external" data-riv-keywords="pay bill electric">
        <a class="riv-services-link" href="https://www.riversidepublicutilities.com/">Pay electric bill</a>
        <p class="riv-services-summary">Pay your Riverside Public Utilities electric or water bill.</p>
      </li>
    </ul>
    <p class="riv-services-empty" data-riv-service-empty hidden>No matching services. Try a different search.</p>
  </section>
`;

describe('ServicesFinder', () => {
  let root: HTMLElement;
  let finder: ServicesFinder;

  beforeEach(() => {
    document.body.innerHTML = markup;
    root = document.getElementById('finder')!;
    finder = new ServicesFinder(root);
    finder.init();
  });

  afterEach(() => {
    finder.destroy();
    document.body.innerHTML = '';
  });

  it('keeps no-JS markup: labeled search, list links, and live status', () => {
    expect(root.querySelector('a[href="https://crmweb.riversideca.gov/"]')).not.toBeNull();
    expect(root.querySelector('a[href="https://www.riversidepublicutilities.com/"]')).not.toBeNull();
    expect(root.querySelector('input[type="search"]')).not.toBeNull();
    expect(root.querySelector('[data-riv-service-status]')?.getAttribute('aria-live')).toBe('polite');
    expect(root.querySelector('[role="combobox"]')).toBeNull();
    expect(root.getAttribute('aria-haspopup')).toBeNull();
  });

  it('filters the list as the resident types and announces the count', () => {
    const input = root.querySelector<HTMLInputElement>('[data-riv-service-query]')!;
    input.value = 'graffiti';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    const graffiti = root.querySelector<HTMLElement>('[data-riv-service-id="pw-report-graffiti"]')!;
    const pay = root.querySelector<HTMLElement>('[data-riv-service-id="rpu-pay-bill"]')!;
    expect(graffiti.hidden).toBe(false);
    expect(pay.hidden).toBe(true);
    expect(root.querySelector('[data-riv-service-status]')?.textContent).toMatch(/1 of 2 services/);
  });

  it('shows the empty message when nothing matches', () => {
    const input = root.querySelector<HTMLInputElement>('[data-riv-service-query]')!;
    input.value = 'passport';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    expect(root.querySelector<HTMLElement>('[data-riv-service-empty]')!.hidden).toBe(false);
    expect(root.querySelector('[data-riv-service-status]')?.textContent).toMatch(/no matching services/i);
  });

  it('clears the query on Escape', () => {
    const input = root.querySelector<HTMLInputElement>('[data-riv-service-query]')!;
    input.value = 'graffiti';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(input.value).toBe('');
    expect(root.querySelector<HTMLElement>('[data-riv-service-id="rpu-pay-bill"]')!.hidden).toBe(false);
  });

  it('honors department scope from data-riv-department', () => {
    finder.destroy();
    root.setAttribute('data-riv-department', 'public-utilities');
    finder = new ServicesFinder(root);
    finder.init();
    expect(root.querySelector<HTMLElement>('[data-riv-service-id="pw-report-graffiti"]')!.hidden).toBe(true);
    expect(root.querySelector<HTMLElement>('[data-riv-service-id="rpu-pay-bill"]')!.hidden).toBe(false);
  });

  it('destroy removes input listeners', () => {
    finder.destroy();
    const input = root.querySelector<HTMLInputElement>('[data-riv-service-query]')!;
    input.value = 'graffiti';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    expect(root.querySelector<HTMLElement>('[data-riv-service-id="rpu-pay-bill"]')!.hidden).toBe(false);
  });
});
