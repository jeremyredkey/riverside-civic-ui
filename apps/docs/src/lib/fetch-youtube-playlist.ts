/**
 * Fetch a public YouTube playlist as Civic UI JSON.
 * Uses YOUTUBE_API_KEY when present; otherwise the committed demo fixture.
 * Pattern matches fetch-media.ts: live first, curated snapshot on failure.
 */

import {
  embedUrl,
  fetchYouTubePlaylist,
  formatVideoCount,
  normalizePlaylistFeed,
  type PlaylistFeed,
} from '../../../../packages/core/src/ts/playlist-feed';
import playlistFixture from '../../public/data/playlists/day-in-the-life.json';

export { embedUrl, formatVideoCount };
export type { PlaylistFeed };

export const DAY_IN_THE_LIFE_PLAYLIST_ID = 'PL4VKM9Wt5-6d7CJD2HoNLsFKdBlm-C7x9';

export const PLAYLIST_FALLBACK: PlaylistFeed = normalizePlaylistFeed(
  playlistFixture,
  DAY_IN_THE_LIFE_PLAYLIST_ID,
);

export function youtubeApiKey(): string {
  const env = (typeof process !== 'undefined' && process.env) || {};
  return String(env.YOUTUBE_API_KEY ?? '').trim();
}

export async function fetchPlaylistFeed(
  playlistId = DAY_IN_THE_LIFE_PLAYLIST_ID,
): Promise<PlaylistFeed> {
  const apiKey = youtubeApiKey();
  if (!apiKey) return PLAYLIST_FALLBACK;

  try {
    const feed = await fetchYouTubePlaylist({
      playlistId,
      apiKey,
      title: PLAYLIST_FALLBACK.title,
    });
    if (!feed.items.length) throw new Error('Empty playlist');
    return feed;
  } catch {
    return PLAYLIST_FALLBACK;
  }
}
