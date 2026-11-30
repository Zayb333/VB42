import { routes } from '../../../content/routes.js';
import { rotations } from '../../../content/rotations.js';
import { situations } from '../../../content/situations.js';
import { esc, ph, val, section, icon, store } from '../ui.js';
import { courtDiagram, markerSVG, POS } from '../court.js';
import { routePhases, rotationsUsingRoute } from './shared.js';

const ROUTE_FIELDS = [
  ['start', 'Start', 'pin'],
  ['waitFor', 'Wait for', 'pause'],
  ['move', 'Move', 'route'],
  ['watch', 'Watch', 'eye'],
  ['finish', 'Finish', 'flag'],
  ['why', 'Why', 'bulb'],
];

export function routesPage() {
  const filt = store.get('routeFilter', 'all');
  const card = (r) => `<a class="route-card" href="#route-${esc(r.id)}" data-pos="${esc(r.position)}">
    <span class="rc-head">${markerSVG(r.position, r.row || 'front', { size: 34 })}<span class="rc-t">${esc(r.title)}</span></span>
    <span class="rc-flow"><span>${esc(r.start ?? '?')}</span>${icon('arrow')}<span>${esc(r.finish ?? '?')}</span></span>
    ${r.status === 'example' ? '<span class="badge coach-only">Example from the brief — confirm</span>' : ''}
  </a>`;
  return {
    title: 'Routes',
    html: `
    <header class="page-head band"><div class="wrap">
      <p class="eyebrow">Route library</p>
      <h1>Know where to go, and why</h1>
      <p class="lede">Every route answers the same six questions: where you start, what you wait for, how you move, what you watch, where you finish, and why.</p>
    </div></header>
    <div class="wrap">
      <div class="six-q">${ROUTE_FIELDS.map(([, l, ic]) => `<span>${icon(ic)}${l}</span>`).join('')}</div>
      <div class="filters" role="group" aria-label="Filter by position">
        ${['all', 'setter', 'middle', 'outside'].map((p) => `<button type="button" class="chip" data-f="${p}" aria-pressed="${p === filt}">${p === 'all' ? 'All' : POS[p].name}</button>`).join('')}
      </div>
      <div class="route-grid">${routes.map(card).join('')}</div>
      <p class="empty-note" hidden>No routes for this position yet. ${ph('routes.js', 'Your coach will add them soon.')}</p>
      <div class="coach-only card soft"><p><b>Adding routes:</b> each route is one entry in <code>content/routes.js</code>. Rotations link to routes by id, so one route can be reused in several rotations.</p></div>
    </div>`,
    mount(root) {
      const apply = (f) => {
        let shown = 0;
        root.querySelectorAll('.route-card').forEach((c) => { const on = f === 'all' || c.dataset.pos === f; c.hidden = !on; shown += on; });
        root.querySelector('.empty-note').hidden = shown > 0;
        root.querySelectorAll('[data-f]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.f === f)));
        store.set('routeFilter', f);
      };
      root.querySelector('.filters').addEventListener('click', (e) => { const b = e.target.closest('[data-f]'); if (b) apply(b.dataset.f); });
      apply(filt);
    },
  };
}

export function routePage(id) {
  const r = routes.find((x) => x.id === id);
  if (!r) return null;
  const used = rotationsUsingRoute(rotations, id);
  return {
    title: r.title,
    html: `
    <header class="page-head band"><div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#routes">Routes</a> / <span>${esc(r.title)}</span></nav>
      <div class="ttl-row">${markerSVG(r.position, r.row || 'front', { size: 52 })}<h1>${esc(r.title)}</h1></div>
      ${r.status === 'example' ? '<p class="badge coach-only">This is the example route from the original brief. Confirm it before players rely on it.</p>' : ''}
    </div></header>
    <div class="wrap split route-split">
      <ol class="route-steps">
        ${ROUTE_FIELDS.map(([k, l, ic]) => `<li class="rs-${k}"><span class="rs-ic">${icon(ic)}</span><div><p class="rs-l">${l}</p><p class="rs-v">${val(r[k], `routes.js → ${r.id}.${k}`)}</p></div></li>`).join('')}
      </ol>
      <div>
        <div id="route-dia"></div>
        <div class="card soft">
          <h2 class="h-sm">Used in</h2>
          ${used.length ? `<p>${used.map((x) => `<a class="tag" href="#rotation-${x.number}">Rotation ${x.number}</a>`).join(' ')}</p>` : ph('rotations.js → players[...].routeIds', 'Not linked to a rotation yet')}
        </div>
        <div class="coach-only card soft">
          <h2 class="h-sm">Coach notes</h2><p>${val(r.coachNotes, `routes.js → ${r.id}.coachNotes`)}</p>
          <h2 class="h-sm">Common mistakes</h2>${val(r.commonMistakes, `routes.js → ${r.id}.commonMistakes`)}
        </div>
      </div>
    </div>`,
    mount(root) {
      const phases = routePhases(r);
      const d = courtDiagram(root.querySelector('#route-dia'), {
        title: 'The route', caption: 'Press play, or step through it.', phases,
        emptyText: 'This route has no path drawn yet.',
      });
      return d.destroy;
    },
  };
}

export function situationsPage() {
  const tags = [...new Set(situations.flatMap((s) => s.tags || []))];
  return {
    title: 'Situations',
    html: `
    <header class="page-head band"><div class="wrap">
      <p class="eyebrow">Situations</p>
      <h1>When the rally gets messy</h1>
      <p class="lede">Real rallies don’t go to plan. Here is what to look for, what to do, and why. Each rotation also has its own version of these.</p>
    </div></header>
    <div class="wrap with-toc"><aside class="toc" id="toc"></aside><div class="content">
      ${situations.map((s) => section(s.id, s.title, `
        <div class="sit">
          <div class="sit-row r-see"><span class="sit-l">${icon('eye')} You see</span><p>${val(s.see, `situations.js → ${s.id}.see`)}</p></div>
          <div class="sit-row r-do"><span class="sit-l">${icon('route')} You do</span><p>${val(s.do, `situations.js → ${s.id}.do`)}</p></div>
          <div class="sit-row r-why"><span class="sit-l">${icon('bulb')} Why</span><p>${val(s.why, `situations.js → ${s.id}.why`)}</p></div>
          <div class="sit-row r-who"><span class="sit-l">${icon('user')} Who reacts</span><p>${val(s.whoReacts, `situations.js → ${s.id}.whoReacts`, 'Depends on the rotation — see each rotation page')}</p></div>
          ${s.steps ? `<div class="sit-row"><span class="sit-l">Steps</span>${val(s.steps)}</div>` : ''}
        </div>
        <p class="tags">${(s.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join(' ')}</p>
        ${s.coachNotes ? `<p class="coach-only">${esc(s.coachNotes)}</p>` : ''}
      `)).join('')}
    </div></div>`,
  };
}
