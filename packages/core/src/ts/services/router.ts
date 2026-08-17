import type {
  CivicDepartment,
  CivicService,
  CivicServiceFilter,
  CivicServicesCatalog,
} from './types.js';

function asCatalog(input: CivicService[] | CivicServicesCatalog): CivicServicesCatalog {
  if (Array.isArray(input)) {
    return { services: input };
  }
  return {
    schemaVersion: input.schemaVersion,
    package: input.package,
    actions: input.actions ?? [],
    departments: input.departments ?? [],
    providers: input.providers ?? [],
    services: input.services ?? [],
  };
}

export function normalizeQuery(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function departmentName(service: CivicService, departments: CivicDepartment[]): string {
  return departments.find((item) => item.id === service.department)?.name ?? service.department;
}

function haystack(service: CivicService, departments: CivicDepartment[]): string {
  return normalizeQuery(
    [
      service.title,
      service.summary,
      departmentName(service, departments),
      service.department,
      service.action,
      service.provider,
      ...(service.keywords ?? []),
    ].join(' '),
  );
}

export function serviceMatchesQuery(
  service: CivicService,
  query: string,
  departments: CivicDepartment[] = [],
): boolean {
  const normalized = normalizeQuery(query);
  if (!normalized) return true;
  const tokens = normalized.split(' ');
  const hay = haystack(service, departments);
  return tokens.every((token) => hay.includes(token));
}

function compareServices(a: CivicService, b: CivicService): number {
  const priorityA = typeof a.priority === 'number' ? a.priority : 0;
  const priorityB = typeof b.priority === 'number' ? b.priority : 0;
  if (priorityA !== priorityB) return priorityB - priorityA;
  const title = a.title.localeCompare(b.title, 'en');
  if (title !== 0) return title;
  return a.id.localeCompare(b.id, 'en');
}

function rank(service: CivicService, query: string, departments: CivicDepartment[]): number {
  const q = normalizeQuery(query);
  if (!q) return 0;
  const title = normalizeQuery(service.title);
  if (title === q) return 100;
  if (title.startsWith(q)) return 80;
  if (title.includes(q)) return 60;
  const keywords = (service.keywords ?? []).map(normalizeQuery);
  if (keywords.includes(q)) return 50;
  if (keywords.some((word) => word.includes(q))) return 40;
  if (normalizeQuery(departmentName(service, departments)).includes(q)) return 30;
  if (normalizeQuery(service.summary).includes(q)) return 20;
  return 10;
}

function matchesFilter(service: CivicService, filter: CivicServiceFilter = {}): boolean {
  if (filter.department && service.department !== filter.department) return false;
  if (filter.action && service.action !== filter.action) return false;
  if (filter.provider && service.provider !== filter.provider) return false;
  return true;
}

/**
 * In-memory civic service router. No network, no fuzzy-search libraries.
 * Matching is normalized substring + token AND across title, summary, keywords, and department name.
 */
export class CivicServices {
  readonly catalog: CivicServicesCatalog;
  private readonly byId: Map<string, CivicService>;

  constructor(input: CivicService[] | CivicServicesCatalog) {
    this.catalog = asCatalog(input);
    this.byId = new Map(this.catalog.services.map((service) => [service.id, service]));
  }

  get(id: string): CivicService | undefined {
    return this.byId.get(id);
  }

  list(): CivicService[] {
    return [...this.catalog.services].sort(compareServices);
  }

  filter(query: CivicServiceFilter = {}): CivicService[] {
    return this.catalog.services.filter((service) => matchesFilter(service, query)).sort(compareServices);
  }

  find(query: string, scope: CivicServiceFilter = {}): CivicService[] {
    const departments = this.catalog.departments ?? [];
    const matches = this.catalog.services.filter(
      (service) => matchesFilter(service, scope) && serviceMatchesQuery(service, query, departments),
    );
    const normalized = normalizeQuery(query);
    matches.sort((a, b) => {
      if (normalized) {
        const rankDelta = rank(b, normalized, departments) - rank(a, normalized, departments);
        if (rankDelta !== 0) return rankDelta;
      }
      return compareServices(a, b);
    });
    return matches;
  }
}

export function createCivicServices(input: CivicService[] | CivicServicesCatalog): CivicServices {
  return new CivicServices(input);
}
