import { services } from '../data/services';
import { socials } from '../data/site';
import type { Client, ClientCategoryId, DesignItem, EventItem, ImageItem } from '../data/types';
import { esc, initials, pad, plural } from './utils';

export const clientCategoryName = (c: ClientCategoryId) =>
  services.find((s) => s.clientCategory === c)?.name ?? '';
export const clientCategoryShort = (c: ClientCategoryId) =>
  services.find((s) => s.clientCategory === c)?.short ?? '';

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

/** Client card: used in the featured carousel and in portfolio grids. */
export function clientCard(c: Client, i: number, variant: 'feature' | 'grid' = 'feature') {
  const imgs = c.images?.length ?? 0;
  const summary = mediaSummary(imgs, c.videos.length);
  return `<button type="button" class="project project--${variant} cat--${c.category}" style="--pi:${i}" data-view="${esc(c.id)}">
    <span class="project__media">
      ${c.cover ? img(c.cover, { thumb: true }) : monogram(c.name)}
      <span class="project__tag">${esc(clientCategoryShort(c.category))}</span>
      ${summary ? `<span class="project__count">${esc(summary)}</span>` : '<span class="project__soon">Work coming soon</span>'}
      ${CORNERS}
    </span>
    <span class="project__body">
      <span><span class="project__title">${esc(c.name)}</span><span class="project__meta">${esc(c.location ?? clientCategoryName(c.category))}</span></span>
      <span class="project__idx">${pad(i + 1)}</span>
    </span>
  </button>`;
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

/** Honest empty state for categories without published work yet. */
export function emptyState(what: string) {
  const tiktok = socials.find((s) => s.id === 'tiktok' && s.url);
  return `<div class="empty">
    <span class="empty__icon" aria-hidden="true"></span>
    <p><strong>${esc(what)} are being added.</strong></p>
    ${tiktok ? `<p>Meanwhile, see our latest work on <a href="${esc(tiktok.url)}" target="_blank" rel="noopener">TikTok ↗</a></p>` : ''}
  </div>`;
}
