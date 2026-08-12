const QUERY = '(prefers-reduced-motion: reduce)';

let cached: boolean | null = null;
let mql: MediaQueryList | null = null;
const listeners = new Set<(value: boolean) => void>();

function read(): boolean {
  if (typeof window === 'undefined') return false;
  mql ??= window.matchMedia(QUERY);
  return mql.matches;
}

export function prefersReducedMotion(): boolean {
  cached ??= read();
  return cached;
}

export function onReducedMotionChange(callback: (reduced: boolean) => void): () => void {
  if (typeof window === 'undefined') return () => undefined;
  mql ??= window.matchMedia(QUERY);
  const handler = () => {
    cached = mql!.matches;
    callback(cached);
  };
  mql.addEventListener('change', handler);
  listeners.add(callback);
  return () => {
    mql?.removeEventListener('change', handler);
    listeners.delete(callback);
  };
}

export function motionSafeDuration(fallbackMs: number): number {
  return prefersReducedMotion() ? 0 : fallbackMs;
}
