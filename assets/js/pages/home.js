import { system } from '../../../content/system.js';
import { esc, icon } from '../ui.js';
import { courtDiagram } from '../court.js';
import { pairingPhases } from './shared.js';

export function homePage() {
  const entries = [
    ['system', 'Learn the System', 'The big ideas: positions, pairs, the middle, and the setter.', 'court'],
    ['rotations', 'View Rotations', 'All six rotations, each one a complete chapter.', 'rotate'],
    ['routes', 'Learn Routes', 'Where each player goes after the serve, step by step.', 'route'],
    ['player', 'My Job', 'Pick your position and rotation. See only what you need.', 'user'],
    ['coaching', 'Coaching', 'Find the problem, understand why, pick a drill.', 'whistle'],
    ['drills', 'Drills', 'Drills organized by the problem they fix.', 'drill'],
  ];
  return {
    title: 'Home',
    html: `
    <section class="hero band court-band">
      <div class="hero-grid">
        <div class="hero-copy">
          <p class="eyebrow">${esc(system.name)} · Youth volleyball</p>
          <h1 class="display">${esc(system.headline)}</h1>
          <p class="lede">${esc(system.intro)}</p>
          <div class="cta-row">
            <a class="btn btn-on-dark" href="#system">Learn the system ${icon('arrow')}</a>
            <a class="btn btn-ghost-dark" href="#rotations">View rotations</a>
          </div>
        </div>
        <div class="hero-court" id="home-court"></div>
      </div>
    </section>

    <section class="band">
      <div class="wrap">
        <h2 class="h-lg">The system, in the order it happens</h2>
        <p class="muted max">Every rally follows the same path. Learn these ten building blocks and you will always know what comes next.</p>
        <ol class="pillars">
          ${system.pillars.map((p, i) => `<li><span class="pn">${i + 1}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></li>`).join('')}
        </ol>
      </div>
    </section>

    <section class="band call-band">
      <div class="wrap call-grid">
        <div>
          <p class="eyebrow">Before every serve</p>
          <p class="call">“${esc(system.handsCall.replace(/\.$/, ''))}”</p>
          <p class="lede-sm">The setter calls it. Everyone finds her. Her zone tells the whole team which rotation we are in.</p>
          <a class="btn" href="#rotations">Practice the routine ${icon('arrow')}</a>
        </div>
        <ol class="routine">
          ${system.preServeRoutine.map((s, i) => `<li><span class="rn">${i + 1}</span><div><b>${esc(s.title)}</b><span>${esc(s.text)}</span></div></li>`).join('')}
        </ol>
      </div>
    </section>

    <section class="band">
      <div class="wrap">
        <h2 class="h-lg">Where do you want to go?</h2>
        <div class="entry-grid">
          ${entries.map(([h, t, d, ic]) => `<a class="entry" href="#${h}"><span class="entry-ic">${icon(ic)}</span><span class="entry-t">${esc(t)}</span><span class="entry-d">${esc(d)}</span><span class="entry-go">${icon('arrow')}</span></a>`).join('')}
        </div>
      </div>
    </section>

    <section class="band motto-band">
      <div class="wrap"><p class="motto">${esc(system.middlePhilosophy.motto)}</p><p class="muted">The middle of the court is always someone’s job. <a href="#system">Why it matters →</a></p></div>
    </section>`,
    mount(root) {
      const d = courtDiagram(root.querySelector('#home-court'), {
        title: 'Positional pairs',
        caption: 'Tap a player. Press play to rotate.',
        phases: pairingPhases(6),
      });
      return d.destroy;
    },
  };
}
