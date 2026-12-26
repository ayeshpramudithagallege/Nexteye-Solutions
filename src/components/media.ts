import type { VideoItem } from '../data/types';
import { videoPlayback } from '../data/site';
import { esc } from './utils';

type Platform = 'facebook' | 'tiktok' | 'youtube' | 'instagram' | 'file' | 'link';

export interface ParsedVideo {
  platform: Platform;
  /** Name shown on the fallback link. */
  label: string;
  /** iframe / video src, or null when the URL cannot be embedded. */
  embed: string | null;
}

const LABELS: Record<Platform, string> = {
  facebook: 'Facebook',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  instagram: 'Instagram',
  file: 'video',
  link: 'video',
};

/**
 * Turn a public video URL into an official embed URL.
 * Only official embed endpoints are used. Short links (fb.watch, vm.tiktok.com,
 * facebook.com/share/…) cannot be resolved in the browser, so they fall back to a link.
 */
export function parseVideo(raw: string): ParsedVideo {
  const out = (platform: Platform, embed: string | null): ParsedVideo => ({ platform, label: LABELS[platform], embed });
  if (/^\/[^/]/.test(raw) || /\.(mp4|webm|mov)(\?|$)/i.test(raw)) return out('file', raw);

  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    return out('link', null);
  }
  const host = u.hostname.replace(/^(www|m|web)\./, '');
  const path = u.pathname;

  if (host === 'facebook.com' || host === 'fb.watch') {
    // Facebook's embedded video player supports reels and video URLs.
    const ok = host === 'facebook.com' && /\/(reel|reels|videos|watch)\b/.test(path + u.search);
    return out('facebook', ok ? `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(raw)}&show_text=false&autoplay=true` : null);
  }
  if (host === 'tiktok.com' || host.endsWith('.tiktok.com')) {
    const id = path.match(/\/video\/(\d+)/)?.[1];
    return out('tiktok', id ? `https://www.tiktok.com/player/v1/${id}?autoplay=1&music_info=1&description=1&rel=0` : null);
  }
  if (host === 'youtube.com' || host === 'youtu.be' || host === 'youtube-nocookie.com') {
    const id =
      host === 'youtu.be' ? path.slice(1) : u.searchParams.get('v') ?? path.match(/\/(shorts|embed|live)\/([\w-]+)/)?.[2];
    return out('youtube', id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1` : null);
  }
  if (host === 'instagram.com') {
    const m = path.match(/\/(reel|reels|p|tv)\/([\w-]+)/);
    return out('instagram', m ? `https://www.instagram.com/${m[1] === 'reels' ? 'reel' : m[1]}/${m[2]}/embed` : null);
  }
  return out('link', null);
}

const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13l11-6.5z"/></svg>';

/**
 * Click-to-load video. Nothing from Facebook / TikTok / YouTube loads until
 * the visitor presses play, which keeps the page fast.
 */
/** context: what the video shows, used for the cover's alt text (no business names in showcases). */
export function videoFigure(v: VideoItem, index: number, context?: string): string {
  const parsed = parseVideo(v.url);
  const asLink = v.embeddable === false || videoPlayback[parsed.platform] === 'link';
  const p = asLink ? { ...parsed, embed: null } : parsed;
  const title = v.title || `Video ${index + 1}`;
  const external = p.platform !== 'file';
  const link = external
    ? `<a class="vid__link" href="${esc(v.url)}" target="_blank" rel="noopener">Watch on ${p.label} <span aria-hidden="true">↗</span></a>`
    : '';
  // No cover frame available: show the NextEye logo so the card doesn't look broken.
  const poster = v.poster
    ? `<img src="${esc(v.poster)}" alt="${esc(context ? `${context}: video ${index + 1} by NextEye Solutions` : title)}" loading="lazy" decoding="async" />`
    : '<img class="vid__brand" src="/logo-light-text.webp" alt="" width="440" height="155" loading="lazy" decoding="async" />';

  const face = p.embed
    ? `<button class="vid__face" type="button" data-embed="${esc(p.embed)}" data-kind="${p.platform === 'file' ? 'file' : 'frame'}" data-title="${esc(title)}" aria-label="Play ${esc(title)}">
        ${poster}<span class="vid__play">${PLAY}</span><span class="vid__src">${esc(p.label)}</span>
      </button>`
    : `<a class="vid__face vid__face--link" href="${esc(v.url)}" target="_blank" rel="noopener" aria-label="Watch ${esc(title)} on ${p.label}">
        ${poster}<span class="vid__play">${PLAY}</span><span class="vid__src">Opens on ${esc(p.label)}</span>
      </a>`;

  return `<figure class="vid vid--${v.orientation}">
    <div class="vid__frame">${face}</div>
    <figcaption><span>${esc(title)}</span>${link}</figcaption>
  </figure>`;
}

/** Swap a play button for the real player. */
export function activateVideo(btn: HTMLElement) {
  const src = btn.dataset.embed!;
  const title = btn.dataset.title || 'Video';
  const frame = btn.parentElement!;
  if (btn.dataset.kind === 'file') {
    const video = document.createElement('video');
    Object.assign(video, { src, controls: true, autoplay: true, playsInline: true });
    video.setAttribute('aria-label', title);
    frame.replaceChildren(video);
  } else {
    const iframe = document.createElement('iframe');
    Object.assign(iframe, { src, title, allowFullscreen: true });
    iframe.allow = 'autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share; fullscreen';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.replaceChildren(iframe);
  }
}
