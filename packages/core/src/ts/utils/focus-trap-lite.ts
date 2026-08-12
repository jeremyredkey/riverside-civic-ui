/**
 * Lightweight focus trap for dialogs and mobile nav drawers.
 */
export interface FocusTrapOptions {
  root: HTMLElement;
  initialFocus?: HTMLElement | null;
  returnFocus?: HTMLElement | null;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function getFocusableElements(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => !el.hasAttribute('disabled') && !el.closest('[hidden]') && el.tabIndex !== -1,
  );
}

export function createFocusTrap(options: FocusTrapOptions): { activate: () => void; deactivate: () => void } {
  const { root, initialFocus, returnFocus } = options;
  let previouslyFocused: HTMLElement | null = null;

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Tab') return;
    const focusable = getFocusableElements(root);
    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return {
    activate() {
      previouslyFocused = (document.activeElement as HTMLElement) ?? null;
      root.addEventListener('keydown', handleKeyDown);
      (initialFocus ?? getFocusableElements(root)[0])?.focus();
    },
    deactivate() {
      root.removeEventListener('keydown', handleKeyDown);
      (returnFocus ?? previouslyFocused)?.focus();
    },
  };
}

export type FocusTrap = ReturnType<typeof createFocusTrap>;
