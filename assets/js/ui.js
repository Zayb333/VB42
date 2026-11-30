// Small shared helpers for rendering content safely and consistently.

export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const isBlank = (v) =>
  v == null || v === '' || (Array.isArray(v) && v.length === 0) ||
  (typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length === 0);

/**
 * Placeholder for content the coach has not supplied yet.
 * Players see a friendly "coming soon"; Coach Mode also shows the exact field.
 */
export function ph(path, what = 'Coming soon') {
  return `<span class="ph"><span class="ph-dot" aria-hidden="true"></span><span class="ph-player">${esc(what)}</span><span class="ph-coach">Needs content <code>${esc(path)}</code></span></span>`;
}

/** Render a value (string or array) or a placeholder if missing. */
export function val(v, path, what) {
  if (isBlank(v)) return ph(path, what);
  if (Array.isArray(v)) return `<ul class="list">${v.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  return esc(v);
}

/** Like val, but as a numbered list. */
export function steps(v, path, what) {
  if (isBlank(v)) return ph(path, what);
  return `<ol class="steps">${v.map((x) => `<li><span>${esc(x)}</span></li>`).join('')}</ol>`;
}

export const link = (hash, text, cls = '') => `<a href="#${esc(hash)}" class="${cls}">${text}</a>`;

/** Small labeled row used in many cards. */
export const field = (label, html) => `<div class="field"><dt>${esc(label)}</dt><dd>${html}</dd></div>`;

export const icon = (name) => `<svg class="ic" aria-hidden="true"><use href="#i-${name}"></use></svg>`;

/** Section with an id for the local table of contents. */
export function section(id, title, body, { kicker = '', cls = '' } = {}) {
  return `<section class="sec ${cls}" id="s-${esc(id)}" data-toc="${esc(title)}">
    <header class="sec-head">${kicker ? `<span class="kicker">${esc(kicker)}</span>` : ''}<h2>${esc(title)}</h2></header>
    ${body}
  </section>`;
}

/** Simple storage that never throws. */
export const store = {
  get(k, d) {
    try { const v = localStorage.getItem('vb42:' + k); return v == null ? d : JSON.parse(v); } catch { return d; }
  },
  set(k, v) {
    try { localStorage.setItem('vb42:' + k, JSON.stringify(v)); } catch { /* storage unavailable */ }
  },
};

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Build a local table of contents for every [data-toc] section inside root.
 * Desktop: sticky side list. Mobile: sticky compact dropdown.
 */
export function mountToc(root, tocEl) {
  const secs = [...root.querySelectorAll('[data-toc]')];
  if (!tocEl || secs.length < 3) { if (tocEl) tocEl.remove(); return; }
  tocEl.innerHTML = `
    <label class="toc-mobile"><span class="sr">Jump to section</span>
      <select>${secs.map((s, i) => `<option value="${s.id}">${i + 1}. ${esc(s.dataset.toc)}</option>`).join('')}</select>
    </label>
    <nav class="toc-desk" aria-label="On this page"><p class="toc-title">On this page</p><ol>
      ${secs.map((s) => `<li><button type="button" data-go="${s.id}">${esc(s.dataset.toc)}</button></li>`).join('')}
    </ol></nav>`;
  const go = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
    el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  };
  tocEl.querySelector('select').addEventListener('change', (e) => go(e.target.value));
  tocEl.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => go(b.dataset.go)));
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      tocEl.querySelectorAll('[data-go]').forEach((b) => b.classList.toggle('on', b.dataset.go === en.target.id));
      tocEl.querySelector('select').value = en.target.id;
    }
  }, { rootMargin: '-20% 0px -70% 0px' });
  secs.forEach((s) => io.observe(s));
  return () => io.disconnect();
}

/** Count blank leaves in an object, for the content-status view. */
export function missingFields(obj, path = '', out = []) {
  if (obj == null || obj === '') { out.push(path); return out; }
  if (Array.isArray(obj)) { if (!obj.length) out.push(path); return out; }
  if (typeof obj === 'object') {
    const keys = Object.keys(obj);
    if (!keys.length) out.push(path);
    for (const k of keys) missingFields(obj[k], path ? `${path}.${k}` : k, out);
  }
  return out;
}

export function countLeaves(obj) {
  if (obj == null || typeof obj !== 'object' || Array.isArray(obj)) return 1;
  const keys = Object.keys(obj);
  if (!keys.length) return 1;
  return keys.reduce((n, k) => n + countLeaves(obj[k]), 0);
}
