import { createFocusTrap } from '../utils/focus-trap-lite.js';
import { dispatchRivEvent, type RivComponent } from '../utils/auto-init.js';

export class MobileNavigation implements RivComponent {
  private drawer: HTMLElement | null = null;
  private toggles: HTMLButtonElement[] = [];
  private overlay: HTMLElement | null = null;
  private trap!: ReturnType<typeof createFocusTrap>;
  private onToggle?: (e: Event) => void;
  private onOverlayClick?: (e: Event) => void;
  private onKeyDown?: (e: KeyboardEvent) => void;

  constructor(private root: HTMLElement) {}

  init(): void {
    this.drawer = this.root.querySelector('[data-riv-mobile-nav-drawer]');
    this.toggles = Array.from(this.root.querySelectorAll('[data-riv-mobile-nav-toggle]'));
    this.overlay = this.root.querySelector('[data-riv-mobile-nav-overlay]');
    if (!this.drawer || this.toggles.length === 0) return;

    this.trap = createFocusTrap({ root: this.drawer.querySelector('.riv-mobile-nav__panel') ?? this.drawer });

    this.onToggle = () => this.toggleDrawer();
    this.onOverlayClick = () => this.close();
    this.onKeyDown = (e) => {
      if (e.key === 'Escape') this.close();
    };

    this.toggles.forEach((btn) => btn.addEventListener('click', this.onToggle!));
    this.overlay?.addEventListener('click', this.onOverlayClick);
    this.root.addEventListener('keydown', this.onKeyDown);
  }

  open(): void {
    this.drawer!.classList.add('is-open');
    this.toggles.forEach((btn) => btn.setAttribute('aria-expanded', 'true'));
    document.body.style.overflow = 'hidden';
    this.trap.activate();
    dispatchRivEvent(this.root, 'open');
  }

  close(): void {
    this.drawer!.classList.remove('is-open');
    this.toggles.forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
    document.body.style.overflow = '';
    this.trap.deactivate();
    this.toggles[0]?.focus();
    dispatchRivEvent(this.root, 'close');
  }

  toggleDrawer(): void {
    const isOpen = this.drawer!.classList.contains('is-open');
    isOpen ? this.close() : this.open();
  }

  destroy(): void {
    if (this.onToggle) this.toggles.forEach((btn) => btn.removeEventListener('click', this.onToggle!));
    if (this.onOverlayClick) this.overlay?.removeEventListener('click', this.onOverlayClick);
    if (this.onKeyDown) this.root.removeEventListener('keydown', this.onKeyDown);
    this.close();
  }
}

export function createMobileNavigation(el: HTMLElement): MobileNavigation {
  return new MobileNavigation(el);
}
