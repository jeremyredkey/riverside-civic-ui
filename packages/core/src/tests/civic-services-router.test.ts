import { describe, expect, it } from 'vitest';
import { CivicServices, normalizeQuery } from '../ts/services/router.js';
import type { CivicServicesCatalog } from '../ts/services/types.js';

const catalog: CivicServicesCatalog = {
  departments: [
    { id: 'public-works', name: 'Public Works' },
    { id: 'public-utilities', name: 'Public Utilities' },
  ],
  services: [
    {
      id: 'pw-report-graffiti',
      title: 'Report graffiti',
      summary: 'Request graffiti removal from City property.',
      action: 'report',
      department: 'public-works',
      provider: '311',
      keywords: ['graffiti', 'vandalism', 'paint'],
      destination: { url: 'https://crmweb.riversideca.gov/' },
      published: true,
      priority: 80,
    },
    {
      id: 'pw-report-pothole',
      title: 'Report a pothole',
      summary: 'Report a pothole or street surface problem.',
      action: 'report',
      department: 'public-works',
      provider: '311',
      keywords: ['pothole', 'street'],
      destination: { url: 'https://crmweb.riversideca.gov/' },
      published: true,
      priority: 70,
    },
    {
      id: 'rpu-pay-bill',
      title: 'Pay electric bill',
      summary: 'Pay your Riverside Public Utilities electric or water bill.',
      action: 'pay',
      department: 'public-utilities',
      provider: 'external',
      keywords: ['pay', 'bill', 'electric'],
      destination: { url: 'https://www.riversidepublicutilities.com/' },
      published: true,
      priority: 90,
    },
  ],
};

describe('CivicServices router', () => {
  const router = new CivicServices(catalog);

  it('gets a service by id', () => {
    expect(router.get('pw-report-graffiti')?.title).toBe('Report graffiti');
    expect(router.get('missing')).toBeUndefined();
  });

  it('finds by title, summary, keywords, and department name', () => {
    expect(router.find('graffiti').map((item) => item.id)).toEqual(['pw-report-graffiti']);
    expect(router.find('street surface').map((item) => item.id)).toEqual(['pw-report-pothole']);
    expect(router.find('vandalism').map((item) => item.id)).toEqual(['pw-report-graffiti']);
    expect(router.find('public works').every((item) => item.department === 'public-works')).toBe(true);
  });

  it('is deterministic and prefers closer title matches', () => {
    const first = router.find('report').map((item) => item.id);
    const second = router.find('report').map((item) => item.id);
    expect(first).toEqual(second);
    expect(first[0]).toBe('pw-report-graffiti');
  });

  it('filters by department, action, and provider', () => {
    expect(router.filter({ department: 'public-utilities' }).map((item) => item.id)).toEqual(['rpu-pay-bill']);
    expect(router.filter({ action: 'pay' }).map((item) => item.id)).toEqual(['rpu-pay-bill']);
    expect(router.filter({ provider: '311' }).every((item) => item.provider === '311')).toBe(true);
    expect(router.filter({ department: 'public-works', action: 'report', provider: '311' })).toHaveLength(2);
  });

  it('composes find with a scope filter', () => {
    expect(router.find('report', { department: 'public-utilities' })).toHaveLength(0);
    expect(router.find('bill', { action: 'pay' }).map((item) => item.id)).toEqual(['rpu-pay-bill']);
  });

  it('normalizes punctuation and case', () => {
    expect(normalizeQuery('  Pay-Electric!! ')).toBe('pay electric');
    expect(router.find('PAY ELECTRIC').map((item) => item.id)).toEqual(['rpu-pay-bill']);
  });
});
