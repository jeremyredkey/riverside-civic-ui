import { dispatchRivEvent, type RivComponent } from '../utils/auto-init.js';

export class TagDismiss implements RivComponent {
  private buttons: HTMLButtonElement[] = [];
  private handlers = new Map<HTMLButtonElement, (e: Event) => void>();

  constructor(private root: HTMLElement) {}

  init(): void {
    this.buttons = Array.from(this.root.querySelectorAll<HTMLButtonElement>('[data-riv-tag-dismiss]'));
    for (const btn of this.buttons) {
      const handler = () => {
        const tag = btn.closest('.riv-tag') ?? this.root;
        tag.remove();
        dispatchRivEvent(this.root, 'change', { dismissed: tag });
      };
      btn.addEventListener('click', handler);
      this.handlers.set(btn, handler);
    }
  }

  destroy(): void {
    for (const [btn, handler] of this.handlers) {
      btn.removeEventListener('click', handler);
    }
    this.handlers.clear();
  }
}

export function createTagDismiss(el: HTMLElement): TagDismiss {
  return new TagDismiss(el);
}
