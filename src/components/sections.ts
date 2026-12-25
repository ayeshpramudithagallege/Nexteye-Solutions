import { clients, designCategories, designs, grandOpenings, photoCategories, photoEvents, showcases } from '../data/portfolio';
import { activeServices } from '../data/services';
import { business, copy, socials, whatsappLink } from '../data/site';
import type { Service } from '../data/types';
import { art } from './art';
import { clientCard, clientCategoryName, designTile, emptyState, eventCard } from './cards';
import { videoFigure } from './media';
import type { ViewContent } from './viewer';
import { $, $$, esc, pad, plural } from './utils';

const BOLT = '<svg class="i-bolt" aria-hidden="true"><use href="#bolt"/></svg>';
const THEMES = ['ink', 'red', 'paper', 'graphite'];

/* Every client and event that can be opened in the project view, by id. */
const photoLabel = (id?: string) => photoCategories.find((c) => c.id === id)?.label ?? 'Photography';
export function findView(id: string): ViewContent | null {
  const c = clients.find((x) => x.id === id);
  if (c)
    return {
      id,
      kicker: clientCategoryName(c.category),
      title: c.name,
      meta: c.location,
      description: c.description,
      videos: c.videos,
      images: c.images ?? [],
      emptyLabel: `Videos for ${c.name}`,
    };
  const g = grandOpenings.find((x) => x.id === id);
  const p = photoEvents.find((x) => x.id === id);
  const e = g ?? p;
  if (e)
    return {
      id,
      kicker: g ? 'Grand Opening Coverage' : photoLabel(e.category),
      title: e.name,
      meta: e.date,
      description: e.description,
      videos: e.videos,
      images: e.images,
      cover: e.cover,
      photosUrl: e.photosUrl,
      emptyLabel: `Photos from ${e.name}`,
    };
  return null;
}

export function renderTicker() {
  const row = activeServices.map((s) => `<span>${esc(s.short)}</span><b>${BOLT}</b>`).join('');
  $('[data-ticker]').innerHTML = `<div class="ticker__row">${row}</div><div class="ticker__row" aria-hidden="true">${row}</div>`;
}

function serviceTags(s: Service): string[] {
  if (s.portfolio === 'photo-events') return photoCategories.map((c) => c.label.replace(' Photography', ''));
  if (s.portfolio === 'clients') return clients.filter((c) => c.category === s.clientCategory).map((c) => c.name);
  if (s.portfolio === 'design') return designCategories.filter((c) => designs.some((d) => d.category === c.id)).map((c) => c.label);
  // Categories only, never business names; a single category would just repeat the service name.
  if (s.portfolio === 'showcase') {
    const groups = showcases[s.id] ?? [];
    return groups.length > 1 ? groups.map((g) => g.label) : [];
  }
  return [];
}

