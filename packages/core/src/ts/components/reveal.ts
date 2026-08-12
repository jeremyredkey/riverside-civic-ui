import { type RivComponent } from '../utils/auto-init.js';
import { prefersReducedMotion } from '../utils/prefers-reduced-motion.js';

export class Reveal implements RivComponent {
  private observer: IntersectionObserver | null = null;

  constructor(private root: HTMLElement) {}

  init(): void {
    this.root.classList.add('riv-reveal');
    if (prefersReducedMotion()) {
      this.root.classList.add('is-visible');
      return;
    }
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    this.observer.observe(this.root);
  }

  destroy(): void {
    this.observer?.disconnect();
    this.observer = null;
  }
}

export function createReveal(el: HTMLElement): Reveal {
  return new Reveal(el);
}
