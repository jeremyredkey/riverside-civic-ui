#!/usr/bin/env node
/**
 * Merge department civic-service manifests into a deterministic production catalog.
 *
 * Output: packages/core/dist/data/civic-services.json
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const CORE_ROOT = join(__dirname, '..');
const SERVICES_ROOT = join(CORE_ROOT, 'src/services');
const SCHEMA_PATH = join(SERVICES_ROOT, 'schema/civic-service.schema.json');

const ID_PATTERN = /^[a-z][a-z0-9-]*$/;
const REQUIRED_FIELDS = ['id', 'title', 'summary', 'action', 'department', 'provider', 'destination', 'published'];
const AUDIENCES = new Set(['resident', 'business', 'visitor', 'employee']);
const DELIVERY = new Set(['online', 'in-person', 'phone']);

export class CivicServiceBuildError extends Error {
  constructor(message, issues = []) {
    super(message);
    this.name = 'CivicServiceBuildError';
    this.issues = issues;
  }
}

function readJson(filePath) {
  try {
    return JSON.parse(readFileSync(filePath, 'utf8'));
  } catch (err) {
    throw new CivicServiceBuildError(`Cannot read JSON: ${filePath}\n${err.message}`);
  }
}

function sortKeys(value) {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (value && typeof value === 'object') {
    const out = {};
    for (const key of Object.keys(value).sort()) {
      out[key] = sortKeys(value[key]);
    }
    return out;
  }
  return value;
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

export function loadRegistries(root = SERVICES_ROOT) {
  const actionsDoc = readJson(join(root, 'actions.json'));
  const departmentsDoc = readJson(join(root, 'departments.json'));
  const providersDoc = readJson(join(root, 'providers.json'));
  const schema = readJson(join(root, 'schema/civic-service.schema.json'));

  const actions = Array.isArray(actionsDoc.actions) ? actionsDoc.actions : [];
  const departments = Array.isArray(departmentsDoc.departments) ? departmentsDoc.departments : [];
  const providers = Array.isArray(providersDoc.providers) ? providersDoc.providers : [];

  return {
    schema,
    actions,
    departments,
    providers,
    actionIds: new Set(actions.map((item) => item.id)),
    departmentIds: new Set(departments.map((item) => item.id)),
    providerIds: new Set(providers.map((item) => item.id)),
  };
}

export function validateService(service, context, registries) {
  const issues = [];
  const prefix = context || service?.id || '(unknown service)';

  if (!service || typeof service !== 'object' || Array.isArray(service)) {
    return [`${prefix}: service must be an object`];
  }

  for (const field of REQUIRED_FIELDS) {
    if (!(field in service) || service[field] === null || service[field] === '') {
      issues.push(`${prefix}: missing required field "${field}"`);
    }
  }

  if (service.id !== undefined && !ID_PATTERN.test(service.id)) {
    issues.push(`${prefix}: id must match ${ID_PATTERN}`);
  }
  if (service.title !== undefined && !isNonEmptyString(service.title)) {
    issues.push(`${prefix}: title must be a non-empty string`);
  }
  if (service.summary !== undefined && !isNonEmptyString(service.summary)) {
    issues.push(`${prefix}: summary must be a non-empty string`);
  }
  if (service.action !== undefined && !registries.actionIds.has(service.action)) {
    issues.push(
      `${prefix}: unknown action "${service.action}". Add it to actions.json or use: ${[...registries.actionIds].join(', ')}`,
    );
  }
  if (service.department !== undefined && !registries.departmentIds.has(service.department)) {
    issues.push(
      `${prefix}: unknown department "${service.department}". Valid: ${[...registries.departmentIds].join(', ')}`,
    );
  }
  if (service.provider !== undefined && !registries.providerIds.has(service.provider)) {
    issues.push(
      `${prefix}: unknown provider "${service.provider}". Valid: ${[...registries.providerIds].join(', ')}`,
    );
  }
  if (typeof service.published !== 'boolean' && 'published' in service) {
    issues.push(`${prefix}: published must be a boolean`);
  }

  const dest = service.destination;
  if (dest !== undefined) {
    if (!dest || typeof dest !== 'object' || Array.isArray(dest) || !isNonEmptyString(dest.url)) {
      issues.push(`${prefix}: destination.url is required`);
    }
  }

  if (service.keywords !== undefined) {
    if (!Array.isArray(service.keywords) || service.keywords.some((item) => !isNonEmptyString(item))) {
      issues.push(`${prefix}: keywords must be an array of non-empty strings`);
    }
  }
  if (service.audiences !== undefined) {
    if (!Array.isArray(service.audiences) || service.audiences.some((item) => !AUDIENCES.has(item))) {
      issues.push(`${prefix}: audiences must be one of ${[...AUDIENCES].join(', ')}`);
    }
  }
  if (service.delivery !== undefined) {
    if (!Array.isArray(service.delivery) || service.delivery.some((item) => !DELIVERY.has(item))) {
      issues.push(`${prefix}: delivery must be one of ${[...DELIVERY].join(', ')}`);
    }
  }
  if (service.related !== undefined) {
    if (!Array.isArray(service.related) || service.related.some((item) => !ID_PATTERN.test(item))) {
      issues.push(`${prefix}: related must be an array of service ids`);
    }
  }
  if (service.priority !== undefined && !Number.isInteger(service.priority)) {
    issues.push(`${prefix}: priority must be an integer`);
  }
  if (service.emergency !== undefined && typeof service.emergency !== 'boolean') {
    issues.push(`${prefix}: emergency must be a boolean`);
  }

  return issues;
}

function compareServices(a, b) {
  const priorityA = typeof a.priority === 'number' ? a.priority : 0;
  const priorityB = typeof b.priority === 'number' ? b.priority : 0;
  if (priorityA !== priorityB) return priorityB - priorityA;
  const title = a.title.localeCompare(b.title, 'en');
  if (title !== 0) return title;
  return a.id.localeCompare(b.id, 'en');
}

export function mergeManifests({
  registries,
  manifests,
  includeUnpublished = false,
} = {}) {
  const issues = [];
  const seen = new Map();
  const services = [];

  for (const manifest of manifests) {
    const source = manifest.source || '(manifest)';
    if (!manifest || typeof manifest !== 'object') {
      issues.push(`${source}: manifest must be an object`);
      continue;
    }
    if (!registries.departmentIds.has(manifest.department)) {
      issues.push(`${source}: unknown department "${manifest.department}"`);
      continue;
    }
    if (!Array.isArray(manifest.services)) {
      issues.push(`${source}: "services" must be an array`);
      continue;
    }

    manifest.services.forEach((service, index) => {
      const context = `${source} [${service?.id || index}]`;
      issues.push(...validateService(service, context, registries));
      if (service?.department && service.department !== manifest.department) {
        issues.push(
          `${context}: department "${service.department}" does not match manifest department "${manifest.department}"`,
        );
      }
      if (service?.id) {
        if (seen.has(service.id)) {
          issues.push(`${context}: duplicate id "${service.id}" (also in ${seen.get(service.id)})`);
        } else {
          seen.set(service.id, source);
        }
      }
      if (service && typeof service === 'object') {
        services.push(service);
      }
    });
  }

  if (issues.length) {
    throw new CivicServiceBuildError(
      `Civic services build failed with ${issues.length} error(s):\n- ${issues.join('\n- ')}`,
      issues,
    );
  }

  const published = includeUnpublished ? services : services.filter((service) => service.published === true);
  published.sort(compareServices);

  const catalog = {
    schemaVersion: '1.0.0',
    package: '@riverside/civic-ui',
    actions: registries.actions.map((item) => ({ id: item.id, label: item.label })).sort((a, b) => a.id.localeCompare(b.id)),
    departments: registries.departments
      .map((item) => ({
        id: item.id,
        name: item.name,
        summary: item.summary,
        destination: item.destination,
        phone: item.phone,
      }))
      .sort((a, b) => a.id.localeCompare(b.id)),
    providers: registries.providers
      .map((item) => ({
        id: item.id,
        name: item.name,
        type: item.type,
        destination: item.destination,
        infoUrl: item.infoUrl,
        phone: item.phone,
        notes: item.notes,
      }))
      .sort((a, b) => a.id.localeCompare(b.id)),
    services: published,
  };

  return sortKeys(catalog);
}

export function loadDepartmentManifests(root = SERVICES_ROOT) {
  const dir = join(root, 'departments');
  const files = readdirSync(dir)
    .filter((name) => name.endsWith('.json'))
    .sort();
  return files.map((name) => {
    const filePath = join(dir, name);
    const data = readJson(filePath);
    return { ...data, source: `departments/${name}` };
  });
}

export function buildCivicServices({
  servicesRoot = SERVICES_ROOT,
  includeUnpublished = false,
} = {}) {
  const registries = loadRegistries(servicesRoot);
  const manifests = loadDepartmentManifests(servicesRoot);
  return mergeManifests({ registries, manifests, includeUnpublished });
}

export function writeCivicServicesCatalog(catalog, outFile = join(CORE_ROOT, 'dist/data/civic-services.json')) {
  mkdirSync(dirname(outFile), { recursive: true });
  const serialized = `${JSON.stringify(catalog, null, 2)}\n`;
  writeFileSync(outFile, serialized, 'utf8');
  return { outFile, bytes: Buffer.byteLength(serialized), count: catalog.services.length };
}

function isMain() {
  const entry = process.argv[1] ? join(process.argv[1]) : '';
  return Boolean(entry) && fileURLToPath(import.meta.url) === entry;
}

if (isMain()) {
  try {
    const catalog = buildCivicServices();
    const result = writeCivicServicesCatalog(catalog);
    console.log(
      `[civic-services] ${result.count} published services → ${result.outFile} (${result.bytes} bytes)`,
    );
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
}

export { SCHEMA_PATH, SERVICES_ROOT };
