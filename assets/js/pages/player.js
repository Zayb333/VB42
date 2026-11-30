import { rotations } from '../../../content/rotations.js';
import { system } from '../../../content/system.js';
import { esc, ph, icon, store, isBlank } from '../ui.js';
import { courtDiagram, markerSVG, PLAYER_META, describe, pt, POS } from '../court.js';
import { routeById } from './shared.js';

const STEPS = [
  ['start', 'Before the serve', 'pin'],
  ['check', 'Check', 'eye'],
  ['whenServeHit', 'When the serve is hit', 'route'],
  ['watch', 'Watch', 'eye'],
  ['afterPass', 'After the pass', 'route'],
  ['ifBallComesBack', 'If the ball comes back', 'shield'],
  ['remember', 'Remember', 'bulb'],
];

function relSentence(rel) {
  const parts = [];
  if (rel.behind) parts.push(`behind ${rel.behind}`);
  if (rel.inFrontOf) parts.push(`in front of ${rel.inFrontOf}`);
  if (rel.leftOf) parts.push(`to the left of ${rel.leftOf}`);
  if (rel.rightOf) parts.push(`to the right of ${rel.rightOf}`);
  if (rel.beside) parts.push(`beside ${rel.beside}`);
  return parts.length ? `Make sure you are ${parts.join(' and ')}.` : null;
}

export function playerPage() {
  const s = store.get('player', { pos: 'setter', row: 'front', rot: 1 });
  const opt = (k, v, label, extra = '') => `<button type="button" class="pick" data-k="${k}" data-v="${v}" aria-pressed="${String(s[k]) === String(v)}">${extra}<span>${label}</span></button>`;
  return {
    title: 'My Job',
    html: `
    <header class="page-head band player-head"><div class="wrap">
      <p class="eyebrow">Player mode</p>
      <h1>Your job</h1>
      <p class="lede">Choose your position, your row and the rotation. You’ll see only what you need.</p>
      <div class="pickers">
        <div class="pick-row" role="group" aria-label="Position">${['setter', 'middle', 'outside'].map((p) => opt('pos', p, POS[p].name, markerSVG(p, 'front', { size: 30 }))).join('')}</div>
        <div class="pick-row" role="group" aria-label="Row">${opt('row', 'front', 'Front row')}${opt('row', 'back', 'Back row')}</div>
        <div class="pick-row rot" role="group" aria-label="Rotation">${rotations.map((r) => opt('rot', r.number, String(r.number))).join('')}</div>
      </div>
    </div></header>
    <div class="wrap job-wrap"><div class="job" aria-live="polite"></div><div id="job-dia"></div></div>`,
    mount(root) {
      let d;
      const render = () => {
        const id = `${s.pos}-${s.row}`;
        const rot = rotations.find((r) => r.number === s.rot);
        const p = rot.players[id];
        const say = p.playerSays;
        const base = `rotations.js → rotation ${rot.number} → players['${id}'].playerSays`;
        const auto = {
          start: p.start ? `Start in ${describe(p.start)}.` : null,
          check: relSentence(p.relationships),
        };
        const extra = {
          whenServeHit: 'You can leave your spot as soon as the server contacts the ball.',
          afterPass: 'Your job does not end when you pass. Start moving right away.',
          ifBallComesBack: 'React to the ball first. Don’t wait for a perfect formation.',
          remember: system.middlePhilosophy.motto,
        };
        const routes = (p.routeIds || []).map(routeById).filter(Boolean);
        const setterBox = s.pos === 'setter' ? `<div class="job-card accent"><p class="jc-l">${icon('hand')} Setter rules</p>
          ${s.row === 'front' ? '<p>You are the primary setter.</p>' : ''}
          <p>${system.handsCaller === id ? `Before the serve, call <b>“${esc(system.handsCall)}”</b> so everyone can find you.` : `Before the serve, the setter calls <b>“${esc(system.handsCall)}”</b> so everyone can find her.`}${system.handsCaller ? '' : '<span class="coach-only"> (Which setter makes this call is not set yet: system.js → handsCaller.)</span>'}</p>
          <p>If the ball comes to you and you can play it, take the second ball. If you can’t, call <b>“${esc(system.setterOutCall)}”</b></p></div>` : '';
        const mbBox = id === 'middle-back' ? `<div class="job-card"><p class="jc-l">${icon('shield')} Middle Back</p><p>You are responsible for the deep part of the court.</p></div>` : '';

        root.querySelector('.job').innerHTML = `
          <div class="job-title">${markerSVG(s.pos, s.row, { size: 56 })}<div><p class="eyebrow">Rotation ${rot.number}</p><h2>${esc(PLAYER_META[id].name)}</h2></div></div>
          ${setterBox}${mbBox}
          <ol class="job-steps">
            ${STEPS.map(([k, label, ic]) => {
              const main = say[k] || auto[k];
              return `<li><span class="js-ic">${icon(ic)}</span><div><p class="js-l">${label}</p>
                <p class="js-v">${main ? esc(main) : ph(`${base}.${k}`, 'Your coach will add this soon.')}</p>
                ${extra[k] ? `<p class="js-x">${esc(extra[k])}</p>` : ''}</div></li>`;
            }).join('')}
          </ol>
          ${routes.length ? `<p>Your routes: ${routes.map((r) => `<a class="tag" href="#route-${r.id}">${esc(r.title)}</a>`).join(' ')}</p>` : ''}
          <p><a class="more" href="#rotation-${rot.number}">See the whole rotation ${icon('arrow')}</a></p>`;

        const phases = [];
        if (pt(p.start)) phases.push({ label: 'Start', players: [{ id, ...PLAYER_META[id], at: p.start }] });
        const mv = rot.release.moves[id]?.to;
        if (pt(mv)) phases.push({ label: 'Serve hit', players: [{ id, ...PLAYER_META[id], at: mv }] });
        d?.destroy();
        d = courtDiagram(root.querySelector('#job-dia'), {
          title: 'Your spot', caption: `Rotation ${rot.number}`, phases,
          emptyText: 'Your spot for this rotation is coming soon.',
        });
      };
      root.querySelector('.pickers').addEventListener('click', (e) => {
        const b = e.target.closest('.pick');
        if (!b) return;
        s[b.dataset.k] = b.dataset.k === 'rot' ? +b.dataset.v : b.dataset.v;
        root.querySelectorAll(`.pick[data-k="${b.dataset.k}"]`).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        store.set('player', s);
        render();
      });
      render();
      return () => d?.destroy();
    },
  };
}
export { isBlank };
