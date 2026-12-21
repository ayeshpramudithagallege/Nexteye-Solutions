import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import './fonts.css';
import './style.css';
import { projects } from './projects.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const desktop = matchMedia('(min-width: 901px)');

document.documentElement.classList.add('is-loading');
$('[data-year]').textContent = new Date().getFullYear();

/* ---------------- Iris detail ---------------- */
{
  const g = $('.iris-lines');
  let d = '';
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const r1 = 66 + (i % 3) * 4, r2 = 140 - (i % 5) * 6;
    d += `M${300 + Math.cos(a) * r1} ${300 + Math.sin(a) * r1}L${300 + Math.cos(a) * r2} ${300 + Math.sin(a) * r2}`;
  }
  g.innerHTML = `<path d="${d}" stroke-width="1.2"/>`;
}

/* ---------------- Aperture blades ---------------- */
const blades = (() => {
  const g = $('[data-blades]');
  g.innerHTML = Array.from({ length: 6 }, () => '<path d="M-320 0H320V-340H-320Z"/>').join('');
  return $$('path', g);
})();
const fstop = $('[data-fstop]');
const openLbl = $('[data-open]');
function setAperture(o) {
  // o: 0 closed -> 1 open
  const d = 6 + o * 150, twist = 18 + o * 26;
  blades.forEach((b, i) => b.setAttribute('transform', `translate(250 250) rotate(${i * 60 + twist}) translate(0 ${-d})`));
  const f = [16, 11, 8, 5.6, 4, 2.8, 2, 1.4][Math.min(7, Math.floor(o * 8))];
  fstop.textContent = `f/${f}`;
  openLbl.textContent = o < 0.05 ? 'CLOSED' : o > 0.95 ? 'WIDE OPEN' : 'OPENING';
}
setAperture(reduce ? 1 : 0);

/* ---------------- Projects ---------------- */
const track = $('[data-track]');
track.innerHTML = projects
  .map(
    (p, i) => `
  <article class="project" style="--bg:${p.bg};--pi:${i}">
    <div class="project__media">
      ${p.art}
      <span class="project__tag">${p.tag}</span>
      <p class="project__stat">${p.stat}<small>${p.statLabel}</small></p>
      <i class="corner tl"></i><i class="corner tr"></i><i class="corner bl"></i><i class="corner br"></i>
    </div>
    <div class="project__body">
      <div><h3>${p.title}</h3><p class="project__meta">${p.meta}</p></div>
      <span class="project__idx">${String(i + 1).padStart(2, '0')}</span>
    </div>
  </article>`
  )
  .join('');
$('[data-work-total]').textContent = String(projects.length).padStart(2, '0');

/* ---------------- Manifesto words ---------------- */
const words = (() => {
  const el = $('[data-words]');
  const hl = new Set(['one', 'view:', 'one', 'team']);
  el.innerHTML = el.textContent
    .trim()
    .split(/\s+/)
    .map((w) => `<span class="w${hl.has(w.toLowerCase()) ? ' hl' : ''}">${w}</span>`)
    .join(' ');
  return $$('.w', el);
})();

/* ---------------- Reveal on view ---------------- */
$$('.section-head > .label, .step, .contact__grid > *, .manifesto__foot > div').forEach((el, i) => {
  el.classList.add('reveal');
  el.style.setProperty('--d', `${(i % 4) * 0.08}s`);
});
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
  { rootMargin: '0px 0px -10% 0px' }
);
$$('.reveal').forEach((el) => io.observe(el));

/* ---------------- Counters ---------------- */
const countIO = new IntersectionObserver((entries) =>
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    countIO.unobserve(e.target);
    const el = e.target, to = +el.dataset.count, suf = el.dataset.suffix || '';
    if (reduce) return (el.textContent = to + suf);
    const t0 = performance.now();
    const tick = (t) => {
      const k = clamp((t - t0) / 1400);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 4))) + suf;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  })
);
$$('[data-count]').forEach((el) => countIO.observe(el));

/* ---------------- Nav ---------------- */
const nav = $('[data-nav]');
const burger = $('[data-burger]');
const menu = $('[data-menu]');
const setMenu = (open) => {
  burger.setAttribute('aria-expanded', open);
  menu.hidden = !open;
  document.body.style.overflow = open ? 'hidden' : '';
  lenis && (open ? lenis.stop() : lenis.start());
};
burger.addEventListener('click', () => setMenu(menu.hidden));
$$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));

