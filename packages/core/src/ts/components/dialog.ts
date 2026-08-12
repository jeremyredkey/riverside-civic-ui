import { createFocusTrap } from '../utils/focus-trap-lite.js';
import { dispatchRivEvent, type RivComponent } from '../utils/auto-init.js';

export class Dialog implements RivComponent {
  private trap!: ReturnType<typeof createFocusTrap>;
  private trigger: HTMLElement | null = null;
  private previouslyFocused: HTMLElement | null = null;
  private onClose?: (e: Event) => void;
  private onCancel?: (e: Event) => void;
  private onTriggerClick?: () => void;
  private closeButtons: HTMLElement[] = [];
  private onCloseClick?: () => void;

  constructor(private root: HTMLDialogElement) {}

  init(): void {
    this.trap = createFocusTrap({ root: this.root });
    this.trigger = document.querySelector<HTMLElement>(`[data-riv-dialog-trigger="${this.root.id}"]`);

    this.onClose = () => {
      this.trap.deactivate();
      dispatchRivEvent(this.root, 'close');
      this.previouslyFocused?.focus();
      this.previouslyFocused = null;
    };

    this.onCancel = (e) => {
      e.preventDefault();
      this.root.close();
    };

    this.onCloseClick = () => this.root.close();
    this.onTriggerClick = () => this.open();

    this.root.addEventListener('close', this.onClose);
    this.root.addEventListener('cancel', this.onCancel);
    this.trigger?.addEventListener('click', this.onTriggerClick);

    this.closeButtons = Array.from(this.root.querySelectorAll<HTMLElement>('[data-riv-dialog-close]'));
    this.closeButtons.forEach((btn) => btn.addEventListener('click', this.onCloseClick!));
  }

  open(): void {
    if (!this.root.open) {
      this.previouslyFocused = (document.activeElement as HTMLElement) || this.trigger;
      this.root.showModal();
      this.trap.activate();
      dispatchRivEvent(this.root, 'open');
    }
  }

  close(): void {
    if (this.root.open) {
      this.root.close();
    }
  }

  destroy(): void {
    if (this.onClose) this.root.removeEventListener('close', this.onClose);
    if (this.onCancel) this.root.removeEventListener('cancel', this.onCancel);
    if (this.onTriggerClick) this.trigger?.removeEventListener('click', this.onTriggerClick);
    if (this.onCloseClick) {
      this.closeButtons.forEach((btn) => btn.removeEventListener('click', this.onCloseClick!));
    }
    this.trap.deactivate();
  }
}

export function createDialog(el: HTMLElement): Dialog {
  return new Dialog(el as HTMLDialogElement);
}
