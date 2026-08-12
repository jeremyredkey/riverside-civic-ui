import { dispatchRivEvent, type RivComponent } from '../utils/auto-init.js';
import { onReducedMotionChange, prefersReducedMotion } from '../utils/prefers-reduced-motion.js';

/**
 * Accessible campaign carousel (WAI-ARIA APG pattern).
 * - Pause/Play control first in tab order
 * - Auto-rotate only when motion is allowed and playing
 * - Pauses on focus-within / hover / hidden tab
 * - Keyboard: ArrowLeft/ArrowRight/Home/End on controls
 */
export class Carousel implements RivComponent {
  private slides: HTMLElement[] = [];
  private tabs: HTMLButtonElement[] = [];
  private prevBtn: HTMLButtonElement | null = null;
  private nextBtn: HTMLButtonElement | null = null;
  private playBtn: HTMLButtonElement | null = null;
  private liveRegion: HTMLElement | null = null;
  private index = 0;
  private playing = false;
  private userWantsPlay = true;
  private timer: ReturnType<typeof setInterval> | null = null;
  private intervalMs = 7000;
  private removeMotionListener?: () => void;
  private onKeyDown?: (e: KeyboardEvent) => void;
  private onFocusIn?: () => void;
  private onFocusOut?: (e: FocusEvent) => void;
  private onPointerEnter?: () => void;
  private onPointerLeave?: () => void;
  private onVisibility?: () => void;

  constructor(private root: HTMLElement) {}

