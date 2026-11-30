// Client-side search across every piece of content. No server needed.
import { system } from '../../content/system.js';
import { rotations } from '../../content/rotations.js';
import { routes } from '../../content/routes.js';
import { situations } from '../../content/situations.js';
import { drills } from '../../content/drills.js';
import { problems, categories, positionCoaching } from '../../content/coaching.js';
import { offense, defense } from '../../content/play.js';
import { esc } from './ui.js';

const flat = (v) => (v == null ? '' : typeof v === 'object' ? Object.values(v).map(flat).join(' ') : String(v));

let INDEX;
function build() {
  const items = [
    { kind: 'Page', title: 'System basics', hash: 'system', text: flat(system) },
    { kind: 'Page', title: 'Rotations overview', hash: 'rotations', text: 'rotation reset routine I got hands find the setter pattern ' + flat(system.preServeRoutine) + flat(system.reset) },
    { kind: 'Page', title: 'Offense', hash: 'offense', text: flat(offense) },
    { kind: 'Page', title: 'Defense', hash: 'defense', text: flat(defense) },
    { kind: 'Page', title: 'Situations', hash: 'situations', text: 'situations rally emergency quick ball' },
    { kind: 'Page', title: 'My Job (Player Mode)', hash: 'player', text: 'player mode my job your job where do I start' },
    { kind: 'Coaching', title: 'Coaching center', hash: 'coaching', text: 'coaching cycle adaptations pairing substitutions positions ' + categories.join(' ') + flat(positionCoaching) },
    { kind: 'Coaching', title: 'Problem Finder', hash: 'problem-finder', text: "I'm seeing problem finder " + problems.map((p) => p.label).join(' ') },
    ...system.positions.map((p) => ({ kind: 'Position', title: p.name, hash: 'system', text: flat(p) })),
    ...rotations.map((r) => ({ kind: 'Rotation', title: `Rotation ${r.number}`, hash: `rotation-${r.number}`, text: `rotation ${r.number} ` + flat(r) })),
    ...routes.map((r) => ({ kind: 'Route', title: r.title, hash: `route-${r.id}`, text: flat(r) })),
    ...situations.map((s) => ({ kind: 'Situation', title: s.title, hash: 'situations', sec: `s-${s.id}`, text: flat(s) })),
    ...drills.map((d) => ({ kind: 'Drill', title: d.title, hash: `drill-${d.id}`, text: flat(d) })),
    ...problems.map((p) => ({ kind: 'Problem', title: p.label, hash: 'problem-finder', pid: p.id, text: flat(p) })),
  ];
  return items.map((it) => ({ ...it, hay: (it.title + ' ' + it.text).toLowerCase(), t: it.title.toLowerCase() }));
}

export function search(q) {
  INDEX ||= build();
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return INDEX.map((it) => {
    let score = 0;
    for (const t of terms) {
      if (!it.hay.includes(t)) return null;
      score += it.t.includes(t) ? 10 : 1;
      if (it.t.startsWith(t)) score += 5;
    }
    return { ...it, score };
  }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 20);
}

export function resultsHTML(list, q) {
  if (!q) return '<p class="muted">Try “setter”, “reset”, “tip”, “rotation 3” or “middle”.</p>';
  if (!list.length) return `<p class="muted">Nothing found for “${esc(q)}”.</p>`;
  return `<ul class="results">${list.map((r) => `<li><a href="#${esc(r.hash)}" ${r.pid ? `data-prob="${esc(r.pid)}"` : ''} ${r.sec ? `data-sec="${esc(r.sec)}"` : ''}><span class="r-k">${esc(r.kind)}</span><span class="r-t">${esc(r.title)}</span></a></li>`).join('')}</ul>`;
}
