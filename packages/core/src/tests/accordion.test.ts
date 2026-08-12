import { describe, expect, it, beforeEach, afterEach } from 'vitest';
import { Accordion } from '../ts/components/accordion.js';

describe('Accordion', () => {
  let root: HTMLElement;
  let accordion: Accordion;

  beforeEach(() => {
    document.body.innerHTML = `
      <div data-riv-accordion id="faq">
        <button type="button" data-riv-accordion-trigger aria-controls="p1" aria-expanded="false">Hours</button>
        <div id="p1" hidden>City Hall is open weekdays 8 a.m. to 5 p.m.</div>
        <button type="button" data-riv-accordion-trigger aria-controls="p2" aria-expanded="false">Utilities</button>
        <div id="p2" hidden>Pay your Riverside Public Utilities bill online.</div>
      </div>
    `;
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
    triggers[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    expect(document.activeElement).toBe(triggers[1]);
    triggers[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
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
      `<div data-riv-accordion id="faq2">
        <button type="button" data-riv-accordion-trigger aria-controls="q1" aria-expanded="false">Q</button>
        <div id="q1" hidden>A</div>
      </div>`,
    );
    const root2 = document.getElementById('faq2')!;
    const a2 = new Accordion(root2);
    a2.init();
    root2.querySelector('button')!.click();
    expect(document.getElementById('q1')!.hidden).toBe(false);
    a2.destroy();
  });
});
