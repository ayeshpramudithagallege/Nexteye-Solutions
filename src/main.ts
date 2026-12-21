import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import './fonts.css';
import './style.css';
import { designs } from './data/portfolio';
import { copy } from './data/site';
import {
  featuredClients,
  findView,
  initForm,
  initPortfolio,
  renderAbout,
  renderContact,
  renderFeatured,
  renderPortfolio,
  renderProcess,
  renderServices,
  renderTicker,
} from './components/sections';
import { $, $$, clamp, pad } from './components/utils';
import { openLightbox, openView, setViewerHooks } from './components/viewer';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const desktop = matchMedia('(min-width: 901px)');

document.documentElement.classList.add('is-loading');
$('[data-year]').textContent = String(new Date().getFullYear());

/* ---------------- Content from src/data ---------------- */
$('[data-hero-lede]').textContent = copy.heroLede;
renderTicker();
renderAbout();
renderServices();
renderFeatured();
renderPortfolio();
renderProcess();
renderContact();
initForm();

/* ---------------- Iris detail ---------------- */
{
  let d = '';
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const r1 = 66 + (i % 3) * 4, r2 = 140 - (i % 5) * 6;
    d += `M${300 + Math.cos(a) * r1} ${300 + Math.sin(a) * r1}L${300 + Math.cos(a) * r2} ${300 + Math.sin(a) * r2}`;
  }
  $('.iris-lines').innerHTML = `<path d="${d}" stroke-width="1.2"/>`;
}

/* ---------------- Aperture blades ---------------- */
const bladeGroup = $('[data-blades]');
bladeGroup.innerHTML = Array.from({ length: 6 }, () => '<path d="M-320 0H320V-340H-320Z"/>').join('');
const blades = $$<SVGPathElement>('path', bladeGroup);
const fstop = $('[data-fstop]');
const openLbl = $('[data-open]');
function setAperture(o: number) {
  const d = 6 + o * 150, twist = 18 + o * 26;
  blades.forEach((b, i) => b.setAttribute('transform', `translate(250 250) rotate(${i * 60 + twist}) translate(0 ${-d})`));
  const f = [16, 11, 8, 5.6, 4, 2.8, 2, 1.4][Math.min(7, Math.floor(o * 8))];
  fstop.textContent = `f/${f}`;
  openLbl.textContent = o < 0.05 ? 'CLOSED' : o > 0.95 ? 'WIDE OPEN' : 'OPENING';
}
setAperture(reduce ? 1 : 0);

/* ---------------- About: words light up ---------------- */
const words = (() => {
  const el = $('[data-words]');
  const hl = new Set(copy.aboutHighlight.map((w) => w.toLowerCase()));
  const clean = (w: string) => w.toLowerCase().replace(/[^\p{L}\p{N}-]/gu, '');
  const list = (el.textContent ?? '').trim().split(/\s+/);
  // highlight the phrase only where all its words appear in sequence
  const n = copy.aboutHighlight.length;
  const marked = new Set<number>();
  list.forEach((_, i) => {
    if (list.slice(i, i + n).map(clean).join(' ') === copy.aboutHighlight.join(' ').toLowerCase())
      for (let k = 0; k < n; k++) marked.add(i + k);
  });
  el.innerHTML = list.map((w, i) => `<span class="w${marked.has(i) && hl.has(clean(w)) ? ' hl' : ''}">${w}</span>`).join(' ');
  return $$('.w', el);
})();

/* ---------------- Reveal on view ---------------- */
$$('.section-head > .label, .step, .contact__grid > *, .manifesto__foot > div, .tabs, .panels').forEach((el, i) => {
  el.classList.add('reveal');
  el.style.setProperty('--d', `${(i % 4) * 0.08}s`);
});
const once = (cls: string, opts: IntersectionObserverInit) => {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add(cls), io.unobserve(e.target))),
    opts
  );
  return io;
};
const io = once('in', { rootMargin: '0px 0px -10% 0px' });
$$('.reveal').forEach((el) => io.observe(el));

