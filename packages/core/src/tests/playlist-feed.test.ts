import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  attachDurations,
  embedUrl,
  fetchYouTubePlaylist,
  formatIsoDuration,
  formatVideoCount,
  mergePlaylistPages,
  normalizePlaylistFeed,
  watchUrl,
  type YouTubePlaylistItemsPage,
} from '../ts/playlist-feed.js';

const scssPath = join(dirname(fileURLToPath(import.meta.url)), '../scss/components/_playlist.scss');
const snippetPath = join(dirname(fileURLToPath(import.meta.url)), '../../snippets/playlist.html');

function youtubeItem(videoId: string, title: string, position: number): NonNullable<
  YouTubePlaylistItemsPage['items']
>[number] {
  return {
    snippet: {
      title,
      position,
      resourceId: { kind: 'youtube#video', videoId },
      thumbnails: { medium: { url: `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg` } },
    },
    contentDetails: { videoId },
  };
}

describe('playlist JSON normalize', () => {
  it('normalizes Civic playlist JSON', () => {
    const feed = normalizePlaylistFeed({
      playlistId: 'PLexample',
      title: 'Day in the Life Playlist',
      source: 'json-feed',
      items: [
        {
          position: 0,
          videoId: 'F5Pqc-dDJKQ',
          title: 'This ONE Team Helps Keep Riverside Clean and Beautiful!',
          thumbnail: 'https://i.ytimg.com/vi/F5Pqc-dDJKQ/mqdefault.jpg',
          duration: '2:14',
          durationIso: 'PT2M14S',
          url: 'https://www.youtube.com/watch?v=F5Pqc-dDJKQ',
        },
      ],
    });
    expect(feed.playlistId).toBe('PLexample');
    expect(feed.items).toHaveLength(1);
    expect(feed.items[0].videoId).toBe('F5Pqc-dDJKQ');
    expect(feed.items[0].duration).toBe('2:14');
  });

  it('skips deleted and private YouTube titles', () => {
    const feed = normalizePlaylistFeed({
      items: [
        youtubeItem('aaa', 'Keep this', 0),
        youtubeItem('bbb', 'Deleted video', 1),
        youtubeItem('ccc', 'Private video', 2),
      ],
    });
    expect(feed.items.map((item) => item.videoId)).toEqual(['aaa']);
  });

  it('formats ISO-8601 durations', () => {
    expect(formatIsoDuration('PT2M14S')).toBe('2:14');
    expect(formatIsoDuration('PT53S')).toBe('0:53');
    expect(formatIsoDuration('PT1H2M3S')).toBe('1:02:03');
    expect(formatIsoDuration('PT2M')).toBe('2:00');
    expect(formatVideoCount(15)).toBe('15 videos');
    expect(formatVideoCount(1)).toBe('1 video');
  });
});

describe('whole-playlist pagination merge', () => {
  it('merges nextPageToken pages and de-duplicates video ids', () => {
    const page1: YouTubePlaylistItemsPage = {
      nextPageToken: 'PAGE2',
      items: [youtubeItem('aaa', 'One', 0), youtubeItem('bbb', 'Two', 1)],
    };
    const page2: YouTubePlaylistItemsPage = {
      items: [youtubeItem('bbb', 'Two again', 1), youtubeItem('ccc', 'Three', 2)],
    };
    const merged = mergePlaylistPages([page1, page2]);
    expect(merged.map((item) => item.contentDetails?.videoId)).toEqual(['aaa', 'bbb', 'ccc']);
  });

  it('attaches videos.list durations after merge', () => {
    const items = normalizePlaylistFeed({
      items: [youtubeItem('aaa', 'One', 0), youtubeItem('bbb', 'Two', 1)],
    }).items;
    const withDurations = attachDurations(items, { aaa: 'PT2M14S', bbb: 'PT53S' });
    expect(withDurations[0].duration).toBe('2:14');
    expect(withDurations[1].duration).toBe('0:53');
  });

  it('fetchYouTubePlaylist walks nextPageToken and videos.list', async () => {
    const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes('playlistItems') && !url.includes('pageToken')) {
        return {
          ok: true,
          json: async () => ({
            nextPageToken: 'PAGE2',
            items: [youtubeItem('aaa', 'One', 0)],
          }),
        } as Response;
      }
      if (url.includes('playlistItems') && url.includes('pageToken=PAGE2')) {
        return {
          ok: true,
          json: async () => ({
            items: [youtubeItem('bbb', 'Two', 1)],
          }),
        } as Response;
      }
      if (url.includes('/videos')) {
        expect(url).toContain('id=aaa%2Cbbb');
        return {
          ok: true,
          json: async () => ({
            items: [
              { id: 'aaa', contentDetails: { duration: 'PT2M14S' } },
              { id: 'bbb', contentDetails: { duration: 'PT1M40S' } },
            ],
          }),
        } as Response;
      }
      throw new Error(`unexpected URL ${url}`);
    });

    const feed = await fetchYouTubePlaylist({
      playlistId: 'PLexample',
      apiKey: 'test-key-not-real',
      title: 'Day in the Life Playlist',
      fetchImpl: fetchImpl as unknown as typeof fetch,
    });

    expect(feed.items).toHaveLength(2);
    expect(feed.items[0].duration).toBe('2:14');
    expect(feed.items[1].duration).toBe('1:40');
    expect(feed.source).toBe('youtube-data-api-v3');
    expect(fetchImpl).toHaveBeenCalledTimes(3);
  });
});

describe('playlist URLs', () => {
  it('builds watch and privacy-enhanced embed URLs', () => {
    expect(watchUrl('F5Pqc-dDJKQ')).toBe('https://www.youtube.com/watch?v=F5Pqc-dDJKQ');
    expect(embedUrl('F5Pqc-dDJKQ')).toContain('youtube-nocookie.com/embed/F5Pqc-dDJKQ');
    expect(embedUrl('F5Pqc-dDJKQ', { autoplay: true })).toContain('autoplay=1');
  });
});

describe('ADA gold header contrast', () => {
  it('uses navy text on gold, never white-on-gold', () => {
    const scss = readFileSync(scssPath, 'utf8');
    const header = scss.slice(scss.indexOf('.riv-playlist__header'), scss.indexOf('.riv-playlist__title'));
    expect(header).toContain('background: var(--riv-color-gold)');
    expect(header).toContain('color: var(--riv-color-navy)');
    expect(header).not.toContain('--riv-color-text-inverse');
    expect(header).not.toContain('#fff');
    expect(header).not.toContain('#ffffff');
    expect(scss).toMatch(/\.riv-playlist__title[\s\S]*?color:\s*var\(--riv-color-navy\)/);
    expect(scss).toMatch(/\.riv-playlist__count[\s\S]*?color:\s*var\(--riv-color-navy\)/);
  });
});

describe('no-JS snippet fallback', () => {
  it('includes YouTube watch links and a first-video embed', () => {
    const html = readFileSync(snippetPath, 'utf8');
    expect(html).toMatch(/href="https:\/\/www\.youtube\.com\/watch\?v=/);
    expect(html).toContain('youtube-nocookie.com/embed/F5Pqc-dDJKQ');
    expect(html).toContain('data-riv-playlist-src=');
    expect(html).toContain('data-riv-playlist-id="PL4VKM9Wt5-6d7CJD2HoNLsFKdBlm-C7x9"');
  });
});