  init(): void {
    this.slides = Array.from(this.root.querySelectorAll<HTMLElement>('[data-riv-carousel-slide]'));
    this.tabs = Array.from(this.root.querySelectorAll<HTMLButtonElement>('[data-riv-carousel-tab]'));
    this.prevBtn = this.root.querySelector('[data-riv-carousel-prev]');
    this.nextBtn = this.root.querySelector('[data-riv-carousel-next]');
    this.playBtn = this.root.querySelector('[data-riv-carousel-play]');
    this.liveRegion = this.root.querySelector('[data-riv-carousel-live]');

    const intervalAttr = this.root.getAttribute('data-riv-carousel-interval');
    if (intervalAttr) {
      const parsed = Number.parseInt(intervalAttr, 10);
      if (!Number.isNaN(parsed) && parsed >= 4000) this.intervalMs = parsed;
    }

    const startIndex = this.slides.findIndex((s) => !s.hidden);
    this.index = startIndex >= 0 ? startIndex : 0;
    this.show(this.index, { announce: false });

    this.prevBtn?.addEventListener('click', this.goPrev);
    this.nextBtn?.addEventListener('click', this.goNext);
    this.playBtn?.addEventListener('click', this.togglePlay);
    this.tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => {
        this.userWantsPlay = false;
        this.pause();
        this.show(i, { announce: true });
      });
    });

    this.onKeyDown = (e) => this.handleKeys(e);
    this.root.addEventListener('keydown', this.onKeyDown);

    this.onFocusIn = () => this.pause();
    this.onFocusOut = (e) => {
      if (!this.root.contains(e.relatedTarget as Node)) this.maybeResume();
    };
    this.onPointerEnter = () => this.pause();
    this.onPointerLeave = () => this.maybeResume();
    this.root.addEventListener('focusin', this.onFocusIn);
    this.root.addEventListener('focusout', this.onFocusOut);
    this.root.addEventListener('pointerenter', this.onPointerEnter);
    this.root.addEventListener('pointerleave', this.onPointerLeave);

    this.onVisibility = () => {
      if (document.hidden) this.pause();
      else this.maybeResume();
    };
    document.addEventListener('visibilitychange', this.onVisibility);

    this.removeMotionListener = onReducedMotionChange((reduced) => {
      if (reduced) this.pause();
      else this.maybeResume();
    });

    this.userWantsPlay = this.root.getAttribute('data-riv-carousel-autoplay') !== 'false';
    if (this.userWantsPlay && !prefersReducedMotion()) this.play();
    else this.pause();
  }

  private goPrev = (): void => {
    this.userWantsPlay = false;
    this.pause();
    this.show((this.index - 1 + this.slides.length) % this.slides.length, { announce: true });
  };

  private goNext = (): void => {
    this.userWantsPlay = false;
    this.pause();
    this.show((this.index + 1) % this.slides.length, { announce: true });
  };

  private togglePlay = (): void => {
    if (this.playing) {
      this.userWantsPlay = false;
      this.pause();
    } else {
      this.userWantsPlay = true;
      this.play();
    }
  };

  play(): void {
    if (prefersReducedMotion() || this.slides.length < 2) {
      this.pause();
      return;
    }
    this.playing = true;
    this.root.setAttribute('data-riv-carousel-playing', 'true');
    this.updatePlayButton();
    this.clearTimer();
    this.timer = setInterval(() => {
      this.show((this.index + 1) % this.slides.length, { announce: false });
    }, this.intervalMs);
  }

  pause(): void {
    this.playing = false;
    this.root.setAttribute('data-riv-carousel-playing', 'false');
    this.clearTimer();
    this.updatePlayButton();
  }

  private maybeResume(): void {
    if (!this.userWantsPlay) return;
    if (prefersReducedMotion()) return;
    if (this.root.matches(':hover')) return;
    if (this.root.contains(document.activeElement)) return;
    if (document.hidden) return;
    this.play();
  }

  private updatePlayButton(): void {
    if (!this.playBtn) return;
    this.playBtn.setAttribute('aria-pressed', String(this.playing));
    this.playBtn.setAttribute('aria-label', this.playing ? 'Pause slide rotation' : 'Play slide rotation');
    this.playBtn.textContent = this.playing ? 'Pause' : 'Play';
  }

  show(index: number, opts: { announce: boolean }): void {
    this.index = index;
    this.slides.forEach((slide, i) => {
      const active = i === index;
      slide.hidden = !active;
      slide.setAttribute('aria-hidden', String(!active));
      slide.classList.toggle('is-active', active);
    });
    this.tabs.forEach((tab, i) => {
      const selected = i === index;
      if (selected) tab.setAttribute('aria-current', 'true');
      else tab.removeAttribute('aria-current');
      tab.tabIndex = selected ? 0 : -1;
    });

    if (opts.announce && this.liveRegion) {
      const label =
        this.slides[index]?.getAttribute('data-riv-carousel-label') ||
        `Slide ${index + 1} of ${this.slides.length}`;
      this.liveRegion.textContent = label;
    }

    dispatchRivEvent(this.root, 'change', { index });
  }

  private handleKeys(e: KeyboardEvent): void {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    const inControls =
      target.closest('[data-riv-carousel-controls]') ||
      target.matches(
        '[data-riv-carousel-tab], [data-riv-carousel-prev], [data-riv-carousel-next], [data-riv-carousel-play]',
      );
    if (!inControls) return;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      this.userWantsPlay = false;
      this.pause();
      this.show((this.index + 1) % this.slides.length, { announce: true });
      this.tabs[this.index]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      this.userWantsPlay = false;
      this.pause();
      this.show((this.index - 1 + this.slides.length) % this.slides.length, { announce: true });
      this.tabs[this.index]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      this.userWantsPlay = false;
      this.pause();
      this.show(0, { announce: true });
      this.tabs[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      this.userWantsPlay = false;
      this.pause();
      this.show(this.slides.length - 1, { announce: true });
      this.tabs[this.slides.length - 1]?.focus();
    }
  }

  private clearTimer(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  destroy(): void {
    this.pause();
    this.prevBtn?.removeEventListener('click', this.goPrev);
    this.nextBtn?.removeEventListener('click', this.goNext);
    this.playBtn?.removeEventListener('click', this.togglePlay);
    if (this.onKeyDown) this.root.removeEventListener('keydown', this.onKeyDown);
    if (this.onFocusIn) this.root.removeEventListener('focusin', this.onFocusIn);
    if (this.onFocusOut) this.root.removeEventListener('focusout', this.onFocusOut);
    if (this.onPointerEnter) this.root.removeEventListener('pointerenter', this.onPointerEnter);
    if (this.onPointerLeave) this.root.removeEventListener('pointerleave', this.onPointerLeave);
    if (this.onVisibility) document.removeEventListener('visibilitychange', this.onVisibility);
    this.removeMotionListener?.();
  }
}

export function createCarousel(el: HTMLElement): Carousel {
  return new Carousel(el);
}
