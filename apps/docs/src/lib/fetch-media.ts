/**
 * Fetch latest press releases from riversideca.gov/media (Drupal pressCard markup).
 * Falls back to curated snapshot when the live fetch fails (offline / CI).
 */

export interface MediaArticle {
  href: string;
  title: string;
  dept: string;
  day: string;
  month: string;
  image: string;
  imageAlt: string;
}

const MEDIA_URL = 'https://www.riversideca.gov/media';
const SITE = 'https://www.riversideca.gov';

/** Curated snapshot from riversideca.gov/media — used when live fetch is unavailable. */
export const MEDIA_FALLBACK: MediaArticle[] = [
  {
    href: `${SITE}/press/city-riverside-appoints-thomas-r-hatch-interim-city-manager`,
    title: 'City of Riverside Appoints Thomas R. Hatch Interim City Manager',
    dept: 'Citywide',
    day: '28',
    month: 'July',
    image: `${SITE}/sites/default/files/styles/medium/public/press/img/Thomas%20R.%20Hatch%2C%20Interim%20City%20Manager%2C%20City%20of%20Riverside.jpg?itok=7Uu4mXK8`,
    imageAlt: 'Thomas R. Hatch, Interim City Manager',
  },
  {
    href: `${SITE}/press/new-city-riverside-ordinance-requires-advance-notice-dropping-unhoused-person-within-city`,
    title:
      'New City of Riverside Ordinance Requires Advance Notice Before Dropping Off Unhoused Person Within City Limits',
    dept: 'Citywide',
    day: '28',
    month: 'July',
    image: `${SITE}/sites/default/files/styles/medium/public/press/img/press-release-icon1%20%281%29_9.png?itok=m6It-64e`,
    imageAlt: 'Drop Off Ordinance press release',
  },
  {
    href: `${SITE}/press/illegal-fireworks-crackdown-results-79-citations`,
    title: 'Illegal Fireworks Crackdown Results in 79 Citations',
    dept: 'Police',
    day: '15',
    month: 'July',
    image: `${SITE}/sites/default/files/styles/medium/public/press/img/press-release-icon1_236_0.png?itok=Wi1bVuM6`,
    imageAlt: 'Illegal Fireworks Crackdown press release',
  },
  {
    href: `${SITE}/press/be-aware-flex-alerts-summer`,
    title: 'Be Aware of Flex Alerts This Summer',
    dept: 'RPU',
    day: '15',
    month: 'July',
    image: `${SITE}/sites/default/files/styles/medium/public/press/img/Flex%20Card.jpg?itok=rWAStBbp`,
    imageAlt: 'Person adjusting thermostat',
  },
  {
    href: `${SITE}/press/city-riverside-recognized-global-leader-economic-development-earns-prestigious-international`,
    title: 'City of Riverside Recognized as a Global Leader in Economic Development',
    dept: 'Business',
    day: '10',
    month: 'July',
    image: `${SITE}/sites/default/files/styles/medium/public/press/img/image%20%285%29.jpg?itok=_JCdppbg`,
    imageAlt: 'Economic development recognition',
  },
  {
    href: `${SITE}/press/proposed-regional-stormwater-permit-what-it-means-riverside`,
    title: 'Proposed Regional Stormwater Permit: What It Means for Riverside',
    dept: 'Citywide',
    day: '10',
    month: 'July',
    image: `${SITE}/sites/default/files/styles/medium/public/press/img/MC%20for%20page.png?itok=y9YKw14X`,
    imageAlt: 'Regional stormwater permit',
  },
];

function decodeEntities(value: string): string {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

export function parseMediaHtml(html: string, limit = 9): MediaArticle[] {
  const figureRe = /<figure class="pressCard card-1">([\s\S]*?)<\/figure>/g;
  const seen = new Set<string>();
  const items: MediaArticle[] = [];

  for (const match of html.matchAll(figureRe)) {
    const block = match[1];
    const href = block.match(/href="([^"]+)"/)?.[1];
    const title = block.match(/<h4><p>([^<]+)<\/p><\/h4>/)?.[1];
    const day = block.match(/class="day">([^<]+)/)?.[1]?.trim();
    const month = block.match(/class="month">([^<]+)/)?.[1]?.trim();
    const dept = block.match(/class="departmentCard">([^<]+)/)?.[1]?.trim();
    const image = block.match(/src="([^"]+)"/)?.[1];
    const alt = block.match(/alt="([^"]*)"/)?.[1];

    if (!href || !title || !day || !month || !dept) continue;
    if (seen.has(href)) continue;
    seen.add(href);

    const absoluteHref = href.startsWith('http') ? href : `${SITE}${href}`;
    items.push({
      href: absoluteHref,
      title: decodeEntities(title.trim()),
      dept: decodeEntities(dept),
      day,
      month: month.length <= 3 ? month : month.slice(0, 1).toUpperCase() + month.slice(1),
      image: image ? decodeEntities(image) : '',
      imageAlt: alt && alt.trim() ? decodeEntities(alt.trim()) : decodeEntities(title.trim()),
    });

    if (items.length >= limit) break;
  }

  return items;
}

export async function fetchLatestMedia(limit = 9): Promise<MediaArticle[]> {
  try {
    const res = await fetch(MEDIA_URL, {
      headers: {
        'User-Agent': 'RiversideCivicUI-Docs/1.0 (+https://riversideca.gov)',
        Accept: 'text/html',
      },
      signal: AbortSignal.timeout(12_000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const html = await res.text();
    const parsed = parseMediaHtml(html, limit);
    if (parsed.length === 0) throw new Error('No press cards parsed');
    return parsed;
  } catch {
    return MEDIA_FALLBACK.slice(0, limit);
  }
}