/* ---------------- Counters ---------------- */
const countIO = new IntersectionObserver((entries) =>
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    countIO.unobserve(e.target);
    const el = e.target as HTMLElement, to = Number(el.dataset.count), suf = el.dataset.suffix ?? '';
    if (reduce) return void (el.textContent = to + suf);
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = clamp((t - t0) / 1400);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 4))) + suf;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  })
);
$$('[data-count]').forEach((el) => countIO.observe(el));

/* ---------------- Smooth scrolling ---------------- */
const lenis = reduce ? null : new Lenis({ lerp: 0.1, wheelMultiplier: 0.9, anchors: { offset: 0 } });
const scrollToEl = (el: HTMLElement) => (lenis ? lenis.scrollTo(el, { offset: 0 }) : el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }));

/* ---------------- Nav ---------------- */
const nav = $('[data-nav]');
const burger = $('[data-burger]');
const menu = $('[data-menu]');
const lockScroll = (on: boolean) => {
  document.body.style.overflow = on ? 'hidden' : '';
  if (lenis) on ? lenis.stop() : lenis.start();
};
const setMenu = (open: boolean) => {
  burger.setAttribute('aria-expanded', String(open));
  menu.hidden = !open;
  lockScroll(open);
};
burger.addEventListener('click', () => setMenu(menu.hidden === true));
$$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));

const themeIO = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && (nav.dataset.on = (e.target as HTMLElement).dataset.theme)),
  { rootMargin: '-32px 0px -96% 0px' }
);
$$('[data-theme]').forEach((s) => themeIO.observe(s));

const visible = new Set<Element>();
const visIO = new IntersectionObserver((entries) =>
  entries.forEach((e) => {
    if (e.isIntersecting) visible.add(e.target);
    else visible.delete(e.target);
    if (e.target.classList.contains('hero')) e.target.classList.toggle('is-off', !e.isIntersecting);
  })
);

/* ---------------- Project view, deep links, lightbox ---------------- */
setViewerHooks({
  onOpen: () => lockScroll(true),
  onClose: () => {
    lockScroll(false);
    if (location.hash.startsWith('#view/')) history.replaceState(null, '', location.pathname + location.search);
  },
});
function showView(id: string) {
  const v = findView(id);
  if (!v) return;
  openView(v);
  history.replaceState(null, '', `#view/${id}`);
}
document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  const card = t.closest<HTMLElement>('[data-view]');
  if (card) return showView(card.dataset.view!);
  const design = t.closest<HTMLElement>('[data-design]');
  if (design) {
    // only the designs visible under the current filter
    const grid = design.parentElement!;
    const shown = $$<HTMLElement>('[data-design]', grid).filter((d) => !d.hidden);
    const list = shown.map((d) => designs[Number(d.dataset.design)].image);
    return openLightbox(list, shown.indexOf(design));
  }
});
if (location.hash.startsWith('#view/')) showView(decodeURIComponent(location.hash.slice(6)));

/* ---------------- Portfolio tabs ---------------- */
const selectTab = initPortfolio(() => requestAnimationFrame(measure));
$$('[data-goto-tab]').forEach((a) =>
  a.addEventListener('click', (e) => {
    e.preventDefault();
    selectTab(a.dataset.gotoTab!);
    scrollToEl($('#portfolio'));
  })
);

/* ---------------- Motion layer ---------------- */
function splitWords(el: HTMLElement) {
  let i = 0;
  const walk = (node: Node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        (n.textContent ?? '').split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) return void frag.append(' ');
          const w = document.createElement('span');
          w.className = 'wm';
          const inner = document.createElement('span');
          inner.style.setProperty('--wi', String(i++));
          inner.textContent = part;
          w.append(inner);
          frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n instanceof Element && n.tagName !== 'BR' && n.tagName !== 'svg') walk(n);
    });
  };
  walk(el);
  el.classList.add('split');
}
const splitIO = once('in', { rootMargin: '0px 0px -12% 0px' });
$$('.section-head h2, .work__head h2, .contact h2, .card h3, .step h3').forEach((h) => {
  splitWords(h);
  splitIO.observe(h);
});

