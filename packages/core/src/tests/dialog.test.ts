import { describe, expect, it, beforeEach, afterEach, vi } from 'vitest';
import { Dialog } from '../ts/components/dialog.js';

describe('Dialog', () => {
  let dialogEl: HTMLDialogElement;
  let dialog: Dialog;

  beforeEach(() => {
    HTMLDialogElement.prototype.showModal = vi.fn(function (this: HTMLDialogElement) {
      this.open = true;
    });
    HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
      this.open = false;
      this.dispatchEvent(new Event('close'));
    });

    document.body.innerHTML = `
      <button type="button" data-riv-dialog-trigger="confirm">Open</button>
      <dialog id="confirm" data-riv-dialog>
        <h2>Confirm payment</h2>
        <button type="button" data-riv-dialog-close>Cancel</button>
      </dialog>
    `;
    dialogEl = document.getElementById('confirm') as HTMLDialogElement;
    dialog = new Dialog(dialogEl);
    dialog.init();
  });

  afterEach(() => {
    dialog.destroy();
    document.body.innerHTML = '';
  });

  it('opens and restores focus on close', () => {
    const trigger = document.querySelector<HTMLButtonElement>('[data-riv-dialog-trigger]')!;
    trigger.focus();
    dialog.open();
    expect(dialogEl.open).toBe(true);
    dialog.close();
    expect(dialogEl.open).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });
});
