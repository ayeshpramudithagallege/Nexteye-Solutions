import { socials } from '../data/site';
import type { DesignItem, EventItem, ImageItem, WebsiteItem } from '../data/types';
import { esc, initials, plural } from './utils';

const CORNERS = '<i class="corner tl"></i><i class="corner tr"></i><i class="corner bl"></i><i class="corner br"></i>';

export function img(i: ImageItem, opts: { thumb?: boolean; cls?: string; sizes?: string } = {}) {
  const src = opts.thumb && i.thumb ? i.thumb : i.src;
  const dims = i.width && i.height ? ` width="${i.width}" height="${i.height}"` : '';
  return `<img${opts.cls ? ` class="${opts.cls}"` : ''} src="${esc(src)}" alt="${esc(i.alt)}"${dims} loading="lazy" decoding="async" />`;
}

/** Branded name tile used until a real cover photo is added. Not portfolio work. */
const monogram = (name: string) =>
  `<span class="tile" aria-hidden="true"><span class="tile__mono">${esc(initials(name))}</span><span class="tile__ring"></span></span>`;

function mediaSummary(images: number, videos: number) {
  const parts = [];
  if (videos) parts.push(plural(videos, 'video'));
  if (images) parts.push(plural(images, 'photo'));
  return parts.join(' · ');
}

/** Event card: grand openings and photo shoots. */
export function eventCard(e: EventItem, i: number, kicker: string) {
  const summary = mediaSummary(e.images.length, e.videos.length) || (e.photosUrl ? 'Photos on Facebook' : '');
  return `<button type="button" class="project project--grid project--event" style="--pi:${i}" data-view="${esc(e.id)}"${e.category ? ` data-cat="${e.category}"` : ''}>
    <span class="project__media">
      ${e.cover ? img(e.cover, { thumb: true }) : e.images[0] ? img(e.images[0], { thumb: true }) : monogram(e.name)}
      <span class="project__tag">${esc(kicker)}</span>
      ${summary ? `<span class="project__count">${esc(summary)}</span>` : ''}
      ${CORNERS}
    </span>
    <span class="project__body">
      <span>
        <span class="project__title">${esc(e.name)}</span>
        ${e.date ? `<span class="project__meta">${esc(e.date)}</span>` : ''}
        ${e.description ? `<span class="project__desc">${esc(e.description)}</span>` : ''}
      </span>
    </span>
  </button>`;
}

export function designTile(d: DesignItem, i: number, categoryLabel: string) {
  return `<button type="button" class="design" data-design="${i}" data-cat="${d.category}" aria-label="Open ${esc(d.title ?? categoryLabel)}">
    ${img(d.image, { thumb: true })}
    <span class="design__cap"><span>${esc(d.title ?? categoryLabel)}</span>${d.client ? `<small>${esc(d.client)}</small>` : ''}</span>
  </button>`;
}

/** Website card: the home page in a browser frame, linking to the live site. */
export function websiteCard(w: WebsiteItem, i: number) {
  return `<a class="site" style="--pi:${i}" href="${esc(w.url)}" target="_blank" rel="noopener" aria-label="Visit ${esc(w.domain)} (opens in a new tab)">
    <span class="site__frame">
      <span class="site__bar" aria-hidden="true"><i></i><i></i><i></i><span>${esc(w.domain)}</span></span>
      <span class="site__shot">${img(w.image, { thumb: true })}</span>
    </span>
    <span class="site__body">
      <span><span class="site__domain">${esc(w.domain.replace(/^www\./, ''))}</span>${w.note ? `<span class="site__note">${esc(w.note)}</span>` : ''}</span>
      <span class="site__go">Visit website <span aria-hidden="true">↗</span></span>
    </span>
  </a>`;
}

/** Honest empty state for categories without published work yet. */
export function emptyState(what: string) {
  const tiktok = socials.find((s) => s.id === 'tiktok' && s.url);
  return `<div class="empty">
    <span class="empty__icon" aria-hidden="true"></span>
    <p><strong>${esc(what)} are being added.</strong></p>
    ${tiktok ? `<p>Meanwhile, see our latest work on <a href="${esc(tiktok.url)}" target="_blank" rel="noopener">TikTok ↗</a></p>` : ''}
  </div>`;
}
