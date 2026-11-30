import { system } from '../../../content/system.js';
import { esc, section, icon, ph } from '../ui.js';
import { courtDiagram, legendHTML, markerSVG } from '../court.js';
import { pairingPhases } from './shared.js';

export function resetFlowHTML() {
  return `<ol class="flow" aria-label="Rotation reset steps">
    ${system.reset.steps.map((s, i) => `<li style="--i:${i}"><span>${esc(s)}</span></li>`).join('')}
  </ol>`;
}

export function routineHTML() {
  return `<div class="stepper" data-stepper>
    <div class="stepper-screen" aria-live="polite"></div>
    <div class="stepper-dots" role="group" aria-label="Routine steps">
      ${system.preServeRoutine.map((s, i) => `<button type="button" data-i="${i}" aria-label="Step ${i + 1}: ${esc(s.title)}"></button>`).join('')}
    </div>
    <div class="stepper-ctrl">
      <button type="button" class="btn-ic" data-d="-1">${icon('back')}<span>Back</span></button>
      <button type="button" class="btn-ic primary" data-d="1">${icon('step')}<span>Next</span></button>
    </div>
  </div>`;
}

export function mountStepper(root) {
  root.querySelectorAll('[data-stepper]').forEach((el) => {
    const steps = system.preServeRoutine;
    let i = 0;
    const draw = () => {
      const s = steps[i];
      el.querySelector('.stepper-screen').innerHTML = `<span class="st-n">${i + 1}<small>/${steps.length}</small></span><span class="st-t">${esc(s.title)}</span><span class="st-d">${esc(s.text)}</span>`;
      el.querySelectorAll('[data-i]').forEach((b) => b.setAttribute('aria-current', String(+b.dataset.i === i)));
      el.querySelector('[data-d="-1"]').disabled = i === 0;
      el.querySelector('[data-d="1"]').disabled = i === steps.length - 1;
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.i) i = +b.dataset.i;
      if (b.dataset.d) i = Math.max(0, Math.min(steps.length - 1, i + +b.dataset.d));
      draw();
    });
    draw();
  });
}

