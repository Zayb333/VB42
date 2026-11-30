import { offense, defense } from '../../../content/play.js';
import { system } from '../../../content/system.js';
import { esc, ph, val, section, icon, store } from '../ui.js';
import { courtDiagram, markerSVG, pt } from '../court.js';

const ATK_POS = { outside: ['outside', 'front'], middle: ['middle', 'front'], opposite: ['other', 'back'], pipe: ['middle', 'back'] };

function offensePhases(showAdv) {
  const atks = offense.attacks.filter((a) => showAdv || a.stage === 'core');
  const setter = { id: 'set', pos: 'setter', row: 'front', name: 'Setter', at: offense.setter.at, info: { start: esc(offense.setter.where), why: esc(offense.setter.facing) } };
  const hitters = atks.map((a) => {
    const [pos, row] = ATK_POS[a.id] || ['other', 'front'];
    return { id: a.id, pos, row, name: a.who, label: a.id === 'opposite' ? 'RB' : undefined, at: a.at, info: { start: esc(a.from), why: esc(a.name) } };
  });
  return [{
    label: 'Attack options',
    note: `${offense.setter.where} ${offense.setter.facing}`,
    players: [setter, ...hitters],
    areas: [{ kind: 'target', at: offense.setter.at }],
    arrows: [
      ...hitters.map((h) => {
        const to = pt(h.at);
        return { from: offense.setter.at, to: h.at, kind: 'set', via: { x: (offense.setter.at.x + to.x) / 2, y: Math.min(to.y, offense.setter.at.y) - 0.5 } };
      }),
    ],
  }];
}

export function offensePage() {
  const adv = store.get('showAdvanced', false);
  return {
    title: 'Offense',
    html: `
    <header class="page-head band"><div class="wrap">
      <p class="eyebrow">Offense</p>
      <h1>Attacks we learn, one at a time</h1>
      <p class="lede">${esc(offense.intro)}</p>
    </div></header>
    <div class="wrap with-toc"><aside class="toc" id="toc"></aside><div class="content">
      ${section('setter', 'Where the setter sets', `
        <div class="split">
          <div>
            <p class="big-p">${esc(offense.setter.where)}</p>
            <p>${esc(offense.setter.facing)}</p>
            <p>If the ball comes to her and she can play it, she takes the second ball. If she can’t, she calls <b>“${esc(system.setterOutCall)}”</b></p>
            <label class="switch"><input type="checkbox" id="adv" ${adv ? 'checked' : ''}><span></span>Show advanced attacks</label>
          </div>
          <div id="off-dia"></div>
        </div>`)}
      ${section('attacks', 'Attack options', `
        <ol class="atk-ladder">
          ${offense.attacks.map((a) => `<li class="${a.stage}" ${a.stage === 'advanced' && !adv ? 'hidden' : ''}>
            <span class="al-n">${a.order}</span>
            <div><h3 class="h-sm">${esc(a.name)} ${a.stage === 'advanced' ? '<span class="badge">Later</span>' : ''}</h3>
            <p><b>${esc(a.who)}</b> — ${esc(a.from)}</p>
            <p class="coach-only small">When to introduce: ${val(a.introduceWhen, `play.js → offense.attacks → ${a.id}.introduceWhen`)}</p>
            ${a.notes ? `<p>${esc(a.notes)}</p>` : ''}</div></li>`).join('')}
        </ol>
        <p class="small muted adv-hint" ${adv ? 'hidden' : ''}>Two more attacks (back-right/opposite and Pipe) are added once the team is ready. Turn on “Show advanced attacks” to preview them.</p>`)}
      ${section('rotations', 'Attacks in each rotation', `<p>Which attacks are available depends on who is in the front row. Each rotation page lists its own attack options in section G.</p>
        <p class="rot-chips">${[1, 2, 3, 4, 5, 6].map((n) => `<a class="rot-chip" href="#rotation-${n}">${n}</a>`).join('')}</p>`)}
    </div></div>`,
    mount(root) {
      const host = root.querySelector('#off-dia');
      let d;
      const draw = (on) => {
        d?.destroy();
        d = courtDiagram(host, { title: 'Setter and attack spots', caption: on ? 'All four attacks' : 'Starting attacks', phases: offensePhases(on) });
        root.querySelectorAll('.atk-ladder .advanced').forEach((li) => { li.hidden = !on; });
        root.querySelector('.adv-hint').hidden = on;
      };
      root.querySelector('#adv').addEventListener('change', (e) => { store.set('showAdvanced', e.target.checked); draw(e.target.checked); });
      draw(adv);
      return () => d?.destroy();
    },
  };
}

export function defensePage() {
  return {
    title: 'Defense',
    html: `
    <header class="page-head band"><div class="wrap">
      <p class="eyebrow">Defense</p>
      <h1>Deep court covered. Middle protected.</h1>
      <p class="lede">${esc(defense.intro)}</p>
    </div></header>
    <div class="wrap with-toc"><aside class="toc" id="toc"></aside><div class="content">
      ${section('principles', 'What never changes', `
        <div class="split">
          <ul class="list big">${defense.principles.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
          <div id="def-dia"></div>
        </div>`)}
      ${section('formation', 'Base defensive positions', `
        <p>${val(defense.baseFormation, 'play.js → defense.baseFormation', 'The team’s base defensive positions are coming soon.')}</p>
        <p>${val(defense.formationNotes, 'play.js → defense.formationNotes')}</p>
        <p>Each rotation also shows its own defense in section I.</p>
        <p class="rot-chips">${[1, 2, 3, 4, 5, 6].map((n) => `<a class="rot-chip" href="#rotation-${n}">${n}</a>`).join('')}</p>`)}
      ${section('short', 'Short balls and tips', `
        <p>Tips and net balls drop fast and short. Move forward to them. Don’t wait for the ball to come to you.</p>
        <p><a class="more" href="#situations">See all situations ${icon('arrow')}</a></p>`)}
    </div></div>`,
    mount(root) {
      const d = courtDiagram(root.querySelector('#def-dia'), {
        title: 'Defensive responsibilities (concept)', caption: 'Exact spots depend on the rotation.',
        phases: [{
          label: 'Concept', players: [{ id: 'mb', pos: 'middle', row: 'back', name: 'Middle Back', at: { x: 4.5, y: 7.6 }, info: { why: esc('Middle Back stays responsible for the deep part of the court.') } }],
          areas: [
            { kind: 'deep', at: { x: 4.5, y: 7.6 }, w: 5, h: 2.4, label: 'Deep court', labelAt: 'above' },
            { kind: 'middle', at: { x: 4.5, y: 4.2 }, r: 1.0, label: 'Middle' },
            { kind: 'tip', at: { x: 1.4, y: 3.2 }, r: 0.9, label: 'Short tips' },
            { kind: 'tip', at: { x: 7.6, y: 3.2 }, r: 0.9, label: 'Short tips' },
          ],
        }],
      });
      return d.destroy;
    },
  };
}

export { markerSVG };
