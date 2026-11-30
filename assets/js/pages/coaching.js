import { coachingCycle, categories, problems, positionCoaching, pairing } from '../../../content/coaching.js';
import { system } from '../../../content/system.js';
import { drills } from '../../../content/drills.js';
import { situations } from '../../../content/situations.js';
import { routes } from '../../../content/routes.js';
import { rotations, patterns } from '../../../content/rotations.js';
import { esc, ph, val, section, icon, missingFields, store } from '../ui.js';
import { markerSVG } from '../court.js';
import { completion } from './rotations.js';

const PAGE_NAMES = { defense: 'Defense', rotations: 'Rotations', routes: 'Routes', offense: 'Offense', system: 'System basics', situations: 'Situations' };

export function coachingPage() {
  return {
    title: 'Coaching',
    html: `
    <header class="page-head band"><div class="wrap">
      <p class="eyebrow">Coaching center</p>
      <h1>Coach the problem, not the curriculum</h1>
      <p class="lede">Watch what is really happening, work out why, then pick the drill that fixes it.</p>
      <div class="cta-row"><a class="btn" href="#problem-finder">${icon('search')} Open the Problem Finder</a><a class="btn btn-ghost" href="#drills">Drill library</a></div>
    </div></header>
    <div class="wrap with-toc"><aside class="toc" id="toc"></aside><div class="content">
      ${section('cycle', 'The coaching cycle', `
        <ol class="cycle">${coachingCycle.map((c, i) => `<li style="--i:${i}"><b>${esc(c.title)}</b><span>${esc(c.text)}</span></li>`).join('')}</ol>`)}
      ${section('teach', 'Teaching the system', `
        <p class="motto sm">${esc(system.adaptations.motto)}</p>
        <ul class="list">
          <li>Start simple. Give the instruction first; the explanation comes underneath.</li>
          <li>Make the pre-serve routine a habit: “I got hands,” find the setter, find your spot, wait, go.</li>
          <li>Reset after every rally. Players start from their correct spot, not from where they finished.</li>
          <li>Keep repeating: someone should always be close enough to help with a ball that drops in the middle.</li>
          <li>Players can use <a href="#player">My Job</a> to see only their own responsibilities.</li>
        </ul>`)}
      ${section('categories', 'Problem categories', `
        <div class="cat-grid">${categories.map((c) => {
          const nd = drills.filter((d) => d.categories.includes(c)).length;
          const np = problems.filter((p) => p.categories.includes(c)).length;
          return `<a class="cat" href="#drills" data-cat="${esc(c)}"><b>${esc(c)}</b><span>${nd} drill${nd === 1 ? '' : 's'} · ${np} problem${np === 1 ? '' : 's'}</span></a>`;
        }).join('')}</div>`)}
      ${section('positions', 'Choosing positions', `
        <p>${esc(positionCoaching.intro)}</p>
        <div class="pos-grid">
          ${positionCoaching.positions.map((p) => `<article class="pos-card">
            <div class="pos-head">${p.id === 'ds' ? markerSVG('other', 'back', { label: 'DS', size: 40 }) : markerSVG(p.id, 'front', { size: 40 })}<h3>${esc(p.name)}</h3></div>
            <p class="small muted">What the system asks</p>
            <ul class="list">${p.asks.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
            <p class="small muted">What to look for</p>
            <div>${val(p.lookFor, `coaching.js → positionCoaching → ${p.id}.lookFor`)}</div>
          </article>`).join('')}
        </div>
        <h3 class="h-sm">Questions to ask about any player</h3>
        <dl class="attr-grid">${positionCoaching.attributes.map((a) => `<div><dt>${esc(a.name)}</dt><dd>${esc(a.prompt)}</dd></div>`).join('')}</dl>
        <p class="small muted">Starter prompts. Edit them in <code>content/coaching.js</code>.</p>`)}
      ${section('pairing', 'Pairings and substitutions', `
        <p>${esc(pairing.intro)}</p>
        <ul class="pair-ex">${pairing.examples.map((e) => `<li>${icon('swap')}<span>${esc(e)}</span></li>`).join('')}</ul>
        <p class="callout">${esc(pairing.reminder)}</p>
        <p class="small muted">${esc(pairing.rulesNote)}</p>`)}
      ${section('adapt', 'Adapting the system', `
        <p class="motto sm">${esc(system.adaptations.motto)}</p>
        <p>${esc(system.adaptations.why)} Coaches can adjust it based on:</p>
        <ul class="chips-static">${system.adaptations.factors.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>`)}
      ${section('status', 'Content status', statusHTML())}
    </div></div>`,
    mount(root) {
      root.querySelectorAll('[data-cat]').forEach((a) => a.addEventListener('click', () => store.set('drillCat', a.dataset.cat)));
    },
  };
}

function statusHTML() {
  const sitMissing = situations.reduce((n, s) => n + ['see', 'do', 'why', 'whoReacts'].filter((k) => s[k] == null).length, 0);
  return `
    <p>How much of the system has been entered. Players see “coming soon” wherever something is missing; Coach Mode shows the exact field to fill in.</p>
    <div class="status-grid">
      ${rotations.map((r) => {
        const c = completion(r);
        const miss = missingFields(r);
        return `<details class="status"><summary><span>Rotation ${r.number}</span><span class="meter" aria-hidden="true"><i style="width:${c}%"></i></span><b>${c}%</b></summary>
          <p class="small muted">${miss.length} fields still empty in <code>content/rotations.js</code>:</p>
          <ul class="mono">${miss.map((m) => `<li>${esc(m)}</li>`).join('')}</ul></details>`;
      }).join('')}
    </div>
    <ul class="list">
      <li>Rotation patterns defined: <b>${patterns.filter((p) => p.rotations.length).length} of 3</b></li>
      <li>Routes in the library: <b>${routes.length}</b> (${routes.filter((r) => r.status === 'example').length} still marked as the example)</li>
      <li>Situation fields still empty: <b>${sitMissing}</b></li>
      <li>Drills: <b>${drills.length}</b></li>
      <li>Which setter calls “I got hands”: <b>${system.handsCaller ? esc(system.handsCaller) : 'not set'}</b></li>
    </ul>`;
}

/* ---------------- Problem Finder ---------------- */

function linksHTML(p) {
  const L = p.links || {};
  const ds = (L.drills || []).map((id) => drills.find((d) => d.id === id)).filter(Boolean);
  const ss = (L.situations || []).map((id) => situations.find((s) => s.id === id)).filter(Boolean);
  const rs = (L.routes || []).map((id) => routes.find((r) => r.id === id)).filter(Boolean);
  const catDrills = drills.filter((d) => !ds.includes(d) && d.categories.some((c) => p.categories.includes(c)));
  return `
    <div class="pf-block"><h3 class="h-sm">${icon('bulb')} Teaching points</h3><ul class="list">${p.teachingPoints.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
    <div class="pf-block"><h3 class="h-sm">${icon('drill')} Drills</h3>
      ${ds.length ? ds.map((d) => `<a class="pf-drill" href="#drill-${d.id}"><b>${esc(d.title)}</b><span>${esc(d.problem)}</span></a>`).join('') : ph(`coaching.js → problems → ${p.id}.links.drills`, 'No drill written for this yet')}
      ${catDrills.length ? `<p class="small muted">Also related: ${catDrills.map((d) => `<a href="#drill-${d.id}">${esc(d.title)}</a>`).join(', ')}</p>` : ''}
    </div>
    ${ss.length || rs.length || (L.pages || []).length ? `<div class="pf-block"><h3 class="h-sm">${icon('arrow')} Read more</h3><p>
      ${ss.map((s) => `<a class="tag" href="#situations">${esc(s.title)}</a>`).join(' ')}
      ${rs.map((r) => `<a class="tag" href="#route-${r.id}">${esc(r.title)}</a>`).join(' ')}
      ${(L.pages || []).map((pg) => `<a class="tag" href="#${pg}">${esc(PAGE_NAMES[pg] || pg)}</a>`).join(' ')}
    </p></div>` : ''}
    <p class="tags">${p.categories.map((c) => `<span class="tag">${esc(c)}</span>`).join(' ')}</p>`;
}

export function problemFinderPage() {
  const sel = store.get('problem', null);
  return {
    title: 'Problem Finder',
    html: `
    <header class="page-head band"><div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#coaching">Coaching</a> / <span>Problem Finder</span></nav>
      <h1>I’m seeing…</h1>
      <p class="lede">Pick what you’re noticing at practice. You’ll get the teaching points and drills that go with it.</p>
    </div></header>
    <div class="wrap pf">
      <div class="pf-list">
        <label class="search-field"><span class="sr">Filter problems</span>${icon('search')}<input type="search" id="pf-q" placeholder="Filter, e.g. middle, talking, slow"></label>
        <div role="listbox" aria-label="Problems" id="pf-opts">
          ${problems.map((p) => `<button type="button" role="option" class="pf-opt" data-id="${p.id}" aria-selected="${p.id === sel}">${esc(p.label)}</button>`).join('')}
        </div>
      </div>
      <div class="pf-out" aria-live="polite"></div>
    </div>`,
    mount(root) {
      const out = root.querySelector('.pf-out');
      const show = (id) => {
        const p = problems.find((x) => x.id === id);
        root.querySelectorAll('.pf-opt').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.id === id)));
        out.innerHTML = p ? `<h2>${esc(p.label)}</h2>${linksHTML(p)}` : `<div class="pf-empty">${icon('search')}<p>Choose a problem on the left to see what to teach and which drills help.</p></div>`;
        store.set('problem', id);
      };
      root.querySelector('#pf-opts').addEventListener('click', (e) => {
        const b = e.target.closest('.pf-opt');
        if (!b) return;
        show(b.dataset.id);
        if (window.innerWidth < 800) out.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      root.querySelector('#pf-q').addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase().trim();
        root.querySelectorAll('.pf-opt').forEach((b) => {
          const p = problems.find((x) => x.id === b.dataset.id);
          const hay = [p.label, ...p.categories, ...p.teachingPoints].join(' ').toLowerCase();
          b.hidden = q && !hay.includes(q);
        });
      });
      show(sel);
    },
  };
}
