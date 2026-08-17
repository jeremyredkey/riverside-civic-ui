import { dispatchRivEvent, type RivComponent } from '../utils/auto-init.js';
import {
  embedUrl,
  fetchYouTubePlaylist,
  formatVideoCount,
  normalizePlaylistFeed,
  thumbnailUrl,
  watchUrl,
  type PlaylistFeed,
  type PlaylistItem,
} from '../playlist-feed.js';

function text(el: Element | null): string {
  return el?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
}

function createItemElement(item: PlaylistItem, active: boolean): HTMLLIElement {
  const li = document.createElement('li');
  const link = document.createElement('a');
  link.className = 'riv-playlist__item';
  link.href = item.url || watchUrl(item.videoId);
  link.setAttribute('data-riv-playlist-video', item.videoId);
  link.rel = 'noopener noreferrer';
  if (active) link.setAttribute('aria-current', 'true');

  const img = document.createElement('img');
  img.className = 'riv-playlist__thumb';
  img.src = item.thumbnail || thumbnailUrl(item.videoId);
  img.alt = '';
  img.width = 120;
  img.height = 68;
  img.loading = 'lazy';
  img.decoding = 'async';

  const title = document.createElement('span');
  title.className = 'riv-playlist__item-title';
  title.textContent = item.title;

  link.append(img, title);

  if (item.duration) {
    const duration = document.createElement('span');
    duration.className = 'riv-playlist__duration';
    duration.textContent = item.duration;
    link.append(duration);
  }

  li.append(link);
  return li;
}

function itemFromLink(link: HTMLAnchorElement, index: number): PlaylistItem | null {
  const videoId =
    link.getAttribute('data-riv-playlist-video') ||
    new URL(link.href, 'https://www.youtube.com').searchParams.get('v') ||
    '';
  const title = text(link.querySelector('.riv-playlist__item-title')) || text(link);
  if (!videoId || !title) return null;
  const thumb = link.querySelector<HTMLImageElement>('.riv-playlist__thumb');
  return {
    position: index,
    videoId,
    title,
    thumbnail: thumb?.src || thumbnailUrl(videoId),
    duration: text(link.querySelector('.riv-playlist__duration')),
    url: link.href,
  };
}

export class Playlist implements RivComponent {
  private list: HTMLOListElement | null = null;
  private frame: HTMLIFrameElement | null = null;
  private countEl: HTMLElement | null = null;
  private titleEl: HTMLElement | null = null;
  private statusEl: HTMLElement | null = null;
  private items: PlaylistItem[] = [];
  private index = 0;
  private abort?: AbortController;
  private onClick?: (event: Event) => void;
  private onKeyDown?: (event: KeyboardEvent) => void;

  constructor(private root: HTMLElement) {}

  init(): void {
    this.list = this.root.querySelector('[data-riv-playlist-list], .riv-playlist__list');
    this.frame = this.root.querySelector('[data-riv-playlist-frame], .riv-playlist__player iframe');
    this.countEl = this.root.querySelector('[data-riv-playlist-count], .riv-playlist__count');
    this.titleEl = this.root.querySelector('[data-riv-playlist-title], .riv-playlist__title');
    this.statusEl = this.root.querySelector('[data-riv-playlist-status]');

    this.hydrateFromDom();
    this.bind();
    void this.load();
  }

  getItems(): PlaylistItem[] {
    return [...this.items];
  }

  getIndex(): number {
    return this.index;
  }

  private nocookie(): boolean {
    return this.root.getAttribute('data-riv-playlist-privacy') !== 'youtube';
  }

  private autoplayOnSelect(): boolean {
    return this.root.getAttribute('data-riv-playlist-autoplay') !== 'false';
  }

  private links(): HTMLAnchorElement[] {
    if (!this.list) return [];
    return Array.from(this.list.querySelectorAll<HTMLAnchorElement>('[data-riv-playlist-video], .riv-playlist__item'));
  }

  private hydrateFromDom(): void {
    this.items = this.links()
      .map((link, index) => itemFromLink(link, index))
      .filter((item): item is PlaylistItem => Boolean(item));
    const current = this.links().findIndex((link) => link.getAttribute('aria-current') === 'true');
    this.index = current >= 0 ? current : 0;
  }

  private bind(): void {
    this.onClick = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>(
        '[data-riv-playlist-video], .riv-playlist__item',
      );
      if (!link || !this.list?.contains(link)) return;
      const index = this.links().indexOf(link);
      if (index < 0) return;
      event.preventDefault();
      this.select(index, { play: true, focus: false });
    };

