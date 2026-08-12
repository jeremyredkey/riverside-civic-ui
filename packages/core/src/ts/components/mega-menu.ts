import { dispatchRivEvent, type RivComponent } from '../utils/auto-init.js';

export class MegaMenu implements RivComponent {
  private triggers: HTMLButtonElement[] = [];
  private panels = new Map<HTMLButtonElement, HTMLElement>();
  private handlers = new Map<HTMLButtonElement, (e: Event) => void>();
  private onKeyDown?: (e: KeyboardEvent) => void;
  private onDocClick?: (e: Event) => void;

  constructor(private root: HTMLElement) {}

  init(): void {
    this.triggers = Array.from(this.root.querySelectorAll<HTMLButtonElement>('[data-riv-mega-trigger]'));
    for (const trigger of this.triggers) {
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) continue;
      panel.hidden = true;
      this.panels.set(trigger, panel);
      const handler = () => this.openPanel(trigger);
      trigger.addEventListener('click', handler);
      this.handlers.set(trigger, handler);
    }

    this.onKeyDown = (e) => {
      if (e.key === 'Escape') this.closeAll();
    };
    this.onDocClick = () => this.closeAll();
    this.root.addEventListener('keydown', this.onKeyDown);
    document.addEventListener('click', this.onDocClick);
  }

  openPanel(trigger: HTMLButtonElement): void {
    this.closeAll();
    const panel = this.panels.get(trigger);
    if (!panel) return;
    panel.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    dispatchRivEvent(this.root, 'open', { trigger, panel });
  }

  closeAll(): void {
    for (const [trigger, panel] of this.panels) {
      panel.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
    }
    dispatchRivEvent(this.root, 'close');
  }

  destroy(): void {
    for (const [trigger, handler] of this.handlers) {
      trigger.removeEventListener('click', handler);
    }
    if (this.onKeyDown) this.root.removeEventListener('keydown', this.onKeyDown);
    if (this.onDocClick) document.removeEventListener('click', this.onDocClick);
    this.handlers.clear();
    this.panels.clear();
  }
}

export function createMegaMenu(el: HTMLElement): MegaMenu {
  return new MegaMenu(el);
}
