/**
 * YouTube Data API v3 playlist feed helpers for Riverside Civic UI.
 *
 * Production data comes from playlistItems.list (paginated) plus videos.list
 * for durations. Never scrape YouTube HTML. Never commit an API key.
 */

export const YOUTUBE_API_ROOT = 'https://www.googleapis.com/youtube/v3';
export const YOUTUBE_WATCH_ROOT = 'https://www.youtube.com/watch';
export const YOUTUBE_EMBED_ROOT = 'https://www.youtube.com/embed';
export const YOUTUBE_NOCOOKIE_EMBED_ROOT = 'https://www.youtube-nocookie.com/embed';
export const YOUTUBE_THUMB_ROOT = 'https://i.ytimg.com/vi';

export const PLAYLIST_MAX_RESULTS = 50;
export const PLAYLIST_MAX_PAGES = 20;
export const VIDEO_ID_BATCH = 50;

export interface PlaylistItem {
  position: number;
  videoId: string;
  title: string;
  thumbnail: string;
  duration: string;
  durationIso?: string;
  url: string;
}

export interface PlaylistFeed {
  playlistId: string;
  title: string;
  itemCount: number;
  fetchedAt: string;
  source: 'youtube-data-api-v3' | 'json-feed' | 'demo-fixture';
  items: PlaylistItem[];
}

export interface YouTubeThumbnail {
  url?: string;
  width?: number;
  height?: number;
}

export interface YouTubePlaylistItem {
  snippet?: {
    title?: string;
    position?: number;
    resourceId?: { kind?: string; videoId?: string };
    thumbnails?: {
      default?: YouTubeThumbnail;
      medium?: YouTubeThumbnail;
      high?: YouTubeThumbnail;
      standard?: YouTubeThumbnail;
      maxres?: YouTubeThumbnail;
    };
  };
  contentDetails?: { videoId?: string };
}

export interface YouTubePlaylistItemsPage {
  nextPageToken?: string;
  pageInfo?: { totalResults?: number; resultsPerPage?: number };
  items?: YouTubePlaylistItem[];
}

export interface YouTubeVideoListPage {
  items?: Array<{
    id?: string;
    contentDetails?: { duration?: string };
  }>;
}

export class PlaylistFeedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'PlaylistFeedError';
  }
}

export function watchUrl(videoId: string): string {
  return `${YOUTUBE_WATCH_ROOT}?v=${encodeURIComponent(videoId)}`;
}

export function embedUrl(
  videoId: string,
  options: { nocookie?: boolean; autoplay?: boolean } = {},
): string {
  const root = options.nocookie === false ? YOUTUBE_EMBED_ROOT : YOUTUBE_NOCOOKIE_EMBED_ROOT;
  const url = new URL(`${root}/${encodeURIComponent(videoId)}`);
  if (options.autoplay) url.searchParams.set('autoplay', '1');
  return url.toString();
}

export function thumbnailUrl(videoId: string): string {
  return `${YOUTUBE_THUMB_ROOT}/${videoId}/mqdefault.jpg`;
}

export function formatIsoDuration(iso: string | undefined | null): string {
  if (!iso) return '';
  const match = iso.trim().match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?$/i);
  if (!match) return '';
  const hours = Number(match[1] || 0);
  const minutes = Number(match[2] || 0);
  const seconds = Math.floor(Number(match[3] || 0));
  const ss = String(seconds).padStart(2, '0');
  if (hours > 0) return `${hours}:${String(minutes).padStart(2, '0')}:${ss}`;
  return `${minutes}:${ss}`;
}

export function formatVideoCount(count: number): string {
  return count === 1 ? '1 video' : `${count} videos`;
}

function isUsableTitle(title: string): boolean {
  const normalized = title.trim().toLowerCase();
  return Boolean(normalized) && normalized !== 'deleted video' && normalized !== 'private video';
}

export function videoIdFromItem(item: YouTubePlaylistItem): string {
  return item.contentDetails?.videoId || item.snippet?.resourceId?.videoId || '';
}