// nav colour follows whichever section sits under it (observer, not per-frame layout reads)
const themeIO = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && (nav.dataset.on = e.target.dataset.theme)),
  { rootMargin: '-32px 0px -96% 0px' }
);
$$('[data-theme]').forEach((s) => themeIO.observe(s));

// which scroll-driven sections are on screen: the frame loop skips the rest
const visible = new Set();
const visIO = new IntersectionObserver((entries) =>
  entries.forEach((e) => {
    visible[e.isIntersecting ? 'add' : 'delete'](e.target);
    if (e.target.classList.contains('hero')) e.target.classList.toggle('is-off', !e.isIntersecting);
  })
);

/* ---------------- Form ---------------- */
$('[data-form]').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.currentTarget;
  let ok = true;
  $$('[required]', f).forEach((i) => {
    const bad = !i.value.trim();
    i.setAttribute('aria-invalid', bad);
    if (bad) ok = false;
  });
  $('[data-status]').textContent = ok
    ? 'Thanks — we’ll be in touch within one working day.'
    : 'Please add your name and a way to reach you.';
  if (ok) f.reset();
});

/* ---------------- Motion layer ---------------- */
// smooth, weighted scrolling (native scrolling kept on touch and for reduced motion)
const lenis = reduce ? null : new Lenis({ lerp: 0.1, wheelMultiplier: 0.9, anchors: { offset: 0 } });

// split headings into masked words, keeping <em>, <span> and <br>
function splitWords(el) {
  let i = 0;
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) return frag.append(' ');
          const w = document.createElement('span');
          w.className = 'wm';
          w.innerHTML = `<span style="--wi:${i++}">${part}</span>`;
          frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR' && n.tagName !== 'svg') walk(n);
    });
  };
  walk(el);
  el.classList.add('split');
}
const splitIO = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), splitIO.unobserve(e.target))),
  { rootMargin: '0px 0px -12% 0px' }
);
$$('.section-head h2, .work__head h2, .contact h2, .card h3, .step h3').forEach((h) => {
  splitWords(h);
  splitIO.observe(h);
});

// service cards: line art draws in, copy follows
$$('.card__art').forEach((art) => {
  let k = 0;
  art.querySelectorAll('path, rect, circle, line').forEach((sh) => {
    if (sh.getAttribute('stroke-dasharray')) return;
    sh.setAttribute('pathLength', '1');
    sh.style.setProperty('--k', k++);
  });
});
const cardIO = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), cardIO.unobserve(e.target))),
  { threshold: 0.3 }
);
$$('.card').forEach((c) => cardIO.observe(c));

// project cards open like a shutter when the gallery arrives
const workIO = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), workIO.unobserve(e.target))),
  { threshold: 0.25 }
);
workIO.observe($('[data-hscroll]'));

// magnetic buttons (mouse only)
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
const workBar = $('[data-work-bar]');
const workIdx = $('[data-work-index]');
const steps = $('[data-steps]');
const stepEls = $$('.step');
const contactBig = $('.contact__big');
const tickerSec = $('.ticker');
const services = $('.services');
const projectEls = $$('.project');
let projCenters = [];
[hero, tickerSec, manifesto, services, work, steps, contactBig].forEach((el) => visIO.observe(el));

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