$$('.card__art').forEach((artEl) => {
  let k = 0;
  artEl.querySelectorAll<SVGElement>('path, rect, circle, line, ellipse').forEach((sh) => {
    if (sh.getAttribute('stroke-dasharray')) return;
    sh.setAttribute('pathLength', '1');
    sh.style.setProperty('--k', String(k++));
  });
});
const cardIO = once('in', { threshold: 0.3 });
$$('.card').forEach((c) => cardIO.observe(c));
// threshold 0 + margin: these sections can be many screens tall, so a ratio threshold may never be reached
const workIO = once('in', { rootMargin: '0px 0px -35% 0px' });
$$('[data-hscroll], .panels').forEach((el) => workIO.observe(el));

if (!reduce && matchMedia('(pointer: fine)').matches) {
  $$('.btn').forEach((b) => {
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      b.style.setProperty('--mx', `${((e.clientX - r.left) / r.width - 0.5) * 12}px`);
      b.style.setProperty('--my', `${((e.clientY - r.top) / r.height - 0.5) * 10}px`);
    });
    b.addEventListener('pointerleave', () => {
      b.style.setProperty('--mx', '0px');
      b.style.setProperty('--my', '0px');
    });
  });
}

/* ---------------- Scroll engine ---------------- */
const progress = $('.progress');
const hero = $('.hero');
const heroContent = $('[data-hero-content]');
const eye = $('[data-eye]');
const iris = $('[data-iris]');
const coords = $('[data-coords]');
const timecode = $('[data-timecode]');
const ticker = $('[data-ticker]');
const manifesto = $('[data-manifesto]');
const cards = $$('.card');
const work = $('[data-hscroll]');
const track = $('[data-track]');
const workBar = $('[data-work-bar]');
const workIdx = $('[data-work-index]');
const steps = $('[data-steps]');
const stepEls = $$('.step');
const contactBig = $('.contact__big');
const tickerSec = $('.ticker');
const services = $('.services');
const projectEls = $$('.project', track);
const total = featuredClients.length;
let projCenters: number[] = [];
const contact = $('#contact');
const fab = $('.wa-fab');
[hero, tickerSec, manifesto, services, work, steps, contactBig, contact].forEach((el) => visIO.observe(el));

let vh = innerHeight, vw = innerWidth, maxX = 0, pinned = false;
function measure() {
  vh = innerHeight;
  vw = innerWidth;
  pinned = desktop.matches && innerHeight >= 600 && !reduce;
  work.classList.toggle('is-native', !pinned);
  if (pinned) {
    track.style.transform = '';
    maxX = Math.max(0, track.scrollWidth - vw);
    work.style.setProperty('--h', `${vh + maxX}px`);
    projCenters = projectEls.map((el) => el.offsetLeft + el.offsetWidth / 2);
  } else {
    work.style.removeProperty('--h');
  }
}

let mouseX = 0, mouseY = 0, irisX = 0, irisY = 0;
addEventListener('pointermove', (e) => {
  mouseX = e.clientX / vw - 0.5;
  mouseY = e.clientY / vh - 0.5;
});

let lastY = scrollY, tickerX = 0, velocity = 0, lastLit = -1;
const t0 = performance.now();
const drawState = new WeakMap<HTMLElement, string>();

