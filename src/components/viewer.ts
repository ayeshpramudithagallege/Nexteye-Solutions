import type { ImageItem, VideoItem } from '../data/types';
import { emptyState, img } from './cards';
import { activateVideo, videoFigure } from './media';
import { $, esc, plural } from './utils';

export interface ViewContent {
  id: string;
  kicker: string;
  title: string;
  meta?: string;
  description?: string;
  videos: VideoItem[];
  images: ImageItem[];
  cover?: ImageItem;
  /** Facebook post or album with the photos: shown as a link, opens on Facebook. */
  photosUrl?: string;
  /** e.g. "Videos for Chill Cafe" for the empty state */
  emptyLabel: string;
}

interface Hooks {
  onOpen?: () => void;
  onClose?: () => void;
}
let hooks: Hooks = {};
export const setViewerHooks = (h: Hooks) => (hooks = h);

/* ------------------------------------------------------------------ */
/* Project view: an event's videos and photos                          */
/* ------------------------------------------------------------------ */
const view = document.createElement('dialog');
view.className = 'viewer';
view.setAttribute('aria-labelledby', 'viewer-title');
view.innerHTML = `<div class="viewer__panel" data-lenis-prevent>
  <button class="viewer__close" type="button" data-close aria-label="Close">×</button>
  <div class="viewer__body"></div>
</div>`;
document.body.append(view);
const body = $('.viewer__body', view);
let current: ViewContent | null = null;

export function openView(c: ViewContent) {
  current = c;
  const vertical = c.videos.filter((v) => v.orientation === 'vertical');
  const horizontal = c.videos.filter((v) => v.orientation === 'horizontal');
  const videoBlock = (list: VideoItem[], cls: string) =>
    list.length ? `<div class="vgrid ${cls}">${list.map((v, i) => videoFigure(v, i, c.title)).join('')}</div>` : '';

  // Photos that live on Facebook: the cover links to the post.
  const album = c.photosUrl && !c.videos.length && !c.images.length && c.cover;
  const hasMedia = c.videos.length + c.images.length > 0 || !!c.photosUrl;
  // A few vertical reels (or one album cover) and no photos: text beside media, fits one screen.
  const split = !c.images.length && !horizontal.length && ((vertical.length > 0 && vertical.length <= 3) || !!album);
  body.classList.toggle('viewer__body--split', split);
  body.style.setProperty('--n', String(vertical.length));
  body.innerHTML = `
    <header class="viewer__head">
      <p class="label">${esc(c.kicker)}</p>
      <h2 id="viewer-title">${esc(c.title)}</h2>
      ${c.meta ? `<p class="viewer__meta">${esc(c.meta)}</p>` : ''}
      ${c.description ? `<p class="viewer__desc">${esc(c.description)}</p>` : ''}
      ${c.photosUrl ? `<a class="btn btn--ghost viewer__fb" href="${esc(c.photosUrl)}" target="_blank" rel="noopener">View photos on Facebook <span aria-hidden="true">↗</span></a>` : ''}
    </header>
    ${
      album
        ? `<section class="viewer__sec"><a class="album" href="${esc(c.photosUrl!)}" target="_blank" rel="noopener" aria-label="View ${esc(c.title)} photos on Facebook">
            ${img(album)}<span class="vid__src">Opens on Facebook</span></a></section>`
        : ''
    }
    ${
      c.videos.length
        ? `<section class="viewer__sec"><h3 class="label">${plural(c.videos.length, 'video')}</h3>
            ${videoBlock(horizontal, 'vgrid--h')}${videoBlock(vertical, 'vgrid--v')}</section>`
        : ''
    }
    ${
      c.images.length
        ? `<section class="viewer__sec"><h3 class="label">${plural(c.images.length, 'photo')}</h3>
            <div class="gallery">${c.images
              .map((im, i) => `<button type="button" class="gallery__item" data-photo="${i}" aria-label="Open photo ${i + 1}">${img(im, { thumb: true })}</button>`)
              .join('')}</div></section>`
        : ''
    }
    ${hasMedia ? '' : emptyState(c.emptyLabel)}`;
  if (!view.open) {
    view.showModal();
    hooks.onOpen?.();
  }
  view.scrollTop = 0;
  $('.viewer__panel', view).scrollTop = 0;
}

function closeView() {
  if (!view.open) return;
  view.close();
}
view.addEventListener('close', () => {
  body.innerHTML = ''; // stops any playing video
  current = null;
  hooks.onClose?.();
});
view.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  if (t === view || t.closest('[data-close]')) return closeView();
  const play = t.closest<HTMLElement>('button[data-embed]');
  if (play) return activateVideo(play);
  const photo = t.closest<HTMLElement>('[data-photo]');
  if (photo && current) openLightbox(current.images, Number(photo.dataset.photo));
});

/* ------------------------------------------------------------------ */
/* Lightbox: full-size photo with keyboard and swipe navigation        */
/* ------------------------------------------------------------------ */
const lb = document.createElement('dialog');
lb.className = 'lightbox';
lb.setAttribute('aria-label', 'Photo viewer');
lb.innerHTML = `
  <figure class="lightbox__fig"><img alt="" /><figcaption></figcaption></figure>
  <button class="lightbox__btn lightbox__prev" type="button" aria-label="Previous photo">‹</button>
  <button class="lightbox__btn lightbox__next" type="button" aria-label="Next photo">›</button>
  <button class="viewer__close" type="button" data-close aria-label="Close">×</button>
  <p class="lightbox__count" aria-live="polite"></p>`;
document.body.append(lb);
const lbImg = $<HTMLImageElement>('img', lb);
const lbCap = $('figcaption', lb);
const lbCount = $('.lightbox__count', lb);
let lbList: ImageItem[] = [];
let lbIndex = 0;

function showPhoto(i: number) {
  lbIndex = (i + lbList.length) % lbList.length;
  const p = lbList[lbIndex];
  lbImg.src = p.src;
  lbImg.alt = p.alt;
  lbCap.textContent = p.alt;
  lbCount.textContent = `${lbIndex + 1} / ${lbList.length}`;
  // warm the next image
  const next = lbList[(lbIndex + 1) % lbList.length];
  if (next) new Image().src = next.src;
  lb.classList.toggle('is-single', lbList.length < 2);
}

export function openLightbox(list: ImageItem[], i: number) {
  lbList = list;
  showPhoto(i);
  if (!lb.open) {
    lb.showModal();
    if (!view.open) hooks.onOpen?.();
  }
}
lb.addEventListener('close', () => !view.open && hooks.onClose?.());
lb.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  if (t.closest('.lightbox__prev')) return showPhoto(lbIndex - 1);
  if (t.closest('.lightbox__next')) return showPhoto(lbIndex + 1);
  if (t === lb || t.closest('[data-close]') || t.classList.contains('lightbox__fig')) lb.close();
});
lb.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') showPhoto(lbIndex - 1);
  if (e.key === 'ArrowRight') showPhoto(lbIndex + 1);
});
let sx = 0;
lb.addEventListener('pointerdown', (e) => (sx = e.clientX));
lb.addEventListener('pointerup', (e) => {
  const dx = e.clientX - sx;
  if (Math.abs(dx) > 50 && lbList.length > 1) showPhoto(lbIndex + (dx < 0 ? 1 : -1));
});