    this.onKeyDown = (event) => this.handleKeys(event);
    this.list?.addEventListener('click', this.onClick);
    this.list?.addEventListener('keydown', this.onKeyDown);
  }

  async load(): Promise<void> {
    const src = this.root.getAttribute('data-riv-playlist-src');
    const playlistId = this.root.getAttribute('data-riv-playlist-id') || '';
    const apiKey = this.root.getAttribute('data-riv-youtube-key') || '';

    this.abort?.abort();
    this.abort = new AbortController();
    this.root.setAttribute('aria-busy', 'true');

    try {
      let feed: PlaylistFeed | null = null;
      if (src) {
        const response = await fetch(src, {
          headers: { Accept: 'application/json' },
          signal: this.abort.signal,
        });
        if (!response.ok) throw new Error(`Playlist JSON failed (${response.status})`);
        feed = normalizePlaylistFeed(await response.json(), playlistId);
      } else if (playlistId && apiKey) {
        feed = await fetchYouTubePlaylist({
          playlistId,
          apiKey,
          signal: this.abort.signal,
        });
      }

      if (feed?.items.length) {
        this.applyFeed(feed);
        dispatchRivEvent(this.root, 'loaded', {
          itemCount: feed.itemCount,
          playlistId: feed.playlistId,
        });
      }
    } catch (error) {
      if ((error as { name?: string }).name === 'AbortError') return;
      this.hydrateFromDom();
      dispatchRivEvent(this.root, 'error', {
        message: error instanceof Error ? error.message : 'Playlist fetch failed',
      });
    } finally {
      this.root.removeAttribute('aria-busy');
    }
  }

  applyFeed(input: PlaylistFeed | unknown): void {
    const feed = normalizePlaylistFeed(input, this.root.getAttribute('data-riv-playlist-id') || '');
    this.items = feed.items;
    if (this.titleEl && feed.title) this.titleEl.textContent = feed.title;
    if (this.countEl) this.countEl.textContent = formatVideoCount(feed.itemCount);
    if (feed.playlistId) this.root.setAttribute('data-riv-playlist-id', feed.playlistId);

    if (this.list) {
      this.list.replaceChildren(
        ...feed.items.map((item, index) => createItemElement(item, index === 0)),
      );
    }

    const currentId = this.frame?.getAttribute('data-riv-playlist-video');
    const nextIndex = Math.max(
      0,
      currentId ? feed.items.findIndex((item) => item.videoId === currentId) : 0,
    );
    this.select(nextIndex >= 0 ? nextIndex : 0, { play: false, focus: false, announce: false });
  }

  select(
    index: number,
    options: { play?: boolean; focus?: boolean; announce?: boolean } = {},
  ): void {
    if (!this.items.length) return;
    const next = ((index % this.items.length) + this.items.length) % this.items.length;
    this.index = next;
    const item = this.items[next];
    const play = Boolean(options.play);

    this.links().forEach((link, i) => {
      if (i === next) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });

    if (this.frame && item) {
      this.frame.title = item.title;
      this.frame.setAttribute('data-riv-playlist-video', item.videoId);
      this.frame.src = embedUrl(item.videoId, {
        nocookie: this.nocookie(),
        autoplay: play && this.autoplayOnSelect(),
      });
    }

    if (options.focus) this.links()[next]?.focus();

    if (options.announce !== false && this.statusEl && item) {
      this.statusEl.textContent = `Now playing: ${item.title}`;
    }

    dispatchRivEvent(this.root, 'change', {
      index: next,
      videoId: item?.videoId,
      title: item?.title,
    });
  }

  private handleKeys(event: KeyboardEvent): void {
    const origin = event.target;
    if (!(origin instanceof Element)) return;
    const target = origin.closest<HTMLAnchorElement>(
      '[data-riv-playlist-video], .riv-playlist__item',
    );
    if (!target || !this.list?.contains(target)) return;

    const current = this.links().indexOf(target);
    if (current < 0) return;

    let next = current;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      next = (current + 1) % this.links().length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      next = (current - 1 + this.links().length) % this.links().length;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = this.links().length - 1;
    } else if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      this.select(current, { play: true, focus: true });
      return;
    } else {
      return;
    }

    event.preventDefault();
    this.links()[next]?.focus();
  }

  destroy(): void {
    this.abort?.abort();
    if (this.onClick) this.list?.removeEventListener('click', this.onClick);
    if (this.onKeyDown) this.list?.removeEventListener('keydown', this.onKeyDown);
  }
}

export function createPlaylist(el: HTMLElement): Playlist {
  return new Playlist(el);
}
