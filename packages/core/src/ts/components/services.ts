import { dispatchRivEvent, type RivComponent } from '../utils/auto-init.js';
import { CivicServices } from '../services/router.js';
import type { CivicService, CivicServiceFilter, CivicServicesCatalog } from '../services/types.js';

export { CivicServices, createCivicServices, normalizeQuery, serviceMatchesQuery } from '../services/router.js';
export type {
  CivicAction,
  CivicDepartment,
  CivicProvider,
  CivicService,
  CivicServiceFilter,
  CivicServicesCatalog,
} from '../services/types.js';

function text(el: Element | null): string {
  return (el?.textContent || '').replace(/\s+/g, ' ').trim();
}

function serviceFromItem(item: HTMLElement): CivicService | null {
  const link = item.querySelector<HTMLAnchorElement>('[data-riv-service-link], .riv-services-link, a[href]');
  const id = item.getAttribute('data-riv-service-id') || link?.getAttribute('data-riv-service-id') || '';
  if (!id) return null;
  const keywordsAttr = item.getAttribute('data-riv-keywords') || '';
  return {
    id,
    title: text(link) || text(item.querySelector('.riv-services-title')),
    summary: text(item.querySelector('.riv-services-summary')),
    action: item.getAttribute('data-riv-action') || '',
    department: item.getAttribute('data-riv-department') || '',
    provider: item.getAttribute('data-riv-provider') || '',
    keywords: keywordsAttr.split(/[\s,]+/).filter(Boolean),
    destination: {
      url: link?.getAttribute('href') || '',
      label: text(link),
    },
    published: true,
  };
}

function renderItem(service: CivicService, departmentName: string): HTMLLIElement {
  const li = document.createElement('li');
  li.className = 'riv-services-item';
  li.setAttribute('data-riv-service-id', service.id);
  li.setAttribute('data-riv-department', service.department);
  li.setAttribute('data-riv-action', service.action);
  li.setAttribute('data-riv-provider', service.provider);
  if (service.keywords?.length) {
    li.setAttribute('data-riv-keywords', service.keywords.join(' '));
  }

  const link = document.createElement('a');
  link.className = 'riv-services-link';
  link.setAttribute('data-riv-service-link', '');
  link.href = service.destination.url;
  link.textContent = service.title;
  li.append(link);

  if (service.summary) {
    const summary = document.createElement('p');
    summary.className = 'riv-services-summary';
    summary.textContent = service.summary;
    li.append(summary);
  }

  const metaBits = [departmentName, service.action].filter(Boolean);
  if (metaBits.length) {
    const meta = document.createElement('p');
    meta.className = 'riv-services-meta';
    meta.textContent = metaBits.join(' · ');
    li.append(meta);
  }

  return li;
}

/**
 * Progressive service finder. Server-rendered links work without JS.
 * JS filters the existing list (search + optional department/action/provider scope).
 * Not a combobox — native search input plus a static list.
 */
export class ServicesFinder implements RivComponent {
  private router: CivicServices | null = null;
  private items: HTMLElement[] = [];
  private onInput?: (event: Event) => void;
  private onSubmit?: (event: Event) => void;
  private onKeydown?: (event: KeyboardEvent) => void;
  private abort?: AbortController;

  constructor(private root: HTMLElement) {}

  init(): void {
    this.items = Array.from(this.root.querySelectorAll<HTMLElement>('[data-riv-service-id]'));
    const parsed = this.items.map(serviceFromItem).filter((item): item is CivicService => Boolean(item));
    this.router = new CivicServices(parsed);

    const src = this.root.getAttribute('data-riv-src');
    if (src && parsed.length === 0) {
      this.abort = new AbortController();
      fetch(src, { signal: this.abort.signal })
        .then((response) => {
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          return response.json() as Promise<CivicServicesCatalog>;
        })
        .then((catalog) => {
          this.hydrateFromCatalog(catalog);
          this.apply();
        })
        .catch(() => {
          this.announce('Service list could not be loaded. Use the links on this page.');
        });
    }

    const input = this.queryInput();
    this.onInput = () => this.apply();
    this.onSubmit = (event) => {
      event.preventDefault();
      this.apply();
    };
    this.onKeydown = (event) => {
      if (event.key !== 'Escape' || event.target !== input) return;
      if (input && input.value) {
        input.value = '';
        this.apply();
      }
    };

    input?.addEventListener('input', this.onInput);
    this.form()?.addEventListener('submit', this.onSubmit);
    this.root.addEventListener('keydown', this.onKeydown);
    this.apply();
  }

  destroy(): void {
    const input = this.queryInput();
    if (input && this.onInput) input.removeEventListener('input', this.onInput);
    if (this.onSubmit) this.form()?.removeEventListener('submit', this.onSubmit);
    if (this.onKeydown) this.root.removeEventListener('keydown', this.onKeydown);
    this.abort?.abort();
    this.router = null;
    this.items = [];
  }

  private form(): HTMLFormElement | null {
    return this.root.querySelector<HTMLFormElement>('[data-riv-service-search], .riv-service-search, form');
  }

  private queryInput(): HTMLInputElement | null {
    return this.root.querySelector<HTMLInputElement>('[data-riv-service-query], .riv-service-search .riv-search, input[type="search"]');
  }

  private status(): HTMLElement | null {
    return this.root.querySelector<HTMLElement>('[data-riv-service-status], .riv-services-status');
  }

  private empty(): HTMLElement | null {
    return this.root.querySelector<HTMLElement>('[data-riv-service-empty], .riv-services-empty');
  }

  private list(): HTMLElement | null {
    return this.root.querySelector<HTMLElement>('[data-riv-service-list], .riv-services-list');
  }

  private scope(): CivicServiceFilter {
    const department = this.root.getAttribute('data-riv-department') || undefined;
    const action = this.root.getAttribute('data-riv-action') || undefined;
    const provider = this.root.getAttribute('data-riv-provider') || undefined;
    return { department, action, provider };
  }

  private hydrateFromCatalog(catalog: CivicServicesCatalog): void {
    const list = this.list();
    if (!list) return;
    const scoped = new CivicServices(catalog).filter(this.scope());
    list.replaceChildren();
    const departments = catalog.departments ?? [];
    for (const service of scoped) {
      const name = departments.find((item) => item.id === service.department)?.name || service.department;
      list.append(renderItem(service, name));
    }
    this.items = Array.from(list.querySelectorAll<HTMLElement>('[data-riv-service-id]'));
    this.router = new CivicServices(scoped);
  }

  private apply(): void {
    if (!this.router) return;
    const query = this.queryInput()?.value ?? '';
    const results = this.router.find(query, this.scope());
    const visible = new Set(results.map((service) => service.id));
    let shown = 0;
    for (const item of this.items) {
      const id = item.getAttribute('data-riv-service-id') || '';
      const match = visible.has(id);
      item.hidden = !match;
      if (match) shown += 1;
    }

    const total = this.router.filter(this.scope()).length;
    const empty = this.empty();
    const list = this.list();
    const isEmpty = shown === 0;
    if (empty) empty.hidden = !isEmpty;
    if (list) list.hidden = isEmpty;

    const message = isEmpty
      ? 'No matching services. Try a different search.'
      : shown === total
        ? `${shown} ${shown === 1 ? 'service' : 'services'}`
        : `${shown} of ${total} services`;
    this.announce(message);
    dispatchRivEvent(this.root, 'change', { query, shown, total });
  }

  private announce(message: string): void {
    const status = this.status();
    if (status) status.textContent = message;
  }
}

export function createServicesFinder(el: HTMLElement): ServicesFinder {
  return new ServicesFinder(el);
}
