import { describe, expect, it, beforeEach, afterEach, vi } from 'vitest';
import { Playlist } from '../ts/components/playlist.js';
import type { PlaylistFeed } from '../ts/playlist-feed.js';

const FALLBACK = `
<section class="riv-playlist" data-riv-playlist data-riv-playlist-id="PLexample" aria-labelledby="demo-title">
  <h2 class="riv-playlist__title" id="demo-title" data-riv-playlist-title>Day in the Life Playlist</h2>
  <p class="riv-playlist__count" data-riv-playlist-count>2 videos</p>
  <div class="riv-playlist__player" role="region" aria-label="Video player">
    <iframe data-riv-playlist-frame title="First video" src="https://www.youtube-nocookie.com/embed/aaa"></iframe>
    <p data-riv-playlist-status class="riv-visually-hidden" aria-live="polite"></p>
  </div>
  <ol class="riv-playlist__list" data-riv-playlist-list aria-label="Playlist videos">
    <li>
      <a class="riv-playlist__item" href="https://www.youtube.com/watch?v=aaa" data-riv-playlist-video="aaa" aria-current="true">
        <img class="riv-playlist__thumb" alt="" />
        <span class="riv-playlist__item-title">First video</span>
        <span class="riv-playlist__duration">1:00</span>
      </a>
    </li>
    <li>
      <a class="riv-playlist__item" href="https://www.youtube.com/watch?v=bbb" data-riv-playlist-video="bbb">
        <img class="riv-playlist__thumb" alt="" />
        <span class="riv-playlist__item-title">Second video</span>
        <span class="riv-playlist__duration">2:00</span>
      </a>
    </li>
  </ol>
</section>
`;

const FEED: PlaylistFeed = {
  playlistId: 'PLexample',
  title: 'Day in the Life Playlist',
  itemCount: 3,
  fetchedAt: '2026-08-14T00:00:00.000Z',
  source: 'json-feed',
  items: [
    {
      position: 0,
      videoId: 'aaa',
      title: 'First video',
      thumbnail: 'https://i.ytimg.com/vi/aaa/mqdefault.jpg',
      duration: '1:00',
      url: 'https://www.youtube.com/watch?v=aaa',
    },
    {
      position: 1,
      videoId: 'bbb',
      title: 'Second video',
      thumbnail: 'https://i.ytimg.com/vi/bbb/mqdefault.jpg',
      duration: '2:00',
      url: 'https://www.youtube.com/watch?v=bbb',
    },
    {
      position: 2,
      videoId: 'ccc',
      title: 'Third video',
      thumbnail: 'https://i.ytimg.com/vi/ccc/mqdefault.jpg',
      duration: '3:00',
      url: 'https://www.youtube.com/watch?v=ccc',
    },
  ],
};

describe('Playlist component', () => {
  let root: HTMLElement;
  let playlist: Playlist;

  beforeEach(() => {
    document.body.innerHTML = FALLBACK;
    root = document.querySelector('[data-riv-playlist]') as HTMLElement;
    playlist = new Playlist(root);
  });

  afterEach(() => {
    playlist.destroy();
    document.body.innerHTML = '';
    vi.unstubAllGlobals();
  });

  it('no-JS fallback markup has YouTube watch links', () => {
    const links = root.querySelectorAll<HTMLAnchorElement>('.riv-playlist__list a');
    expect(links.length).toBe(2);
    expect([...links].every((link) => link.href.includes('youtube.com/watch?v='))).toBe(true);
    expect(root.querySelector('iframe')?.getAttribute('title')).toBe('First video');
  });

  it('selects a video, updates aria-current, and does not trap focus', () => {
    playlist.init();
    const second = root.querySelector<HTMLAnchorElement>('[data-riv-playlist-video="bbb"]')!;
    second.focus();
    second.click();
    expect(second.getAttribute('aria-current')).toBe('true');
    expect(root.querySelector('[data-riv-playlist-video="aaa"]')?.getAttribute('aria-current')).toBeNull();
    const frame = root.querySelector('iframe')!;
    expect(frame.title).toBe('Second video');
    expect(frame.src).toContain('bbb');
    expect(frame.src).toContain('autoplay=1');
    expect(document.activeElement).toBe(second);
  });

  it('moves focus with arrow keys without changing the playing video', () => {
    playlist.init();
    const links = root.querySelectorAll<HTMLAnchorElement>('[data-riv-playlist-video]');
    links[0].focus();
    links[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    expect(document.activeElement).toBe(links[1]);
    expect(links[0].getAttribute('aria-current')).toBe('true');
  });

  it('plays the focused item on Enter', () => {
    playlist.init();
    const second = root.querySelector<HTMLAnchorElement>('[data-riv-playlist-video="bbb"]')!;
    second.focus();
    second.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(second.getAttribute('aria-current')).toBe('true');
    expect(root.querySelector('iframe')?.title).toBe('Second video');
  });

  it('keeps server-rendered links when the JSON feed fails', async () => {
    root.setAttribute('data-riv-playlist-src', '/missing-playlist.json');
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({ ok: false, status: 503, json: async () => ({}) })),
    );
    playlist.init();
    await vi.waitFor(() => expect(root.hasAttribute('aria-busy')).toBe(false));
    expect(root.querySelectorAll('.riv-playlist__list a')).toHaveLength(2);
  });

  it('renders fetched playlist JSON into the list', async () => {
    root.setAttribute('data-riv-playlist-src', '/data/playlists/day-in-the-life.json');
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({
        ok: true,
        json: async () => FEED,
      })),
    );
    playlist.init();
    await vi.waitFor(() => expect(playlist.getItems()).toHaveLength(3));
    expect(root.querySelector('[data-riv-playlist-count]')?.textContent).toBe('3 videos');
    expect(root.querySelector('[data-riv-playlist-video="ccc"]')).toBeTruthy();
  });
});
