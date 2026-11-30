import { drills } from '../../../content/drills.js';
import { categories, problems } from '../../../content/coaching.js';
import { routes } from '../../../content/routes.js';
import { esc, ph, val, steps, section, icon, store } from '../ui.js';
import { courtDiagram } from '../court.js';

export function drillsPage() {
  const cat = store.get('drillCat', 'All');
  return {
    title: 'Drills',
    html: `
    <header class="page-head band"><div class="wrap">
      <p class="eyebrow">Drill library</p>
      <h1>Drills that fix a problem</h1>
      <p class="lede">Every drill starts with the problem it solves. Filter by category, or start from the <a href="#problem-finder">Problem Finder</a>.</p>
    </div></header>
    <div class="wrap">
      <div class="drill-tools">
        <label class="search-field"><span class="sr">Search drills</span>${icon('search')}<input type="search" id="dq" placeholder="Search drills"></label>
        <div class="filters scroll-x" role="group" aria-label="Filter by category">
          ${['All', ...categories].map((c) => `<button type="button" class="chip" data-c="${esc(c)}" aria-pressed="${c === cat}">${esc(c)}</button>`).join('')}
        </div>
      </div>
      <div class="drill-grid">
        ${drills.map((d) => `<a class="drill-card" href="#drill-${esc(d.id)}" data-cats="${esc(d.categories.join('|'))}" data-text="${esc([d.title, d.problem, d.teaching, ...d.categories].join(' ').toLowerCase())}">
          <span class="dc-k">Problem</span><span class="dc-p">${esc(d.problem)}</span>
          <span class="dc-t">${esc(d.title)}</span>
          <span class="tags">${d.categories.map((c) => `<span class="tag">${esc(c)}</span>`).join('')}</span>
        </a>`).join('')}
      </div>
      <p class="empty-note" hidden>No drills match yet. ${ph('drills.js', 'More drills are coming.')}</p>
      <div class="coach-only card soft"><p><b>Adding a drill:</b> copy the existing entry in <code>content/drills.js</code> and change the text. It shows up here, in search, and in the Problem Finder automatically.</p></div>
    </div>`,
    mount(root) {
      let c = cat, q = '';
      const apply = () => {
        let n = 0;
        root.querySelectorAll('.drill-card').forEach((el) => {
          const on = (c === 'All' || el.dataset.cats.split('|').includes(c)) && (!q || el.dataset.text.includes(q));
          el.hidden = !on; n += on;
        });
        root.querySelector('.empty-note').hidden = n > 0;
        root.querySelectorAll('[data-c]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.c === c)));
        store.set('drillCat', c);
      };
      root.querySelector('.filters').addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b) { c = b.dataset.c; apply(); } });
      root.querySelector('#dq').addEventListener('input', (e) => { q = e.target.value.toLowerCase().trim(); apply(); });
      apply();
    },
  };
}

export function drillPage(id) {
  const d = drills.find((x) => x.id === id);
  if (!d) return null;
  const P = (k) => `drills.js → ${d.id}.${k}`;
  const related = problems.filter((p) => (p.links?.drills || []).includes(d.id));
  return {
    title: d.title,
    html: `
    <header class="page-head band"><div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#drills">Drills</a> / <span>${esc(d.title)}</span></nav>
      <h1>${esc(d.title)}</h1>
      <p class="problem-banner"><span>Problem</span>${esc(d.problem)}</p>
    </div></header>
    <div class="wrap with-toc"><aside class="toc" id="toc"></aside><div class="content">
      ${section('teach', 'What we’re teaching', `<div class="say"><p>${val(d.teaching, P('teaching'))}</p></div>
        <p><b>Why it matters:</b> ${val(d.why, P('why'))}</p>`)}
      ${section('setup', 'Players and setup', `
        <div class="split">
          <div>
            <h3 class="h-sm">Players needed</h3>${val(d.players, P('players'))}
            <h3 class="h-sm">Setup</h3><p>${val(d.setup, P('setup'))}</p>
          </div>
          <div id="drill-dia"></div>
        </div>`)}
      ${section('run', 'How to run it', steps(d.instructions, P('instructions')))}
      ${section('progress', 'Progression', val(d.progression, P('progression'), 'Ways to make it harder are coming soon.'))}
      ${section('watch', 'What the coach watches', `<ul class="checks">${(d.coachWatches || []).map((w) => `<li>${icon('check')}<span>${esc(w)}</span></li>`).join('')}</ul>${d.coachWatches?.length ? '' : ph(P('coachWatches'))}`)}
      ${section('mistakes', 'Common mistakes', val(d.commonMistakes, P('commonMistakes')))}
      ${section('links', 'Related', `
        <p class="tags">${d.categories.map((c) => `<span class="tag">${esc(c)}</span>`).join(' ')}</p>
        ${related.length ? `<p>Fixes: ${related.map((p) => `<a href="#problem-finder" data-prob="${p.id}">${esc(p.label)}</a>`).join(', ')}</p>` : ''}
        ${(d.rotations || []).length ? `<p>Rotations: ${d.rotations.map((n) => `<a class="tag" href="#rotation-${n}">Rotation ${n}</a>`).join(' ')}</p>` : ''}
        ${(d.routeIds || []).length ? `<p>Routes: ${d.routeIds.map((r) => routes.find((x) => x.id === r)).filter(Boolean).map((r) => `<a class="tag" href="#route-${r.id}">${esc(r.title)}</a>`).join(' ')}</p>` : ''}`)}
    </div></div>`,
    mount(root) {
      root.querySelectorAll('[data-prob]').forEach((a) => a.addEventListener('click', () => store.set('problem', a.dataset.prob)));
      const host = root.querySelector('#drill-dia');
      if (!d.diagram) { host.remove(); return; }
      const players = d.diagram.markers.map((m) => ({ ...m, info: { start: esc(m.name) } }));
      const dd = courtDiagram(host, {
        title: 'Drill setup', caption: d.diagram.note || '', opponent: true,
        phases: [{ label: 'Setup', players, arrows: d.diagram.arrows || [], areas: [{ kind: 'target', at: { x: 6, y: 0.9 } }] }],
      });
      return dd.destroy;
    },
  };
}
