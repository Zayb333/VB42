import { rotations, patterns } from '../../../content/rotations.js';
import { system } from '../../../content/system.js';
import { situations } from '../../../content/situations.js';
import { drills } from '../../../content/drills.js';
import { offense } from '../../../content/play.js';
import { esc, ph, val, section, icon, isBlank, missingFields, countLeaves } from '../ui.js';
import { courtDiagram, PLAYER_IDS, PLAYER_META, playerName, markerSVG, describe, ZONES } from '../court.js';
import { rotationPhases, routeById } from './shared.js';
import { routineHTML, mountStepper, resetFlowHTML } from './system.js';

const P = (n, path) => `rotations.js → rotation ${n} → ${path}`;

export function completion(rot) {
  const missing = missingFields(rot).length;
  const total = countLeaves(rot);
  return Math.round(((total - missing) / total) * 100);
}

function rotChip(r, current) {
  return `<a class="rot-chip${r.number === current ? ' on' : ''}" href="#rotation-${r.number}" ${r.number === current ? 'aria-current="page"' : ''}>${r.number}</a>`;
}

export function rotationsIndexPage() {
  const html = `
  <header class="page-head band"><div class="wrap">
    <p class="eyebrow">Rotations</p>
    <h1>Six rotations. Three patterns. One routine.</h1>
    <p class="lede">Every rotation starts the same way: find the setter, work out the rotation, find your spot, wait for the serve.</p>
    <nav class="rot-chips" aria-label="Rotations">${rotations.map((r) => rotChip(r)).join('')}</nav>
  </div></header>
  <div class="wrap with-toc"><aside class="toc" id="toc"></aside><div class="content">

  ${section('all', 'Choose a rotation', `
    <div class="rot-grid">
      ${rotations.map((r) => `<a class="rot-card" href="#rotation-${r.number}">
        <span class="rot-n">${r.number}</span>
        <span class="rot-meta">
          <span>Setter starts in: <b>${r.identification.setterZone ? `Zone ${r.identification.setterZone}` : '—'}</b></span>
          <span>Pattern: <b>${r.pattern ?? '—'}</b></span>
        </span>
        <span class="coach-only meter" aria-label="${completion(r)}% of fields filled"><i style="width:${completion(r)}%"></i></span>
      </a>`).join('')}
    </div>`)}

  ${section('patterns', 'The three core patterns', `
    <p>Because the pairs always stay opposite, the team only needs three truly different rotation patterns. The other rotations repeat the same relationships as the pairs move around the court.</p>
    <div class="three">
      ${patterns.map((p) => `<article class="card pattern">
        <p class="pat-id">Pattern ${esc(p.id)}</p>
        <h3 class="h-sm">${p.name ? esc(p.name) : ph(`rotations.js → patterns → ${p.id}.name`, 'Name coming soon')}</h3>
        <p>${p.description ? esc(p.description) : ph(`rotations.js → patterns → ${p.id}.description`)}</p>
        <p class="small">Rotations: ${p.rotations.length ? p.rotations.map((n) => `<a href="#rotation-${n}">${n}</a>`).join(', ') : ph(`rotations.js → patterns → ${p.id}.rotations`, 'not set yet')}</p>
      </article>`).join('')}
    </div>`)}

  ${section('finder', 'Where is the setter?', `
    <p>Tap the zone where the setter is standing. The site tells you which rotation that is.</p>
    <div class="finder">
      <div class="finder-court" role="group" aria-label="Pick the setter's zone">
        ${[4, 3, 2, 5, 6, 1].map((z) => `<button type="button" data-z="${z}" class="${z <= 4 && z >= 2 ? 'fr' : 'br'}"><span>Zone</span><b>${z}</b></button>`).join('')}
        <span class="finder-net" aria-hidden="true">NET</span>
      </div>
      <div class="finder-out" aria-live="polite"><p class="muted">Pick a zone.</p></div>
    </div>`)}

  ${section('routine', 'The pre-serve routine', `
    <p>Do this before <b>every</b> serve. It takes a few seconds and stops most rotation mistakes before they happen.</p>
    ${routineHTML()}`)}

  ${section('reset', 'Reset after every rally', `
    <div class="warn"><p class="warn-t">${icon('alert')} Don’t start from where you finished</p><p>${esc(system.reset.problem)}</p></div>
    ${resetFlowHTML()}`)}
  </div></div>`;
  return {
    title: 'Rotations',
    html,
    mount(root) {
      mountStepper(root);
      const out = root.querySelector('.finder-out');
      root.querySelector('.finder-court').addEventListener('click', (e) => {
        const b = e.target.closest('[data-z]');
        if (!b) return;
        const z = +b.dataset.z;
        root.querySelectorAll('.finder-court button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        const hits = rotations.filter((r) => r.identification.setterZone === z);
        out.innerHTML = hits.length
          ? hits.map((r) => `<p class="finder-hit">Setter in Zone ${z} → <a href="#rotation-${r.number}">Rotation ${r.number} ${icon('arrow')}</a></p>`).join('')
          : `<p><b>Setter in Zone ${z}.</b></p>${ph('rotations.js → identification.setterZone (for each rotation)', 'Your coach will add which rotation this is.')}`;
      });
    },
  };
}

/* ---------------- One rotation ---------------- */

function playerCard(rot, id) {
  const p = rot.players[id];
  const m = PLAYER_META[id];
  const base = `players['${id}']`;
  const rel = p.relationships;
  const relRows = [['Beside', rel.beside], ['In front of', rel.inFrontOf], ['Behind', rel.behind], ['To the left of', rel.leftOf], ['To the right of', rel.rightOf]]
    .filter(([, v]) => !isBlank(v));
  return `<article class="pcard" data-player="${id}">
    <header>${markerSVG(m.pos, m.row, { size: 40 })}<div><h3>${esc(m.name)}</h3><p class="pc-start">Starts: <b>${p.start ? esc(describe(p.start)) : '—'}</b></p></div></header>
    <dl>
      <div class="field"><dt>Her spot compared with teammates</dt><dd>${relRows.length ? `<ul class="rel">${relRows.map(([k, v]) => `<li><span>${k}</span> ${esc(v)}</li>`).join('')}</ul>` : ph(P(rot.number, `${base}.relationships`))}</dd></div>
      <div class="field"><dt>In plain words</dt><dd>${val(p.legalNote, P(rot.number, `${base}.legalNote`))}</dd></div>
      <div class="field"><dt>Before serve contact, she cannot</dt><dd>${val(p.cannotBeforeServe, P(rot.number, `${base}.cannotBeforeServe`))}</dd></div>
      <div class="field"><dt>She may move</dt><dd>${val(p.mayMoveWhen, P(rot.number, `${base}.mayMoveWhen`))}</dd></div>
      <div class="field"><dt>Her job before the serve</dt><dd>${val(p.preServeJob, P(rot.number, `${base}.preServeJob`))}</dd></div>
      ${p.coachNotes ? `<div class="field coach-only"><dt>Coach notes</dt><dd>${val(p.coachNotes)}</dd></div>` : ''}
    </dl>
  </article>`;
}

function seeBtn(key, phases) {
  const i = phases.findIndex((p) => p.key === key);
  return i < 0 ? '' : `<button type="button" class="see" data-see="${i}">${icon('court')} See it on the court</button>`;
}

export function rotationPage(nStr) {
  const n = +nStr;
  const rot = rotations.find((r) => r.number === n);
  if (!rot) return null;
  const phases = rotationPhases(rot);
  const prev = rotations.find((r) => r.number === n - 1), next = rotations.find((r) => r.number === n + 1);
  const samePattern = rot.pattern ? rotations.filter((r) => r.pattern === rot.pattern && r.number !== n) : [];
  const sr = rot.serveReceive;
  const st = rot.setter;
  const anyRelease = Object.keys(rot.release.moves).length > 0;

  const passerList = sr.passers.length
    ? `<ul class="who">${sr.passers.map((id) => `<li>${markerSVG(PLAYER_META[id]?.pos, PLAYER_META[id]?.row, { size: 26 })}${esc(playerName(id))}</li>`).join('')}</ul>`
    : ph(P(n, 'serveReceive.passers'));
  const diamondRow = (k, label) => `<div><dt>${label}</dt><dd>${sr.diamond[k] ? esc(playerName(sr.diamond[k])) : ph(P(n, `serveReceive.diamond.${k}`))}</dd></div>`;

  const attackNames = Object.fromEntries(offense.attacks.map((a) => [a.id, a]));

  const html = `
  <header class="page-head band rot-head"><div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#rotations">Rotations</a> / <span>Rotation ${n}</span></nav>
    <div class="rot-title">
      <span class="rot-big">${n}</span>
      <div>
        <h1>Rotation ${n}${rot.title ? ` <span class="muted">· ${esc(rot.title)}</span>` : ''}</h1>
        <p class="lede">Setter starts in <b>${rot.identification.setterZone ? `Zone ${rot.identification.setterZone}` : '—'}</b>${rot.pattern ? ` · Pattern ${esc(rot.pattern)}` : ''}</p>
      </div>
    </div>
    <nav class="rot-chips" aria-label="Rotations">${rotations.map((r) => rotChip(r, n)).join('')}</nav>
  </div></header>

  <div class="wrap with-toc rot-page"><aside class="toc" id="toc"></aside><div class="content">
    <div class="rot-diagram" id="rot-dia"></div>

  ${section('where', 'Where we start', `
    <p class="big-p">${rot.identification.setterZone
      ? `When the setter calls <b>“${esc(system.handsCall)}”</b> and you see her in <b>Zone ${rot.identification.setterZone}</b>, we are in <b>Rotation ${n}</b>.`
      : `When the setter calls <b>“${esc(system.handsCall)}”</b>, find her zone. ${ph(P(n, 'identification.setterZone'), 'The setter’s zone for this rotation is coming soon.')}`}</p>
    <p>${val(rot.identification.explanation, P(n, 'identification.explanation'))}</p>
    ${samePattern.length ? `<p class="callout">Same pattern as ${samePattern.map((r) => `<a href="#rotation-${r.number}">Rotation ${r.number}</a>`).join(' and ')}. The same relationships repeat with the partners swapped.</p>` : ''}
  `, { kicker: 'A' })}

  ${section('before', 'Before the serve', `
    <p>Each player must be in her legal starting spot. Tap a card to find her on the court. ${seeBtn('before', phases)}</p>
    <div class="pcards">${PLAYER_IDS.map((id) => playerCard(rot, id)).join('')}</div>
  `, { kicker: 'B' })}

  ${section('receive', 'Serve-receive shape', `
    <p>${esc(system.serveReceive.passers)} ${esc(system.serveReceive.whySetterProtected)} ${seeBtn('receive', phases)}</p>
    <div class="two">
      <div class="card"><h3 class="h-sm">The four passers</h3>${passerList}</div>
      <div class="card"><h3 class="h-sm">The diamond</h3><dl class="diamond-list">
        ${diamondRow('deep', 'Deep')}${diamondRow('middle', 'Middle')}${diamondRow('left', 'Left side')}${diamondRow('right', 'Right side')}
      </dl></div>
    </div>
    ${sr.middleHelper ? `<p class="callout">${esc(sr.middleHelper)}</p>` : `<p class="small muted">If a front-row player can’t legally start in the middle, a legal back-row player covers the middle until the serve. ${ph(P(n, 'serveReceive.middleHelper'), 'Who does this here: coming soon')}</p>`}
    <p>${val(sr.explanation, P(n, 'serveReceive.explanation'))}</p>
  `, { kicker: 'C' })}

  ${section('release', 'When the serve is hit', `
    <p class="big-p">The moment the server contacts the ball, everyone is free to leave her starting spot and follow her route. ${seeBtn('release', phases)}</p>
    <p>${val(rot.release.summary, P(n, 'release.summary'))}</p>
    <ul class="moves">
      ${PLAYER_IDS.map((id) => {
        const mv = rot.release.moves[id];
        const routeIds = [...(rot.players[id].routeIds || []), ...(mv?.routeId ? [mv.routeId] : [])];
        const rts = [...new Set(routeIds)].map(routeById).filter(Boolean);
        return `<li>${markerSVG(PLAYER_META[id].pos, PLAYER_META[id].row, { size: 26 })}<b>${esc(playerName(id))}</b>
          <span>${mv?.to ? `Moves to ${esc(describe(mv.to))}.` : ''} ${mv?.note ? esc(mv.note) : ''} ${!mv && !anyRelease ? '' : ''}
          ${rts.map((r) => `<a href="#route-${r.id}" class="tag">${icon('route')} ${esc(r.title)}</a>`).join(' ')}
          ${!mv && !rts.length ? ph(P(n, `release.moves['${id}']`), 'Route coming soon') : ''}</span></li>`;
      }).join('')}
    </ul>
  `, { kicker: 'D' })}

  ${section('firstpass', 'First pass', `
    <div class="say"><p>Your job does not end when you pass the ball. As soon as the ball leaves your arms, start moving toward your next position. The other team may send the ball back immediately.</p></div>
    <p>${val(rot.firstPass.summary, P(n, 'firstPass.summary'))}</p>
    <ul class="moves">${PLAYER_IDS.map((id) => `<li>${markerSVG(PLAYER_META[id].pos, PLAYER_META[id].row, { size: 26 })}<b>${esc(playerName(id))}</b><span>${val(rot.firstPass.byPlayer[id], P(n, `firstPass.byPlayer['${id}']`))}</span></li>`).join('')}</ul>
  `, { kicker: 'E' })}

  ${section('setter', 'Setter', `
    <div class="two">
      <div class="card"><h3 class="h-sm">Where she is trying to get</h3><p>${esc(system.setterSpot.where)} ${esc(system.setterSpot.facing)}</p></div>
      <div class="card"><h3 class="h-sm">Who sets</h3><p>${st.who ? esc(playerName(st.who)) : `The front-row setter is always the primary setter. ${ph(P(n, 'setter.who'))}`}</p></div>
      <div class="card"><h3 class="h-sm">How she gets there</h3><p>${val(st.howSheGetsThere, P(n, 'setter.howSheGetsThere'))}</p></div>
      <div class="card"><h3 class="h-sm">What she watches</h3><p>${val(st.watches, P(n, 'setter.watches'))}</p></div>
      <div class="card"><h3 class="h-sm">If she gets the second ball</h3><p>If the ball comes to her and she can play it, she takes the second ball. ${st.ifSecondBall ? esc(st.ifSecondBall) : ''}</p></div>
      <div class="card accent"><h3 class="h-sm">If she can’t</h3><p>She calls <b>“${esc(system.setterOutCall)}”</b> Then: ${st.whoTakesSecondIfSetterOut ? esc(PLAYER_META[st.whoTakesSecondIfSetterOut] ? playerName(st.whoTakesSecondIfSetterOut) : st.whoTakesSecondIfSetterOut) + ' takes the second ball.' : ph(P(n, 'setter.whoTakesSecondIfSetterOut'), 'who takes the second ball is coming soon')}</p></div>
    </div>
    ${st.notes ? `<p class="coach-only">${esc(st.notes)}</p>` : ''}
  `, { kicker: 'F' })}

  ${section('attack', 'Attack', `
    <p>${seeBtn('attack', phases)}</p>
    <div class="atk-list">
      ${rot.attack.options.map((o) => {
        const a = attackNames[o.type] || { name: o.type, stage: 'core' };
        return `<article class="atk ${a.stage === 'advanced' ? 'adv' : ''}">
          <h3 class="h-sm">${esc(a.name)} ${a.stage === 'advanced' ? '<span class="badge">Later</span>' : ''}</h3>
          <p>${o.player ? esc(playerName(o.player)) : ph(P(n, `attack.options → ${o.type}.player`))}</p>
          ${o.note ? `<p class="small">${esc(o.note)}</p>` : ''}
        </article>`;
      }).join('')}
    </div>
    <p class="small muted">Attacks marked “Later” are introduced once the team is ready. <a href="#offense">About the offense</a></p>
  `, { kicker: 'G' })}

  ${section('coverage', 'Coverage', `
    <p>When a teammate attacks, the ball can come straight back. ${seeBtn('cover', phases)}</p>
    <div class="two">
      <div class="card"><h3 class="h-sm">Who covers the attacker</h3><p>${val(rot.coverage.whoCoversAttacker, P(n, 'coverage.whoCoversAttacker'))}</p></div>
      <div class="card mid"><h3 class="h-sm">Who protects the middle</h3><p>${val(rot.coverage.whoProtectsMiddle, P(n, 'coverage.whoProtectsMiddle'))}</p></div>
    </div>
    <p>${val(rot.coverage.summary, P(n, 'coverage.summary'))}</p>
  `, { kicker: 'H' })}

  ${section('defense', 'Defense', `
    <p>Where players go when the other team has an organized attack. ${seeBtn('defense', phases)}</p>
    <div class="two">
      <div class="card"><h3 class="h-sm">Deep court</h3><p>${esc(playerName(rot.defense.deep))} stays responsible for deep court.</p></div>
      <div class="card mid"><h3 class="h-sm">Middle</h3><p>${val(rot.defense.whoProtectsMiddle, P(n, 'defense.whoProtectsMiddle'))}</p></div>
      <div class="card"><h3 class="h-sm">Short balls</h3><p>${val(rot.defense.shortBalls, P(n, 'defense.shortBalls'))}</p></div>
    </div>
    <p>${val(rot.defense.summary, P(n, 'defense.summary'))}</p>
  `, { kicker: 'I' })}

  ${section('quick', 'Quick situations', `
    <p>What to do in this rotation when the rally gets messy. The general rule for each is on the <a href="#situations">Situations</a> page.</p>
    <div class="sit-mini">
      ${situations.map((s) => `<details><summary>${esc(s.title)}</summary>
        <p>${val(rot.situations[s.id], P(n, `situations['${s.id}']`), 'Rotation-specific guidance coming soon')}</p>
        ${s.do ? `<p class="small muted">General rule: ${esc(s.do)}</p>` : ''}
      </details>`).join('')}
    </div>
  `, { kicker: 'J' })}

  ${section('check', 'Rotation quick check', `
    <ol class="quick">${['Start', 'Serve contact', 'First pass', 'Move', 'Set', 'Attack', 'Cover', 'Defend'].map((s) => `<li><span>${s}</span></li>`).join('')}</ol>
    <div class="coach-only">
      <h3 class="h-sm">Coach notes</h3><p>${val(rot.coachNotes, P(n, 'coachNotes'))}</p>
      <h3 class="h-sm">Common mistakes</h3>${val(rot.commonMistakes, P(n, 'commonMistakes'))}
      <h3 class="h-sm">Drills for this rotation</h3>
      ${(() => { const ds = drills.filter((d) => rot.drillIds.includes(d.id) || (d.rotations || []).includes(n)); return ds.length ? `<ul class="list">${ds.map((d) => `<li><a href="#drill-${d.id}">${esc(d.title)}</a></li>`).join('')}</ul>` : ph(P(n, 'drillIds')); })()}
    </div>
  `, { kicker: 'K' })}

    <nav class="pager">
      ${prev ? `<a href="#rotation-${prev.number}">${icon('back')} Rotation ${prev.number}</a>` : '<span></span>'}
      ${next ? `<a href="#rotation-${next.number}">Rotation ${next.number} ${icon('arrow')}</a>` : '<span></span>'}
    </nav>
  </div></div>`;

  return {
    title: `Rotation ${n}`,
    html,
    mount(root) {
      const host = root.querySelector('#rot-dia');
      const d = courtDiagram(host, {
        title: `Rotation ${n} on the court`,
        caption: 'Tap a player to see her job.',
        phases,
        emptyText: 'Player positions for this rotation haven’t been entered yet.<span class="coach-only"> Add <code>start</code> locations in content/rotations.js.</span>',
      });
      root.addEventListener('click', (e) => {
        const see = e.target.closest('[data-see]');
        if (see) { d.go(+see.dataset.see); host.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
        const card = e.target.closest('[data-player]');
        if (card && !e.target.closest('a')) { d.select(card.dataset.player); }
      });
      return d.destroy;
    },
  };
}
