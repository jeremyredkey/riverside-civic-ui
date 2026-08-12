import { dispatchRivEvent, type RivComponent } from '../utils/auto-init.js';
import { motionSafeDuration } from '../utils/prefers-reduced-motion.js';

export class Toast implements RivComponent {
  private region: HTMLElement;
  private defaultDuration = 5000;

  constructor(root: HTMLElement) {
    this.region = root;
  }

  init(): void {
    // Region is passive; show() creates toasts programmatically
  }

  show(message: string, options: { duration?: number; politeness?: 'polite' | 'assertive' } = {}): HTMLElement {
    const toast = document.createElement('div');
    toast.className = 'riv-toast';
    toast.setAttribute('role', options.politeness === 'assertive' ? 'alert' : 'status');
    toast.textContent = message;
    this.region.appendChild(toast);
    dispatchRivEvent(this.region, 'open', { toast });

    const duration = motionSafeDuration(options.duration ?? this.defaultDuration);
    if (duration > 0) {
      window.setTimeout(() => this.dismiss(toast), duration);
    }
    return toast;
  }

  dismiss(toast: HTMLElement): void {
    toast.remove();
    dispatchRivEvent(this.region, 'close', { toast });
  }

  destroy(): void {
    this.region.innerHTML = '';
  }
}

export function createToast(el: HTMLElement): Toast {
  return new Toast(el);
}

// Static helper for programmatic use
export function showToast(
  message: string,
  regionSelector = '[data-riv-toast-region]',
): void {
  const region = document.querySelector<HTMLElement>(regionSelector);
  if (!region) return;
  const toast = new Toast(region);
  toast.show(message);
}