function frame(now: number) {
  lenis?.raf(now);
  const y = scrollY;
  const dy = y - lastY;
  lastY = y;
  velocity += (dy - velocity) * 0.1;

  const docH = document.documentElement.scrollHeight - vh;
  progress.style.setProperty('--p', String(docH > 0 ? y / docH : 0));
  nav.classList.toggle('is-scrolled', y > 40);
  nav.classList.toggle('is-hidden', y > vh && velocity > 2 && menu.hidden === true);

  if (visible.has(hero)) {
    const hp = clamp(y / vh);
    irisX += (mouseX * 70 - irisX) * 0.08;
    irisY += (mouseY * 70 - irisY) * 0.08;
    if (!reduce) {
      iris.setAttribute('transform', `translate(${irisX.toFixed(2)} ${irisY.toFixed(2)})`);
      const e = hp * hp;
      heroContent.style.transform = `translate3d(0, ${hp * -14}vh, 0)`;
      heroContent.style.opacity = clamp(1 - hp * 1.9).toFixed(3);
      eye.style.transform = `translate3d(${hp * -12}vw, ${hp * 8}vh, 0) scale(${1 + e * 0.4}) rotate(${hp * 18}deg)`;
    }
    const t = (now - t0) / 1000;
    const f = Math.floor((t * 25) % 25);
    const s = Math.floor(t) % 60, m = Math.floor(t / 60) % 60;
    timecode.textContent = `00:${pad(m)}:${pad(s)}:${pad(f)}`;
    coords.textContent = `X ${String(Math.round((mouseX + 0.5) * 999)).padStart(3, '0')} · Y ${String(Math.round((mouseY + 0.5) * 999)).padStart(3, '0')}`;
  }

  if (!reduce && visible.has(tickerSec)) {
    const rowW = (ticker.firstElementChild as HTMLElement).offsetWidth;
    tickerX -= 0.6 + Math.abs(velocity) * 0.25;
    if (-tickerX >= rowW) tickerX += rowW;
    ticker.style.transform = `translate3d(${tickerX}px,0,0)`;
  }

  if (!reduce && visible.has(manifesto)) {
    const r = manifesto.getBoundingClientRect();
    const mp = clamp((-r.top + vh * 0.35) / (r.height - vh * 0.6));
    setAperture(clamp((mp - 0.05) / 0.85));
    const lit = Math.floor(mp * (words.length + 1)) - 1;
    if (lit !== lastLit) {
      words.forEach((w, i) => w.classList.toggle('on', i <= lit));
      lastLit = lit;
    }
  }

  if (!reduce && visible.has(services)) {
    for (const c of cards) {
      const d = clamp((vh * 0.95 - c.getBoundingClientRect().top) / (vh * 0.6)).toFixed(3);
      if (drawState.get(c) !== d) {
        drawState.set(c, d);
        c.style.setProperty('--draw', d);
      }
    }
    for (let i = 0; i < cards.length - 1; i++) {
      const next = cards[i + 1].getBoundingClientRect().top;
      const k = clamp(1 - (next - vh * 0.12) / (vh * 0.75));
      const inner = cards[i].firstElementChild as HTMLElement;
      inner.style.setProperty('--s', (1 - k * 0.06).toFixed(4));
      inner.style.setProperty('--dim', (k * 0.45).toFixed(3));
    }
  }

  if (pinned && visible.has(work)) {
    const r = work.getBoundingClientRect();
    const wp = clamp(-r.top / (r.height - vh));
    const x = -wp * maxX;
    track.style.transform = `translate3d(${x}px,0,0)`;
    const focal = vw * 0.5;
    projectEls.forEach((el, i) => {
      const k = clamp(Math.abs(projCenters[i] + x - focal) / (vw * 0.55));
      el.style.setProperty('--fs', (1 - k * 0.08).toFixed(3));
      el.style.setProperty('--fo', (1 - k * 0.55).toFixed(3));
    });
    workBar.style.setProperty('--wp', String(wp));
    workIdx.textContent = pad(Math.min(total, 1 + Math.floor(wp * total)));
  }

  if (visible.has(steps)) {
    const r = steps.getBoundingClientRect();
    const sp = clamp((vh * 0.75 - r.top) / (r.height + vh * 0.2));
    steps.style.setProperty('--sp', reduce ? '1' : sp.toFixed(3));
    stepEls.forEach((s, i) => s.classList.toggle('on', sp >= i / stepEls.length + 0.02 || reduce));
  }

  if (!reduce && visible.has(contactBig)) {
    const r = contactBig.getBoundingClientRect();
    contactBig.style.setProperty('--cx', `${clamp(r.top / vh, 0, 1) * 6}vw`);
  }

  // the contact section has its own WhatsApp button
  fab.classList.toggle('is-away', visible.has(contact));

  requestAnimationFrame(frame);
}

track.addEventListener(
  'scroll',
  () => {
    if (pinned) return;
    const max = track.scrollWidth - track.clientWidth;
    const wp = max > 0 ? track.scrollLeft / max : 0;
    workBar.style.setProperty('--wp', String(wp));
    workIdx.textContent = pad(Math.min(total, 1 + Math.round(wp * (total - 1))));
  },
  { passive: true }
);

addEventListener('resize', measure);
desktop.addEventListener('change', measure);

document.fonts.ready.then(() => {
  measure();
  requestAnimationFrame(() => document.documentElement.classList.remove('is-loading'));
  requestAnimationFrame(frame);
});
