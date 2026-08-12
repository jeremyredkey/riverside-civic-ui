import { dispatchRivEvent, type RivComponent } from '../utils/auto-init.js';

/** Open instances — only one disclosure dropdown at a time (APG menubar-like exclusivity). */
const openDropdowns = new Set<Dropdown>();

/**
 * Accessible disclosure dropdown for navigation menus.
 * APG-aligned: Enter/Space toggle, Escape close, ArrowUp/Down between items, Home/End.
 * Opening one dropdown closes any other open dropdown.
 */
export class Dropdown implements RivComponent {
  private trigger: HTMLButtonElement | null = null;
  private menu: HTMLElement | null = null;
  private items: HTMLElement[] = [];
  private onTriggerClick?: (e: Event) => void;
  private onDocClick?: (e: Event) => void;
  private onKeyDown?: (e: KeyboardEvent) => void;

  constructor(private root: HTMLElement) {}

  init(): void {
    this.trigger = this.root.querySelector('[data-riv-dropdown-trigger]');
    this.menu = this.root.querySelector('[data-riv-dropdown-menu]');
    if (!this.trigger || !this.menu) return;

    this.items = Array.from(
      this.menu.querySelectorAll<HTMLElement>('a, button:not([disabled]), [role="menuitem"]'),
    );

    if (!this.trigger.hasAttribute('aria-expanded')) {
      this.trigger.setAttribute('aria-expanded', 'false');
    }
    if (!this.trigger.hasAttribute('aria-haspopup')) {
      this.trigger.setAttribute('aria-haspopup', 'true');
    }

    this.onTriggerClick = () => {
      this.toggle();
    };

    this.onDocClick = (e) => {
      if (!this.root.contains(e.target as Node)) this.close(false);
    };

    this.onKeyDown = (e) => this.handleKeys(e);

    this.trigger.addEventListener('click', this.onTriggerClick);
    document.addEventListener('click', this.onDocClick);
    this.root.addEventListener('keydown', this.onKeyDown);
  }

  open(focusFirst = true): void {
    for (const other of openDropdowns) {
      if (other !== this) other.close(false);
    }
    openDropdowns.add(this);

    this.menu!.hidden = false;
    this.trigger!.setAttribute('aria-expanded', 'true');
    if (focusFirst) this.items[0]?.focus();
    dispatchRivEvent(this.root, 'open');
  }

  close(restoreFocus = true): void {
    if (this.menu!.hidden) return;
    openDropdowns.delete(this);
    this.menu!.hidden = true;
    this.trigger!.setAttribute('aria-expanded', 'false');
    if (restoreFocus) this.trigger!.focus();
    dispatchRivEvent(this.root, 'close');
  }

  toggle(): void {
    const isOpen = this.trigger!.getAttribute('aria-expanded') === 'true';
    isOpen ? this.close() : this.open();
  }

  private handleKeys(e: KeyboardEvent): void {
    if (e.key === 'Escape') {
      e.preventDefault();
      this.close();
      return;
    }

    const open = this.trigger!.getAttribute('aria-expanded') === 'true';
    if (!open) {
      if (e.key === 'ArrowDown' && document.activeElement === this.trigger) {
        e.preventDefault();
        this.open(true);
      }
      return;
    }

    const current = document.activeElement as HTMLElement | null;
    const index = current ? this.items.indexOf(current) : -1;
    let next = index;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        next = index < 0 ? 0 : (index + 1) % this.items.length;
        break;
      case 'ArrowUp':
        e.preventDefault();
        next = index < 0 ? this.items.length - 1 : (index - 1 + this.items.length) % this.items.length;
        break;
      case 'Home':
        e.preventDefault();
        next = 0;
        break;
      case 'End':
        e.preventDefault();
        next = this.items.length - 1;
        break;
      case 'Tab':
        this.close(false);
        return;
      default:
        return;
    }

    this.items[next]?.focus();
  }

  destroy(): void {
    openDropdowns.delete(this);
    if (this.onTriggerClick) this.trigger?.removeEventListener('click', this.onTriggerClick);
    if (this.onDocClick) document.removeEventListener('click', this.onDocClick);
    if (this.onKeyDown) this.root.removeEventListener('keydown', this.onKeyDown);
  }
}

export function createDropdown(el: HTMLElement): Dropdown {
  return new Dropdown(el);
}
