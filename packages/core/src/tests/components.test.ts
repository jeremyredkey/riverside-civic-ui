import { describe, it, expect, beforeEach, vi } from 'vitest';
import { createAccordion } from '../ts/components/accordion.js';
import { dispatchRivEvent } from '../ts/utils/auto-init.js';
import { prefersReducedMotion } from '../ts/utils/prefers-reduced-motion.js';
import { getFocusableElements, createFocusTrap } from '../ts/utils/focus-trap-lite.js';

describe('Accordion', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div data-riv-accordion>
        <button data-riv-accordion-trigger aria-expanded="false" aria-controls="p1">Water rates</button>
        <div id="p1" hidden class="riv-accordion__panel">Panel content</div>
      </div>`;
  });

  it('toggles panel on trigger click', () => {
    const root = document.querySelector('[data-riv-accordion]') as HTMLElement;
    const acc = createAccordion(root);
    acc.init();
    const trigger = root.querySelector('button')!;
    const panel = document.getElementById('p1')!;
    trigger.click();
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(panel.hidden).toBe(false);
    acc.destroy();
  });
});

describe('dispatchRivEvent', () => {
  it('dispatches riv: prefixed events', () => {
    const el = document.createElement('div');
    const spy = vi.fn();
    el.addEventListener('riv:change', spy);
    dispatchRivEvent(el, 'change', { ok: true });
    expect(spy).toHaveBeenCalled();
  });
});

describe('prefersReducedMotion', () => {
  it('returns boolean', () => {
    expect(typeof prefersReducedMotion()).toBe('boolean');
  });
});

describe('focus-trap-lite', () => {
  it('finds focusable elements', () => {
    document.body.innerHTML = '<div id="t"><button>A</button><a href="#">B</a></div>';
    const root = document.getElementById('t') as HTMLElement;
    expect(getFocusableElements(root).length).toBe(2);
  });

  it('activates and deactivates', () => {
    document.body.innerHTML = '<div id="t"><button>A</button></div>';
    const root = document.getElementById('t') as HTMLElement;
    const trap = createFocusTrap({ root });
    trap.activate();
    trap.deactivate();
  });
});