export function renderServices() {
  const n = activeServices.length;
  $('[data-services-count]').textContent = String(n);
  $('[data-stack]').innerHTML = activeServices
    .map((s, i) => {
      const tags = serviceTags(s);
      return `<article class="card card--${THEMES[i % THEMES.length]}" style="--i:${i}">
        <div class="card__inner">
          <span class="card__ghost" aria-hidden="true">${pad(i + 1)}</span>
          <div class="card__meta"><span class="card__num">${pad(i + 1)} / ${pad(n)}</span><span class="label">${esc(s.short)}</span></div>
          <h3>${esc(s.name)}</h3>
          <p>${esc(s.description)}</p>
          <div class="card__foot">
            ${tags.length ? `<ul class="tags">${tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
            <a class="card__link" href="#portfolio" data-goto-tab="${esc(s.id)}">View work <span aria-hidden="true">→</span></a>
          </div>
          <div class="card__art" aria-hidden="true">${art(s.art)}</div>
        </div>
      </article>`;
    })
    .join('');
}

function chips(group: string, items: { id: string; label: string; count: number }[], total: number) {
  return `<div class="filters" role="group" aria-label="Filter" data-filters="${group}">
    <button type="button" class="filter is-on" data-filter="all" aria-pressed="true">All <small>${total}</small></button>
    ${items.map((c) => `<button type="button" class="filter" data-filter="${c.id}" aria-pressed="false">${esc(c.label)} <small>${c.count}</small></button>`).join('')}
  </div>`;
}

function panelContent(s: Service): string {
  switch (s.portfolio) {
    case 'events':
      return grandOpenings.length
        ? `<div class="pgrid">${grandOpenings.map((e, i) => eventCard(e, i, 'Grand opening')).join('')}</div>`
        : emptyState('Grand opening events');
    case 'photo-events': {
      const items = photoCategories.map((c) => ({ ...c, count: photoEvents.filter((e) => e.category === c.id).length }));
      return `${chips('photo', items, photoEvents.length)}
        <div class="pgrid" data-filter-grid="photo">${photoEvents.map((e, i) => eventCard(e, i, photoLabel(e.category))).join('')}</div>
        <div data-filter-empty="photo" ${photoEvents.length ? 'hidden' : ''}>${emptyState('Photo shoots')}</div>`;
    }
    case 'clients': {
      const list = clients.filter((c) => c.category === s.clientCategory);
      return list.length
        ? `<div class="pgrid">${list.map((c, i) => clientCard(c, i, 'grid')).join('')}</div>`
        : emptyState(`${s.name} projects`);
    }
    case 'showcase': {
      const groups = (showcases[s.id] ?? []).filter((g) => g.videos.length);
      if (!groups.length) return emptyState(`${s.name} videos`);
      return groups
        .map(
          (g) => `<section class="showcase" aria-labelledby="sc-${g.id}">
            <header class="showcase__head"><h3 id="sc-${g.id}">${esc(g.label)}</h3><span>${plural(g.videos.length, 'video')}</span></header>
            <div class="vgrid vgrid--v showcase__grid">${g.videos.map((v, i) => videoFigure(v, i)).join('')}</div>
          </section>`
        )
        .join('');
    }
    case 'design': {
      const used = designCategories
        .map((c) => ({ ...c, count: designs.filter((d) => d.category === c.id).length }))
        .filter((c) => c.count > 0);
      if (!designs.length) return emptyState('Graphic design samples');
      return `${chips('design', used, designs.length)}
        <div class="masonry" data-filter-grid="design">${designs
          .map((d, i) => designTile(d, i, designCategories.find((c) => c.id === d.category)?.label ?? 'Design'))
          .join('')}</div>`;
    }
  }
}

function serviceCount(s: Service): number {
  if (s.portfolio === 'events') return grandOpenings.length;
  if (s.portfolio === 'photo-events') return photoEvents.length;
  if (s.portfolio === 'design') return designs.length;
  if (s.portfolio === 'showcase') return (showcases[s.id] ?? []).reduce((n, g) => n + g.videos.length, 0);
  return clients.filter((c) => c.category === s.clientCategory).length;
}

export function renderPortfolio() {
  $('[data-tabs]').innerHTML = activeServices
    .map(
      (s, i) => `<button type="button" role="tab" class="tab" id="tab-${s.id}" aria-controls="panel-${s.id}"
        aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-tab="${s.id}">${esc(s.short)} <small>${serviceCount(s)}</small></button>`
    )
    .join('');
  $('[data-panels]').innerHTML = activeServices
    .map(
      (s, i) => `<div role="tabpanel" class="panel" id="panel-${s.id}" aria-labelledby="tab-${s.id}" ${i === 0 ? '' : 'hidden'}>
        <p class="panel__intro">${esc(s.description)}</p>${panelContent(s)}</div>`
    )
    .join('');
}

/** Tabs (with arrow-key support) and filter chips inside the portfolio. */
export function initPortfolio(onSelect?: () => void) {
  const tabs = $$('[data-tab]');
  const select = (id: string, focus = false) => {
    tabs.forEach((t) => {
      const on = t.dataset.tab === id;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
      if (on) t.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
    $$('[role="tabpanel"]').forEach((p) => (p.hidden = p.id !== `panel-${id}`));
    onSelect?.();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t.dataset.tab!));
    t.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) select(tabs[(i + d + tabs.length) % tabs.length].dataset.tab!, true);
    });
  });

  $$('[data-filters]').forEach((group) => {
    const name = group.dataset.filters!;
    const grid = $(`[data-filter-grid="${name}"]`);
    const empty = document.querySelector<HTMLElement>(`[data-filter-empty="${name}"]`);
    group.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-filter]');
      if (!b) return;
      const f = b.dataset.filter!;
      $$('[data-filter]', group).forEach((x) => {
        x.classList.toggle('is-on', x === b);
        x.setAttribute('aria-pressed', String(x === b));
      });
      let shown = 0;
      $$<HTMLElement>('[data-cat]', grid).forEach((card) => {
        const on = f === 'all' || card.dataset.cat === f;
        card.hidden = !on;
        if (on) shown++;
      });
      if (empty) empty.hidden = shown > 0;
    });
  });
  return select;
}

export function renderAbout() {
  $('[data-words]').textContent = copy.aboutText;
  const count = $('[data-count-clients]');
  count.dataset.count = String(business.clientCount);
  count.dataset.suffix = '+';
  $('[data-established]').textContent = String(business.established);
  $('[data-location-short]').textContent = business.locationShort;
}

export function renderProcess() {
  $('[data-steps]').innerHTML = copy.process
    .map(
      (p, i) => `<li class="step"><span class="step__dot" aria-hidden="true"></span>
        <span class="step__num">Step ${pad(i + 1)}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></li>`
    )
    .join('');
}

const socialIcon: Record<string, string> = {
  tiktok: '<path d="M16.6 5.8a4.3 4.3 0 0 1-1-2.8h-3.1v12.4a2.6 2.6 0 1 1-1.8-2.5V9.7a5.7 5.7 0 1 0 4.9 5.6V9a7.3 7.3 0 0 0 4.3 1.4V7.3a4.3 4.3 0 0 1-3.3-1.5z"/>',
  facebook: '<path d="M14 8V6.3c0-.8.2-1.3 1.4-1.3H17V2.2A21 21 0 0 0 14.6 2C12.2 2 10.6 3.5 10.6 6.1V8H8v3.2h2.6V22H14V11.2h2.6L17 8z"/>',
  instagram: '<path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM17 6a1.1 1.1 0 1 0 0 2.2A1.1 1.1 0 0 0 17 6zM12 2c-2.7 0-3 0-4.1.1C4 2.3 2.3 4 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.2 3.9 1.9 5.6 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c3.9-.2 5.6-1.9 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1C21.7 4 20 2.3 16.1 2.1 15 2 14.7 2 12 2z"/>',
  youtube: '<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z"/>',
  linkedin: '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z"/>',
};

export function renderContact() {
  const live = socials.filter((s) => s.url);
  const socialLinks = live
    .map((s) => `<a class="social" href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.label)}"><svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor">${socialIcon[s.id]}</g></svg><span>${esc(s.label)}</span></a>`)
    .join('');

  $('[data-contact-details]').innerHTML = `
    <div><dt>WhatsApp</dt><dd><a href="${whatsappLink()}" target="_blank" rel="noopener">${esc(business.phoneDisplay)}</a></dd></div>
    <div><dt>Call</dt><dd><a href="tel:${business.phoneIntl}">${esc(business.phoneDisplay)}</a></dd></div>
    <div><dt>Email</dt><dd><a href="mailto:${business.email}">${esc(business.email)}</a></dd></div>
    <div><dt>Based in</dt><dd>${business.mapsUrl ? `<a href="${esc(business.mapsUrl)}" target="_blank" rel="noopener">${esc(business.address || business.location)}</a>` : esc(business.address || business.location)}</dd></div>
    ${business.hours ? `<div><dt>Open</dt><dd>${esc(business.hours)}</dd></div>` : ''}
    ${business.owner.name ? `<div><dt>${esc(business.owner.role)}</dt><dd>${esc(business.owner.name)}</dd></div>` : ''}
    ${live.length ? `<div><dt>Follow</dt><dd class="socials">${socialLinks}</dd></div>` : ''}`;

  $('[data-chips]').innerHTML = activeServices
    .map((s) => `<label><input type="checkbox" name="svc" value="${esc(s.name)}" /><span>${esc(s.short)}</span></label>`)
    .join('');
  $('[data-footer-socials]').innerHTML = socialLinks;
  $$('[data-whatsapp]').forEach((a) => ((a as HTMLAnchorElement).href = whatsappLink()));
}

/** The enquiry form has no backend: it opens WhatsApp or email with the details filled in. */
export function initForm() {
  const form = $<HTMLFormElement>('[data-form]');
  const status = $('[data-status]');
  const build = () => {
    const fd = new FormData(form);
    const svcs = fd.getAll('svc').join(', ');
    const lines = [
      `Hi ${business.name}, I'd like to enquire about a project.`,
      `Name: ${String(fd.get('name') ?? '').trim()}`,
      svcs && `Services: ${svcs}`,
      String(fd.get('date') ?? '').trim() && `Date / location: ${String(fd.get('date')).trim()}`,
      String(fd.get('msg') ?? '').trim() && `Details: ${String(fd.get('msg')).trim()}`,
    ].filter(Boolean);
    return lines.join('\n');
  };
  const valid = () => {
    const name = form.elements.namedItem('name') as HTMLInputElement;
    const ok = name.value.trim() !== '';
    name.setAttribute('aria-invalid', String(!ok));
    status.textContent = ok ? '' : 'Please add your name.';
    if (!ok) name.focus();
    return ok;
  };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!valid()) return;
    window.open(whatsappLink(build()), '_blank', 'noopener');
    status.textContent = 'WhatsApp opened with your message. Press send there to reach us.';
  });
  $('[data-mail]').addEventListener('click', (e) => {
    e.preventDefault();
    if (!valid()) return;
    location.href = `mailto:${business.email}?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(build())}`;
  });
}
