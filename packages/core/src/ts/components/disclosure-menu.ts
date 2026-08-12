import { dispatchRivEvent, type RivComponent } from '../utils/auto-init.js';

export class DisclosureMenu implements RivComponent {
  private trigger: HTMLButtonElement | null = null;
  private menu: HTMLElement | null = null;
  private items: HTMLElement[] = [];
  private onTriggerClick?: (e: Event) => void;
  private onKeyDown?: (e: KeyboardEvent) => void;

  constructor(private root: HTMLElement) {}

  init(): void {
    this.trigger = this.root.querySelector('[data-riv-disclosure-trigger]');
    this.menu =
      this.root.querySelector('[data-riv-disclosure-panel]') ??
      this.root.querySelector('.riv-disclosure-menu__menu');
    this.items = Array.from(this.menu?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
    if (!this.trigger || !this.menu) return;

    this.onTriggerClick = () => this.toggle();
    this.onKeyDown = (e) => this.handleMenuKeys(e);

    this.trigger.addEventListener('click', this.onTriggerClick);
    this.root.addEventListener('keydown', this.onKeyDown);
  }

  open(): void {
    this.menu!.hidden = false;
    this.trigger!.setAttribute('aria-expanded', 'true');
    this.items[0]?.focus();
    dispatchRivEvent(this.root, 'open');
  }

  close(): void {
    this.menu!.hidden = true;
    this.trigger!.setAttribute('aria-expanded', 'false');
    this.trigger!.focus();
    dispatchRivEvent(this.root, 'close');
  }

  toggle(): void {
    const open = this.trigger!.getAttribute('aria-expanded') === 'true';
    open ? this.close() : this.open();
  }

  private handleMenuKeys(e: KeyboardEvent): void {
    if (e.key === 'Escape') {
      this.close();
      return;
    }
    if (!this.menu || this.menu.hidden) return;
    const current = this.items.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      this.items[(current + 1) % this.items.length]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      this.items[(current - 1 + this.items.length) % this.items.length]?.focus();
    }
  }

  destroy(): void {
    if (this.onTriggerClick) this.trigger?.removeEventListener('click', this.onTriggerClick);
    if (this.onKeyDown) this.root.removeEventListener('keydown', this.onKeyDown);
  }
}

export function createDisclosureMenu(el: HTMLElement): DisclosureMenu {
  return new DisclosureMenu(el);
}
