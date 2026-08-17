import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  buildCivicServices,
  CivicServiceBuildError,
  loadRegistries,
  mergeManifests,
} from '../../scripts/build-civic-services.mjs';

const SERVICES_ROOT = join(process.cwd(), 'src/services');

function writeJson(dir, name, value) {
  writeFileSync(join(dir, name), `${JSON.stringify(value, null, 2)}\n`);
}

function sampleService(overrides = {}) {
  return {
    id: 'pw-report-graffiti',
    title: 'Report graffiti',
    summary: 'Request graffiti removal from City property.',
    action: 'report',
    department: 'public-works',
    provider: '311',
    destination: { url: 'https://crmweb.riversideca.gov/', verified: true },
    published: true,
    ...overrides,
  };
}

function fixtureRoot(extraServices = [sampleService()]) {
  const root = mkdtempSync(join(tmpdir(), 'riv-civic-services-'));
  mkdirSync(join(root, 'schema'));
  mkdirSync(join(root, 'departments'));
  writeJson(root, 'actions.json', {
    actions: [
      { id: 'report', label: 'Report' },
      { id: 'pay', label: 'Pay' },
    ],
  });
  writeJson(root, 'departments.json', {
    departments: [{ id: 'public-works', name: 'Public Works', destination: 'https://www.riversideca.gov/publicworks/' }],
  });
  writeJson(root, 'providers.json', {
    providers: [{ id: '311', name: 'Riverside 311', type: 'crm' }],
  });
  writeJson(join(root, 'schema'), 'civic-service.schema.json', { title: 'CivicService' });
  writeJson(join(root, 'departments'), 'public-works.json', {
    department: 'public-works',
    services: extraServices,
  });
  return root;
}

describe('civic services build', () => {
  it('validates required fields and rejects incomplete records', () => {
    const registries = loadRegistries(SERVICES_ROOT);
    expect(() =>
      mergeManifests({
        registries,
        manifests: [
          {
            source: 'departments/public-works.json',
            department: 'public-works',
            services: [{ id: 'pw-missing', department: 'public-works', published: true }],
          },
        ],
      }),
    ).toThrow(CivicServiceBuildError);
  });

  it('rejects duplicate ids', () => {
    const root = fixtureRoot([
      sampleService(),
      sampleService({ title: 'Report graffiti copy' }),
    ]);
    try {
      expect(() => buildCivicServices({ servicesRoot: root })).toThrow(/duplicate id/i);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it('rejects unknown providers and departments', () => {
    const registries = loadRegistries(SERVICES_ROOT);
    expect(() =>
      mergeManifests({
        registries,
        manifests: [
          {
            source: 'departments/public-works.json',
            department: 'public-works',
            services: [sampleService({ provider: 'not-a-provider' })],
          },
        ],
      }),
    ).toThrow(/unknown provider/i);

    expect(() =>
      mergeManifests({
        registries,
        manifests: [
          {
            source: 'departments/missing.json',
            department: 'not-a-department',
            services: [sampleService({ department: 'not-a-department' })],
          },
        ],
      }),
    ).toThrow(/unknown department/i);
  });

  it('excludes unpublished services from production output', () => {
    const catalog = buildCivicServices({ servicesRoot: SERVICES_ROOT });
    expect(catalog.services.every((service) => service.published === true)).toBe(true);
    expect(catalog.services.find((service) => service.id === 'pw-internal-work-order-draft')).toBeUndefined();
    expect(catalog.services.find((service) => service.id === 'pw-report-graffiti')).toBeDefined();
  });

  it('keeps unpublished records when includeUnpublished is true', () => {
    const catalog = buildCivicServices({ servicesRoot: SERVICES_ROOT, includeUnpublished: true });
    expect(catalog.services.find((service) => service.id === 'pw-internal-work-order-draft')).toBeDefined();
  });

  it('is deterministic across two builds', () => {
    const first = JSON.stringify(buildCivicServices({ servicesRoot: SERVICES_ROOT }));
    const second = JSON.stringify(buildCivicServices({ servicesRoot: SERVICES_ROOT }));
    expect(first).toBe(second);
  });

  it('sorts services by priority then title then id', () => {
    const catalog = buildCivicServices({ servicesRoot: SERVICES_ROOT });
    const ids = catalog.services.map((service) => service.id);
    expect(ids[0]).toBe('rpu-pay-bill');
    expect(new Set(ids).size).toBe(ids.length);
    expect(catalog.providers.map((item) => item.id)).toEqual(['311', 'department', 'external']);
  });

  it('loads schema required fields used by the validator', () => {
    const registries = loadRegistries(SERVICES_ROOT);
    expect(registries.schema.required).toEqual(
      expect.arrayContaining(['id', 'title', 'summary', 'action', 'department', 'provider', 'destination', 'published']),
    );
  });
});
