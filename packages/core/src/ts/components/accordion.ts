import { dispatchRivEvent, type RivComponent } from '../utils/auto-init.js';

/**
 * Progressive-enhancement accordion.
 * Expects buttons with data-riv-accordion-trigger and aria-controls pointing to panels.
 * Supports APG-style ArrowUp/ArrowDown/Home/End between triggers.
 */
export class Accordion implements RivComponent {
  private triggers: HTMLButtonElement[] = [];
  private clickHandlers = new Map<HTMLButtonElement, (e: Event) => void>();
  private keyHandler?: (e: KeyboardEvent) => void;

  constructor(private root: HTMLElement) {}

  init(): void {
    this.triggers = Array.from(
      this.root.querySelectorAll<HTMLButtonElement>('[data-riv-accordion-trigger]'),
    );

    for (const trigger of this.triggers) {
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) continue;

      if (!trigger.hasAttribute('aria-expanded')) {
        trigger.setAttribute('aria-expanded', panel.hidden ? 'false' : 'true');
      }

      const handler = () => {
        const expanded = trigger.getAttribute('aria-expanded') === 'true';
        const next = !expanded;
        trigger.setAttribute('aria-expanded', String(next));
        panel.hidden = !next;
        dispatchRivEvent(this.root, next ? 'open' : 'close', { trigger, panel });
        dispatchRivEvent(this.root, 'change', { trigger, panel, expanded: next });
      };

      trigger.addEventListener('click', handler);
      this.clickHandlers.set(trigger, handler);
    }

    this.keyHandler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.hasAttribute('data-riv-accordion-trigger')) return;
      const index = this.triggers.indexOf(target as HTMLButtonElement);
      if (index < 0) return;

      let nextIndex = index;
      switch (e.key) {
        case 'ArrowDown':
          nextIndex = (index + 1) % this.triggers.length;
          break;
        case 'ArrowUp':
          nextIndex = (index - 1 + this.triggers.length) % this.triggers.length;
          break;
        case 'Home':
          nextIndex = 0;
          break;
        case 'End':
          nextIndex = this.triggers.length - 1;
          break;
        default:
          return;
      }
      e.preventDefault();
      this.triggers[nextIndex]?.focus();
    };

    this.root.addEventListener('keydown', this.keyHandler);
  }

  destroy(): void {
    for (const [trigger, handler] of this.clickHandlers) {
      trigger.removeEventListener('click', handler);
    }
    this.clickHandlers.clear();
    if (this.keyHandler) this.root.removeEventListener('keydown', this.keyHandler);
  }
}

export function createAccordion(el: HTMLElement): Accordion {
  return new Accordion(el);
}