export function thumbnailFromItem(item: YouTubePlaylistItem, videoId: string): string {
  const thumbs = item.snippet?.thumbnails;
  return (
    thumbs?.medium?.url ||
    thumbs?.high?.url ||
    thumbs?.standard?.url ||
    thumbs?.default?.url ||
    thumbnailUrl(videoId)
  );
}

export function mergePlaylistPages(pages: YouTubePlaylistItemsPage[]): YouTubePlaylistItem[] {
  const merged: YouTubePlaylistItem[] = [];
  const seen = new Set<string>();
  for (const page of pages) {
    for (const item of page.items ?? []) {
      const videoId = videoIdFromItem(item);
      if (!videoId || seen.has(videoId)) continue;
      seen.add(videoId);
      merged.push(item);
    }
  }
  return merged;
}

export function attachDurations(
  items: PlaylistItem[],
  durations: Record<string, string>,
): PlaylistItem[] {
  return items.map((item) => {
    const durationIso = durations[item.videoId];
    if (!durationIso) return item;
    return {
      ...item,
      durationIso,
      duration: formatIsoDuration(durationIso) || item.duration,
    };
  });
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function normalizeCivicItem(raw: unknown, index: number): PlaylistItem | null {
  const rec = asRecord(raw);
  if (!rec) return null;
  const videoId = String(rec.videoId ?? rec.video_id ?? '').trim();
  const title = String(rec.title ?? '').replace(/\s+/g, ' ').trim();
  if (!videoId || !isUsableTitle(title)) return null;
  const durationIso = rec.durationIso ? String(rec.durationIso) : undefined;
  const duration =
    String(rec.duration ?? '').trim() || formatIsoDuration(durationIso) || '';
  const position = Number.isFinite(Number(rec.position)) ? Number(rec.position) : index;
  return {
    position,
    videoId,
    title,
    thumbnail: String(rec.thumbnail ?? thumbnailUrl(videoId)),
    duration,
    durationIso,
    url: String(rec.url ?? watchUrl(videoId)),
  };
}

function normalizeYouTubeItem(item: YouTubePlaylistItem, index: number): PlaylistItem | null {
  const videoId = videoIdFromItem(item);
  const title = String(item.snippet?.title ?? '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!videoId || !isUsableTitle(title)) return null;
  const position = Number.isFinite(item.snippet?.position)
    ? Number(item.snippet?.position)
    : index;
  return {
    position,
    videoId,
    title,
    thumbnail: thumbnailFromItem(item, videoId),
    duration: '',
    url: watchUrl(videoId),
  };
}

/**
 * Accepts Civic playlist JSON or a YouTube playlistItems page / merged items array.
 */
export function normalizePlaylistFeed(input: unknown, playlistId = ''): PlaylistFeed {
  const rec = asRecord(input);
  const itemsRaw = rec?.items;
  const youtubeItems = Array.isArray(itemsRaw)
    ? itemsRaw
    : Array.isArray(input)
      ? input
      : [];

  const civicItems = youtubeItems
    .map((item, index) => {
      const civic = normalizeCivicItem(item, index);
      if (civic) return civic;
      return normalizeYouTubeItem(item as YouTubePlaylistItem, index);
    })
    .filter((item): item is PlaylistItem => Boolean(item))
    .sort((a, b) => a.position - b.position)
    .map((item, index) => ({ ...item, position: index }));

  const sourceRaw = rec?.source;
  const source: PlaylistFeed['source'] =
    sourceRaw === 'youtube-data-api-v3' || sourceRaw === 'json-feed' || sourceRaw === 'demo-fixture'
      ? sourceRaw
      : rec?.playlistId || rec?.title
        ? 'json-feed'
        : 'youtube-data-api-v3';

  return {
    playlistId: String(rec?.playlistId ?? playlistId),
    title: String(rec?.title ?? 'Playlist').trim() || 'Playlist',
    itemCount: civicItems.length,
    fetchedAt: String(rec?.fetchedAt ?? new Date().toISOString()),
    source,
    items: civicItems,
  };
}

function playlistItemsUrl(playlistId: string, apiKey: string, pageToken?: string): string {
  const url = new URL(`${YOUTUBE_API_ROOT}/playlistItems`);
  url.searchParams.set('part', 'snippet,contentDetails');
  url.searchParams.set('maxResults', String(PLAYLIST_MAX_RESULTS));
  url.searchParams.set('playlistId', playlistId);
  url.searchParams.set('key', apiKey);
  if (pageToken) url.searchParams.set('pageToken', pageToken);
  return url.toString();
}

function videosListUrl(ids: string[], apiKey: string): string {
  const url = new URL(`${YOUTUBE_API_ROOT}/videos`);
  url.searchParams.set('part', 'contentDetails');
  url.searchParams.set('id', ids.join(','));
  url.searchParams.set('key', apiKey);
  return url.toString();
}

async function fetchJson<T>(
  url: string,
  fetchImpl: typeof fetch,
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetchImpl(url, {
    headers: { Accept: 'application/json' },
    signal,
  });
  if (!response.ok) {
    throw new PlaylistFeedError(`YouTube Data API request failed (${response.status})`);
  }
  return (await response.json()) as T;
}

export async function fetchPlaylistItemPages(
  playlistId: string,
  apiKey: string,
  options: { fetchImpl?: typeof fetch; maxPages?: number; signal?: AbortSignal } = {},
): Promise<YouTubePlaylistItemsPage[]> {
  const fetchImpl = options.fetchImpl ?? fetch;
  const maxPages = options.maxPages ?? PLAYLIST_MAX_PAGES;
  const pages: YouTubePlaylistItemsPage[] = [];
  let pageToken: string | undefined;

  for (let i = 0; i < maxPages; i += 1) {
    const page = await fetchJson<YouTubePlaylistItemsPage>(
      playlistItemsUrl(playlistId, apiKey, pageToken),
      fetchImpl,
      options.signal,
    );
    pages.push(page);
    pageToken = page.nextPageToken;
    if (!pageToken) break;
  }

  return pages;
}

export async function fetchVideoDurations(
  videoIds: string[],
  apiKey: string,
  options: { fetchImpl?: typeof fetch; signal?: AbortSignal } = {},
): Promise<Record<string, string>> {
  const fetchImpl = options.fetchImpl ?? fetch;
  const durations: Record<string, string> = {};
  const unique = [...new Set(videoIds.filter(Boolean))];

  for (let i = 0; i < unique.length; i += VIDEO_ID_BATCH) {
    const batch = unique.slice(i, i + VIDEO_ID_BATCH);
    const page = await fetchJson<YouTubeVideoListPage>(
      videosListUrl(batch, apiKey),
      fetchImpl,
      options.signal,
    );
    for (const video of page.items ?? []) {
      if (video.id && video.contentDetails?.duration) {
        durations[video.id] = video.contentDetails.duration;
      }
    }
  }

  return durations;
}

export async function fetchYouTubePlaylist(options: {
  playlistId: string;
  apiKey: string;
  title?: string;
  fetchImpl?: typeof fetch;
  maxPages?: number;
  signal?: AbortSignal;
}): Promise<PlaylistFeed> {
  const playlistId = options.playlistId.trim();
  const apiKey = options.apiKey.trim();
  if (!playlistId) throw new PlaylistFeedError('A YouTube playlist ID is required');
  if (!apiKey) throw new PlaylistFeedError('YOUTUBE_API_KEY is required for live playlist fetch');

  const pages = await fetchPlaylistItemPages(playlistId, apiKey, options);
  const merged = mergePlaylistPages(pages);
  const feed = normalizePlaylistFeed(
    {
      playlistId,
      title: options.title ?? 'Playlist',
      source: 'youtube-data-api-v3',
      fetchedAt: new Date().toISOString(),
      items: merged,
    },
    playlistId,
  );

  try {
    const durations = await fetchVideoDurations(
      feed.items.map((item) => item.videoId),
      apiKey,
      options,
    );
    feed.items = attachDurations(feed.items, durations);
  } catch {
    // Durations are optional; playlist items still ship without them.
  }

  feed.itemCount = feed.items.length;
  return feed;
}
