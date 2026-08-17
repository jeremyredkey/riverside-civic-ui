import { dispatchRivEvent, type RivComponent } from '../utils/auto-init.js';
import { prefersReducedMotion } from '../utils/prefers-reduced-motion.js';

export function civicMotionOff(el?: Element | null): boolean {
  if (prefersReducedMotion()) return true;
  if (typeof document === 'undefined') return false;
  const node = el ?? document.documentElement;
  return Boolean(
    node.closest?.('.riv-reduce-motion') ||
      document.documentElement.classList.contains('riv-reduce-motion') ||
      document.body.classList.contains('riv-reduce-motion'),
  );
}

export function finePointer(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(pointer: fine) and (hover: hover)').matches;
}

export class Spotlight implements RivComponent {
  private onMove?: (event: PointerEvent) => void;

  constructor(private root: HTMLElement) {}

  init(): void {
    if (civicMotionOff(this.root) || !finePointer()) return;
    this.onMove = (event) => {
      const rect = this.root.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
      const y = ((event.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
      this.root.style.setProperty('--riv-spotlight-x', `${Math.round(x)}%`);
      this.root.style.setProperty('--riv-spotlight-y', `${Math.round(y)}%`);
    };
    this.root.addEventListener('pointermove', this.onMove);
  }

  destroy(): void {
    if (this.onMove) this.root.removeEventListener('pointermove', this.onMove);
    this.onMove = undefined;
  }
}

export function createSpotlight(el: HTMLElement): Spotlight {
  return new Spotlight(el);
}

export class Partners implements RivComponent {
  private button: HTMLButtonElement | null = null;
  private onToggle?: () => void;
  private duplicates: HTMLElement[] = [];

  constructor(private root: HTMLElement) {}

  init(): void {
    if (!this.root.classList.contains('riv-partners--marquee')) return;
    if (civicMotionOff(this.root)) return;

    const list = this.root.querySelector<HTMLElement>('.riv-partners__list');
    const track = this.root.querySelector<HTMLElement>('.riv-partners__track') ?? list?.parentElement;
    if (list && track) {
      const clone = list.cloneNode(true) as HTMLElement;
      clone.setAttribute('aria-hidden', 'true');
      clone.querySelectorAll('a').forEach((link) => {
        link.setAttribute('tabindex', '-1');
      });
      track.append(clone);
      this.duplicates.push(clone);
    }

    this.root.classList.add('is-enhanced');
    this.button = this.root.querySelector('[data-riv-partners-pause]');
    if (this.button) {
      this.button.hidden = false;
      this.button.setAttribute('aria-pressed', 'false');
      this.onToggle = () => {
        const paused = this.root.classList.toggle('is-paused');
        this.button?.setAttribute('aria-pressed', paused ? 'true' : 'false');
        this.button?.setAttribute('aria-label', paused ? 'Play program list' : 'Pause program list');
        dispatchRivEvent(this.root, 'change', { paused });
      };
      this.button.addEventListener('click', this.onToggle);
    }
  }

  destroy(): void {
    if (this.button && this.onToggle) this.button.removeEventListener('click', this.onToggle);
    this.duplicates.forEach((node) => node.remove());
    this.duplicates = [];
    this.root.classList.remove('is-enhanced', 'is-paused');
    this.onToggle = undefined;
  }
}

export function createPartners(el: HTMLElement): Partners {
  return new Partners(el);
}

const RIBBON_KEY = 'riv-ribbon:';

export class Ribbon implements RivComponent {
  private button: HTMLButtonElement | null = null;
  private onDismiss?: () => void;

  constructor(private root: HTMLElement) {}

  init(): void {
    const id = this.root.getAttribute('data-riv-ribbon-id') || '';
    if (id && readRibbonDismissed(id)) {
      this.root.hidden = true;
      return;
    }
    this.button = this.root.querySelector('[data-riv-ribbon-dismiss]');
    if (!this.button) return;
    this.onDismiss = () => {
      this.root.hidden = true;
      if (id) writeRibbonDismissed(id);
      dispatchRivEvent(this.root, 'close', { id });
    };
    this.button.addEventListener('click', this.onDismiss);
  }

  destroy(): void {
    if (this.button && this.onDismiss) this.button.removeEventListener('click', this.onDismiss);
    this.onDismiss = undefined;
  }
}

export function readRibbonDismissed(id: string): boolean {
  try {
    return sessionStorage.getItem(RIBBON_KEY + id) === '1';
  } catch {
    return false;
  }
}

export function writeRibbonDismissed(id: string): void {
  try {
    sessionStorage.setItem(RIBBON_KEY + id, '1');
  } catch {
    /* private mode */
  }
}

export function createRibbon(el: HTMLElement): Ribbon {
  return new Ribbon(el);
}

export class Compare implements RivComponent {
  private input: HTMLInputElement | null = null;
  private onInput?: () => void;

  constructor(private root: HTMLElement) {}

  init(): void {
    this.input = this.root.querySelector('[data-riv-compare-range]');
    if (!this.input) return;
    const apply = () => {
      const value = this.input?.value || '50';
      this.root.style.setProperty('--riv-compare-pos', `${value}%`);
      this.input?.setAttribute('aria-valuenow', value);
    };
    this.onInput = apply;
    apply();
    this.input.addEventListener('input', this.onInput);
  }

  destroy(): void {
    if (this.input && this.onInput) this.input.removeEventListener('input', this.onInput);
    this.onInput = undefined;
  }
}

export function createCompare(el: HTMLElement): Compare {
  return new Compare(el);
}

export class Trace implements RivComponent {
  private onScroll?: () => void;
  private frame = 0;

  constructor(private root: HTMLElement) {}

  init(): void {
    if (civicMotionOff(this.root)) {
      this.root.style.setProperty('--riv-trace-progress', '100%');
      return;
    }
    this.onScroll = () => {
      cancelAnimationFrame(this.frame);
      this.frame = requestAnimationFrame(() => this.update());
    };
    this.update();
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('resize', this.onScroll);
  }

  private update(): void {
    const rect = this.root.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const start = vh * 0.85;
    const traveled = start - rect.top;
    const span = Math.max(rect.height, 1);
    const progress = Math.min(1, Math.max(0, traveled / span));
    this.root.style.setProperty('--riv-trace-progress', `${Math.round(progress * 100)}%`);
  }

  destroy(): void {
    if (this.onScroll) {
      window.removeEventListener('scroll', this.onScroll);
      window.removeEventListener('resize', this.onScroll);
    }
    cancelAnimationFrame(this.frame);
    this.onScroll = undefined;
  }
}

export function createTrace(el: HTMLElement): Trace {
  return new Trace(el);
}
