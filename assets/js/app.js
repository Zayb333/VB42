/*
 * APP SHELL
 * Hash router (#rotation-3, #drill-quick-transition, ...), Player/Coach mode,
 * navigation, search dialog. Pages live in ./pages, content lives in /content.
 */
import { store, mountToc, esc, reducedMotion } from './ui.js';
import { search, resultsHTML } from './search.js';
import { homePage } from './pages/home.js';
import { systemPage } from './pages/system.js';
import { rotationsIndexPage, rotationPage } from './pages/rotations.js';
import { routesPage, routePage, situationsPage } from './pages/library.js';
import { offensePage, defensePage } from './pages/play.js';
import { coachingPage, problemFinderPage } from './pages/coaching.js';
import { drillsPage, drillPage } from './pages/drills.js';
import { playerPage } from './pages/player.js';

const ROUTES = [
  [/^(home)?$/, homePage, 'home'],
  [/^system$/, systemPage, 'system'],
  [/^rotations$/, rotationsIndexPage, 'rotations'],
  [/^rotation-(\d+)$/, rotationPage, 'rotations'],
  [/^routes$/, routesPage, 'routes'],
  [/^route-([\w-]+)$/, routePage, 'routes'],
  [/^situations$/, situationsPage, 'situations'],
  [/^offense$/, offensePage, 'offense'],
  [/^defense$/, defensePage, 'defense'],
  [/^coaching$/, coachingPage, 'coaching'],
  [/^problem-finder$/, problemFinderPage, 'coaching'],
  [/^drills$/, drillsPage, 'drills'],
  [/^drill-([\w-]+)$/, drillPage, 'drills'],
  [/^player$/, playerPage, 'player'],
];

const main = document.getElementById('main');
let cleanup = null;
let tocCleanup = null;
let pendingSection = null; // scroll target after a search jump

function notFound() {
  return { title: 'Not found', html: `<section class="band"><div class="wrap"><h1>That page isn’t here</h1><p><a href="#home">Go to the home page</a></p></div></section>` };
}

function render() {
  const hash = decodeURIComponent(location.hash.slice(1));
  let page = null, section = '';
  for (const [re, fn, sec] of ROUTES) {
    const m = hash.match(re);
    if (m) { page = fn(...m.slice(1)); section = sec; break; }
  }
  // Hash that matches no page but an element on the current page: let the browser handle it.
  if (!page && hash && document.getElementById(hash)) return;
  page ||= notFound();

  if (typeof cleanup === 'function') cleanup();
  if (typeof tocCleanup === 'function') tocCleanup();
  main.innerHTML = page.html;
  document.title = `${page.title} · 4–2 Volleyball System`;
  document.querySelectorAll('[data-nav]').forEach((a) => {
    const on = a.dataset.nav === section;
    a.classList.toggle('on', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  cleanup = page.mount?.(main) || null;
  tocCleanup = mountToc(main, main.querySelector('#toc'));
  window.scrollTo({ top: 0, behavior: 'auto' });
  const h1 = main.querySelector('h1');
  if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
  const target = pendingSection && document.getElementById(pendingSection);
  pendingSection = null;
  if (target) { target.scrollIntoView({ block: 'start' }); target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); }
  closeMenu();
}

/* ---------- Player / Coach mode ---------- */
function setMode(m) {
  document.documentElement.dataset.mode = m;
  store.set('mode', m);
  document.querySelectorAll('[data-mode-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.modeBtn === m)));
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-mode-btn]');
  if (b) setMode(b.dataset.modeBtn);
});
setMode(store.get('mode', 'player'));

/* ---------- Mobile menu ---------- */
const menu = document.getElementById('menu');
function openMenu() { menu.hidden = false; document.body.classList.add('locked'); menu.querySelector('a, button')?.focus(); }
function closeMenu() { if (!menu.hidden) { menu.hidden = true; document.body.classList.remove('locked'); } }
document.querySelectorAll('[data-open-menu]').forEach((b) => b.addEventListener('click', openMenu));
menu.querySelector('[data-close-menu]').addEventListener('click', closeMenu);
menu.addEventListener('click', (e) => { if (e.target === menu) closeMenu(); });

/* ---------- Search dialog ---------- */
const dlg = document.getElementById('search');
const input = dlg.querySelector('input');
const out = dlg.querySelector('.search-out');
function openSearch() {
  closeMenu();
  if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  input.value = '';
  out.innerHTML = resultsHTML([], '');
  input.focus();
}
document.querySelectorAll('[data-open-search]').forEach((b) => b.addEventListener('click', openSearch));
input.addEventListener('input', () => { out.innerHTML = resultsHTML(search(input.value), input.value.trim()); });
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') { const a = out.querySelector('a'); if (a) a.click(); }
  if (e.key === 'Escape') { e.preventDefault(); dlg.close?.(); dlg.removeAttribute('open'); }
  if (e.key === 'ArrowDown') { e.preventDefault(); out.querySelector('a')?.focus(); }
});
out.addEventListener('keydown', (e) => {
  const links = [...out.querySelectorAll('a')];
  const i = links.indexOf(document.activeElement);
  if (e.key === 'ArrowDown') { e.preventDefault(); links[Math.min(links.length - 1, i + 1)]?.focus(); }
  if (e.key === 'ArrowUp') { e.preventDefault(); (i <= 0 ? input : links[i - 1]).focus(); }
});
out.addEventListener('click', (e) => {
  const a = e.target.closest('a');
  if (!a) return;
  if (a.dataset.prob) store.set('problem', a.dataset.prob);
  pendingSection = a.dataset.sec || null;
  dlg.close?.(); dlg.removeAttribute('open');
  if (a.getAttribute('href') === location.hash) render();
});
dlg.querySelector('[data-close-search]').addEventListener('click', () => { dlg.close?.(); dlg.removeAttribute('open'); });
document.addEventListener('keydown', (e) => {
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
  if (e.key === '/' && !typing) { e.preventDefault(); openSearch(); }
  if (e.key === 'Escape') closeMenu();
});

/* ---------- Header shadow on scroll ---------- */
const top = document.querySelector('.topbar');
addEventListener('scroll', () => top.classList.toggle('scrolled', scrollY > 8), { passive: true });

document.getElementById('skip').addEventListener('click', () => main.querySelector('h1')?.focus());
document.documentElement.classList.toggle('rm', reducedMotion());

addEventListener('hashchange', render);
render();
export { esc };