export function systemPage() {
  const sr = system.serveReceive;
  const html = `
  <header class="page-head band"><div class="wrap">
    <p class="eyebrow">System basics</p>
    <h1>How the 4–2 works</h1>
    <p class="lede">Two setters, two middles, two outsides. Each pair stays opposite, so the front row and the back row always have one of each.</p>
  </div></header>
  <div class="wrap with-toc"><aside class="toc" id="toc"></aside><div class="content">

  ${section('positions', 'Three positions, two of each', `
    <div class="pos-grid">
      ${system.positions.map((p) => `<article class="pos-card">
        <div class="pos-head">${markerSVG(p.id, 'front', { size: 40 })}<h3>${esc(p.name)}</h3></div>
        <p class="pos-zones"><span>Front row <b>Zone ${p.frontZone}</b></span><span>Back row <b>Zone ${p.backZone}</b></span></p>
        <p>${esc(p.summary)}</p>
        <ul class="list">${p.facts.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
      </article>`).join('')}
    </div>`)}

  ${section('pairs', 'Why the pairs stay opposite', `
    <div class="split">
      <div>
        <p class="big-p">${esc(system.pairingWhy)}</p>
        <div class="rowbox">
          <div><p class="rb-t">Front row</p><p>${system.positions.map((p) => markerSVG(p.id, 'front', { size: 28 }) + esc(p.name)).join(' ')}</p></div>
          <div><p class="rb-t">Back row</p><p>${system.positions.map((p) => markerSVG(p.id, 'back', { size: 28 }) + esc(p.name)).join(' ')}</p></div>
        </div>
        <p class="callout">The front-row setter is always the primary setter.</p>
        <p class="muted small">A pair is not two players standing next to each other. It is two players on opposite sides of the court, so one is always coming up to the front row while the other goes back.</p>
      </div>
      <div id="pair-court"></div>
    </div>`)}

  ${section('zones', 'The court and its zones', `
    <div class="split">
      <div>
        <p>The court is split into six zones. The numbers never change. Zones 2, 3 and 4 are the <b>front row</b>, along the net. Zones 1, 6 and 5 are the <b>back row</b>.</p>
        <p>When our team wins the serve back, everyone moves one zone clockwise. That is called <b>rotating</b>.</p>
        <h3 class="h-sm">Legal starting spots</h3>
        <p>${esc(system.legalBasics.rule)}</p>
        <p class="callout">You can move when: <b>${esc(system.legalBasics.moveWhen)}</b></p>
      </div>
      <div id="zones-court"></div>
    </div>`)}

  ${section('identify', 'Finding the rotation: “I got hands.”', `
    <p>The setter is the team’s rotation identifier. Before every serve, she calls <b>“${esc(system.handsCall)}”</b> The other players look at her, see which zone she is in, and know which rotation the team is in.</p>
    <p class="coach-only small">Which setter makes the call: ${system.handsCaller ? esc(system.handsCaller) : ph('system.js → handsCaller')}</p>
    ${routineHTML()}
    <p><a href="#rotations" class="more">Open the rotations ${icon('arrow')}</a></p>`)}

  ${section('reset', 'Reset after every rally', `
    <div class="warn"><p class="warn-t">${icon('alert')} The most common mistake</p><p>${esc(system.reset.problem)}</p></div>
    <p class="big-p"><b>${esc(system.reset.rule)}</b> ${esc(system.reset.reminder)}</p>
    ${resetFlowHTML()}`)}

  ${section('receive', 'Serve receive: the diamond', `
    <div class="split">
      <div>
        <p>${esc(sr.passers)} ${esc(sr.whySetterProtected)}</p>
        <p>${esc(sr.shape)}</p>
        <dl class="diamond-list">${sr.diamond.map((d) => `<div><dt>${esc(d.role)}</dt><dd>${esc(d.text)}</dd></div>`).join('')}</dl>
        <p class="muted">${esc(sr.rotationNote)}</p>
        <details class="more-d"><summary>What if the right player can’t legally start in the middle?</summary><p>${esc(sr.legalityNote)}</p></details>
      </div>
      <div id="diamond-court"></div>
    </div>`)}

  ${section('middle', 'Protect the middle', `
    <p class="motto sm">${esc(system.middlePhilosophy.motto)}</p>
    <ul class="list">${system.middlePhilosophy.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`)}

  ${section('setter', 'The setter and the second ball', `
    <div class="two">
      <div class="card"><h3 class="h-sm">Where she sets</h3><p>${esc(system.setterSpot.where)} ${esc(system.setterSpot.facing)}</p></div>
      <div class="card"><h3 class="h-sm">If she can play it</h3><p>If the ball comes to the setter and she can play it, she takes the second ball.</p></div>
      <div class="card accent"><h3 class="h-sm">If she can’t</h3><p>She calls <b>“${esc(system.setterOutCall)}”</b> Another player must take the second ball right away.</p></div>
    </div>`)}

  ${section('key', 'How to read our diagrams', `
    <p>Every diagram uses the same shapes and colors. Shapes and letters mean you never need to rely on color alone.</p>
    ${legendHTML()}`)}

  ${section('adapt', 'Learn it first, then adapt it', `
    <p class="motto sm">${esc(system.adaptations.motto)}</p>
    <p>${esc(system.adaptations.why)}</p>
    <p><a class="more" href="#coaching">Adapting the system (Coaching) ${icon('arrow')}</a></p>`)}
  </div></div>`;

  return {
    title: 'System',
    html,
    mount(root) {
      mountStepper(root);
      const a = courtDiagram(root.querySelector('#pair-court'), { title: 'The three pairs', caption: 'Press play to rotate.', phases: pairingPhases(6) });
      const b = courtDiagram(root.querySelector('#zones-court'), {
        title: 'Zone numbers', caption: 'Looking at the net from our side.',
        phases: [{ label: 'Zones', players: [], areas: [{ kind: 'front', at: { x: 4.5, y: 1.5 }, w: 8.6, h: 2.6, label: 'Front row: Zones 4 · 3 · 2' }, { kind: 'back', at: { x: 4.5, y: 6 }, w: 8.6, h: 5.6, label: 'Back row: Zones 5 · 6 · 1' }] }],
      });
      const c = courtDiagram(root.querySelector('#diamond-court'), {
        title: 'The diamond (concept)', caption: 'Who fills each spot depends on the rotation.',
        phases: [{
          label: 'Diamond', players: [],
          areas: [
            { kind: 'deep', at: { x: 4.5, y: 7.6 }, w: 3.4, h: 2.2, label: 'Deep · Middle Back' },
            { kind: 'middle', at: { x: 4.5, y: 4.6 }, r: 1.0, label: 'Middle' },
            { kind: 'side', at: { x: 1.4, y: 5.4 }, w: 2.2, h: 2.6, label: 'Side' },
            { kind: 'side', at: { x: 7.6, y: 5.4 }, w: 2.2, h: 2.6, label: 'Side' },
            { kind: 'target', at: { x: 6, y: 0.9 } },
          ],
          arrows: [],
        }],
      });
      return () => { a.destroy(); b.destroy(); c.destroy(); };
    },
  };
}