function frame(now) {
  lenis && lenis.raf(now);
  const y = scrollY;
  const dy = y - lastY;
  lastY = y;
  velocity += (dy - velocity) * 0.1;

  // page progress + nav
  const docH = document.documentElement.scrollHeight - vh;
  progress.style.setProperty('--p', docH > 0 ? y / docH : 0);
  nav.classList.toggle('is-scrolled', y > 40);
  nav.classList.toggle('is-hidden', y > vh && velocity > 2 && menu.hidden);

  // hero: lens tracks cursor, scroll pulls content up and zooms lens
  if (visible.has(hero)) {
    const hp = clamp(y / vh);
    irisX += (mouseX * 70 - irisX) * 0.08;
    irisY += (mouseY * 70 - irisY) * 0.08;
    if (!reduce) {
      iris.setAttribute('transform', `translate(${irisX.toFixed(2)} ${irisY.toFixed(2)})`);
      // content exits quickly and cleanly; the lens keeps drifting behind it
      const e = hp * hp;
      heroContent.style.transform = `translate3d(0, ${hp * -14}vh, 0)`;
      heroContent.style.opacity = clamp(1 - hp * 1.9).toFixed(3);
      eye.style.transform = `translate3d(${hp * -12}vw, ${hp * 8}vh, 0) scale(${1 + e * 0.4}) rotate(${hp * 18}deg)`;
    }
    const t = (now - t0) / 1000;
    const f = Math.floor((t * 25) % 25);
    const s = Math.floor(t) % 60, m = Math.floor(t / 60) % 60;
    timecode.textContent = `00:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}:${String(f).padStart(2, '0')}`;
    coords.textContent = `X ${String(Math.round((mouseX + 0.5) * 999)).padStart(3, '0')} · Y ${String(Math.round((mouseY + 0.5) * 999)).padStart(3, '0')}`;
  }

  // ticker: constant drift, boosted by scroll velocity
  if (!reduce && visible.has(tickerSec)) {
    const rowW = ticker.firstElementChild.offsetWidth;
    tickerX -= 0.6 + Math.abs(velocity) * 0.25;
    if (-tickerX >= rowW) tickerX += rowW;
    ticker.style.transform = `translate3d(${tickerX}px,0,0)`;
  }

  // manifesto words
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

  // service cards: earlier cards recede as next ones stack
  if (!reduce && visible.has(services)) {
    for (const c of cards) {
      const t = c.getBoundingClientRect().top;
      const d = clamp((vh * 0.95 - t) / (vh * 0.6)).toFixed(3);
      if (c._d !== d) c.style.setProperty('--draw', (c._d = d));
    }
    for (let i = 0; i < cards.length - 1; i++) {
      const next = cards[i + 1].getBoundingClientRect().top;
      const k = clamp(1 - (next - vh * 0.12) / (vh * 0.75));
      const inner = cards[i].firstElementChild;
      inner.style.setProperty('--s', (1 - k * 0.06).toFixed(4));
      inner.style.setProperty('--dim', (k * 0.45).toFixed(3));
    }
  }

  // work horizontal scroll
  if (pinned && visible.has(work)) {
    const r = work.getBoundingClientRect();
    const wp = clamp(-r.top / (r.height - vh));
    const x = -wp * maxX;
    track.style.transform = `translate3d(${x}px,0,0)`;
    // depth of field: the card nearest the focal point is sharp, the rest recede
    const focal = vw * 0.5;
    projectEls.forEach((el, i) => {
      const c = projCenters[i] + x;
      const k = clamp(Math.abs(c - focal) / (vw * 0.55));
      el.style.setProperty('--fs', (1 - k * 0.08).toFixed(3));
      el.style.setProperty('--fo', (1 - k * 0.55).toFixed(3));
    });
    workBar.style.setProperty('--wp', wp);
    workIdx.textContent = String(Math.min(projects.length, 1 + Math.floor(wp * projects.length))).padStart(2, '0');
  }

  // process line
  if (visible.has(steps)) {
    const r = steps.getBoundingClientRect();
    const sp = clamp((vh * 0.75 - r.top) / (r.height + vh * 0.2));
    steps.style.setProperty('--sp', reduce ? 1 : sp.toFixed(3));
    stepEls.forEach((s, i) => s.classList.toggle('on', sp >= i / stepEls.length + 0.02 || reduce));
  }

  // contact headline drift
  if (!reduce && visible.has(contactBig)) {
    const r = contactBig.getBoundingClientRect();
    contactBig.style.setProperty('--cx', `${clamp(r.top / vh, 0, 1) * 6}vw`);
  }

  requestAnimationFrame(frame);
}

// mobile: native swipe carousel tracks index
track.addEventListener('scroll', () => {
  if (pinned) return;
  const max = track.scrollWidth - track.clientWidth;
  const wp = max > 0 ? track.scrollLeft / max : 0;
  workBar.style.setProperty('--wp', wp);
  workIdx.textContent = String(Math.min(projects.length, 1 + Math.round(wp * (projects.length - 1)))).padStart(2, '0');
}, { passive: true });

addEventListener('resize', measure);
desktop.addEventListener('change', measure);

const start = () => {
  measure();
  requestAnimationFrame(() => document.documentElement.classList.remove('is-loading'));
  requestAnimationFrame(frame);
};
document.fonts.ready.then(start);
