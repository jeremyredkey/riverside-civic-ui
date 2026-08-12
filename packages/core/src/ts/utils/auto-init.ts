export const INIT_ATTR = 'data-riv-initialized';

export function isInitialized(el: Element): boolean {
  return el.hasAttribute(INIT_ATTR);
}

export function markInitialized(el: Element): void {
  el.setAttribute(INIT_ATTR, '');
}

export function clearInitialized(el: Element): void {
  el.removeAttribute(INIT_ATTR);
}

export function dispatchRivEvent<T extends string>(
  target: EventTarget,
  type: T,
  detail?: Record<string, unknown>,
): CustomEvent {
  const event = new CustomEvent(`riv:${type}`, { bubbles: true, detail });
  target.dispatchEvent(event);
  return event;
}

export interface RivComponent {
  init(): void;
  destroy(): void;
}

export type ComponentFactory = (el: HTMLElement) => RivComponent;

const registry = new Map<string, ComponentFactory>();

export function registerComponent(name: string, factory: ComponentFactory): void {
  registry.set(name, factory);
}

export function initAll(root: ParentNode = document): void {
  for (const [attr, factory] of registry) {
    root.querySelectorAll<HTMLElement>(`[${attr}]:not([${INIT_ATTR}])`).forEach((el) => {
      const instance = factory(el);
      instance.init();
      markInitialized(el);
      (el as HTMLElement & { _rivInstance?: RivComponent })._rivInstance = instance;
    });
  }
}

export function destroyAll(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>(`[${INIT_ATTR}]`).forEach((el) => {
    const instance = (el as HTMLElement & { _rivInstance?: RivComponent })._rivInstance;
    instance?.destroy();
    clearInitialized(el);
    delete (el as HTMLElement & { _rivInstance?: RivComponent })._rivInstance;
  });
}
