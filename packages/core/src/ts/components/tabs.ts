import { dispatchRivEvent, type RivComponent } from '../utils/auto-init.js';

export class Tabs implements RivComponent {
  private tabList: HTMLElement | null = null;
  private tabs: HTMLButtonElement[] = [];
  private panels: HTMLElement[] = [];
  private handlers = new Map<HTMLButtonElement, (e: Event) => void>();
  private onKeyDown?: (e: KeyboardEvent) => void;

  constructor(private root: HTMLElement) {}

  init(): void {
    this.tabList = this.root.querySelector('[data-riv-tabs-list]');
    this.tabs = Array.from(this.root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    this.panels = Array.from(this.root.querySelectorAll<HTMLElement>('[role="tabpanel"]'));

    this.tabs.forEach((tab, index) => {
      const handler = () => this.selectTab(index);
      tab.addEventListener('click', handler);
      this.handlers.set(tab, handler);
    });

    this.onKeyDown = (e) => this.handleKeys(e);
    this.tabList?.addEventListener('keydown', this.onKeyDown);
  }

  selectTab(index: number): void {
    this.tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      this.panels[i].hidden = !selected;
    });
    this.tabs[index]?.focus();
    dispatchRivEvent(this.root, 'change', { index });
  }

  private handleKeys(e: KeyboardEvent): void {
    const current = this.tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
    let next = current;
    if (e.key === 'ArrowRight') next = (current + 1) % this.tabs.length;
    else if (e.key === 'ArrowLeft') next = (current - 1 + this.tabs.length) % this.tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = this.tabs.length - 1;
    else return;
    e.preventDefault();
    this.selectTab(next);
  }

  destroy(): void {
    for (const [tab, handler] of this.handlers) {
      tab.removeEventListener('click', handler);
    }
    if (this.onKeyDown) this.tabList?.removeEventListener('keydown', this.onKeyDown);
    this.handlers.clear();
  }
}

export function createTabs(el: HTMLElement): Tabs {
  return new Tabs(el);
}
