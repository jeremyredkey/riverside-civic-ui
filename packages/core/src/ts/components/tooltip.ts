import { dispatchRivEvent, type RivComponent } from '../utils/auto-init.js';

export class Tooltip implements RivComponent {
  private trigger: HTMLElement | null = null;
  private tip: HTMLElement | null = null;
  private onShow?: (e: Event) => void;
  private onHide?: (e: Event) => void;
  private onKeyDown?: (e: KeyboardEvent) => void;

  constructor(private root: HTMLElement) {}

  init(): void {
    this.trigger = this.root.querySelector('[data-riv-tooltip-trigger]') ?? this.root;
    const tipId = this.trigger.getAttribute('aria-describedby');
    this.tip = tipId ? document.getElementById(tipId) : this.root.querySelector('[data-riv-tooltip-content]');
    if (!this.tip) return;

    this.tip.hidden = true;
    this.tip.classList.add('riv-tooltip');

    this.onShow = () => this.show();
    this.onHide = () => this.hide();
    this.onKeyDown = (e) => {
      if (e.key === 'Escape') this.hide();
    };

    this.trigger.addEventListener('mouseenter', this.onShow);
    this.trigger.addEventListener('focus', this.onShow);
    this.trigger.addEventListener('mouseleave', this.onHide);
    this.trigger.addEventListener('blur', this.onHide);
    this.root.addEventListener('keydown', this.onKeyDown);
  }

  show(): void {
    this.tip!.hidden = false;
    dispatchRivEvent(this.root, 'open');
  }

  hide(): void {
    this.tip!.hidden = true;
    dispatchRivEvent(this.root, 'close');
  }

  destroy(): void {
    if (this.onShow) {
      this.trigger?.removeEventListener('mouseenter', this.onShow);
      this.trigger?.removeEventListener('focus', this.onShow);
    }
    if (this.onHide) {
      this.trigger?.removeEventListener('mouseleave', this.onHide);
      this.trigger?.removeEventListener('blur', this.onHide);
    }
    if (this.onKeyDown) this.root.removeEventListener('keydown', this.onKeyDown);
  }
}

export function createTooltip(el: HTMLElement): Tooltip {
  return new Tooltip(el);
}
