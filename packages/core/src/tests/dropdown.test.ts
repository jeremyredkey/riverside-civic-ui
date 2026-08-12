import { describe, it, expect, beforeEach } from 'vitest';
import { createDropdown } from '../ts/components/dropdown.js';

function mountPair() {
  document.body.innerHTML = `
    <div data-riv-dropdown id="a">
      <button data-riv-dropdown-trigger aria-expanded="false">A</button>
      <ul data-riv-dropdown-menu hidden>
        <li><a href="#a1">A1</a></li>
      </ul>
    </div>
    <div data-riv-dropdown id="b">
      <button data-riv-dropdown-trigger aria-expanded="false">B</button>
      <ul data-riv-dropdown-menu hidden>
        <li><a href="#b1">B1</a></li>
      </ul>
    </div>`;
  const a = createDropdown(document.getElementById('a')!);
  const b = createDropdown(document.getElementById('b')!);
  a.init();
  b.init();
  return { a, b };
}

describe('Dropdown exclusive open', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('closes the first menu when a second opens', () => {
    const { a, b } = mountPair();
    const aTrigger = document.querySelector('#a [data-riv-dropdown-trigger]') as HTMLButtonElement;
    const bTrigger = document.querySelector('#b [data-riv-dropdown-trigger]') as HTMLButtonElement;
    const aMenu = document.querySelector('#a [data-riv-dropdown-menu]') as HTMLElement;
    const bMenu = document.querySelector('#b [data-riv-dropdown-menu]') as HTMLElement;

    aTrigger.click();
    expect(aTrigger.getAttribute('aria-expanded')).toBe('true');
    expect(aMenu.hidden).toBe(false);

    bTrigger.click();
    expect(bTrigger.getAttribute('aria-expanded')).toBe('true');
    expect(bMenu.hidden).toBe(false);
    expect(aTrigger.getAttribute('aria-expanded')).toBe('false');
    expect(aMenu.hidden).toBe(true);

    a.destroy();
    b.destroy();
  });
});
