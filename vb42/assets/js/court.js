/*
 * COURT DIAGRAM ENGINE
 * --------------------
 * A clean 2D SVG half-court (our side, net at the top) with:
 *   - zone numbers, attack line, net
 *   - player markers: shape + letter + color (never color alone)
 *   - phases (Before serve → Serve contact → ...) with tweened movement
 *   - Play / Pause / Step / Back / Reset controls
 *   - tap a marker to see who she is, where she starts, where she moves, and why
 *   - optional tilted "3D" view (CSS perspective, no WebGL needed)
 *   - an always-available text description, so nothing depends on animation
 *
 * Coordinates are in meters: x from the left sideline (0–9) looking at the net,
 * y back from the net (0–9). Negative y = the other side of the net.
 */
import { esc, reducedMotion, icon } from './ui.js';

const U = 100; // svg units per meter
const R = 46; // marker radius

export const ZONES = {
  4: { x: 1.5, y: 1.5 }, 3: { x: 4.5, y: 1.5 }, 2: { x: 7.5, y: 1.5 },
  5: { x: 1.5, y: 6 }, 6: { x: 4.5, y: 6 }, 1: { x: 7.5, y: 6 },
};
export const SET_SPOT = { x: 6, y: 0.9, label: 'Setting spot' };

export const POS = {
  setter: { name: 'Setter', letter: 'S', shape: 'circle' },
  middle: { name: 'Middle', letter: 'M', shape: 'square' },
  outside: { name: 'Outside', letter: 'O', shape: 'hex' },
  other: { name: 'Player', letter: 'P', shape: 'circle' },
  coach: { name: 'Coach', letter: 'C', shape: 'diamond' },
};

export const PLAYER_IDS = ['setter-front', 'middle-front', 'outside-front', 'setter-back', 'middle-back', 'outside-back'];
export const PLAYER_META = {
  'setter-front': { pos: 'setter', row: 'front', name: 'Front-row Setter' },
  'middle-front': { pos: 'middle', row: 'front', name: 'Front-row Middle' },
  'outside-front': { pos: 'outside', row: 'front', name: 'Front-row Outside' },
  'setter-back': { pos: 'setter', row: 'back', name: 'Back-row Setter' },
  'middle-back': { pos: 'middle', row: 'back', name: 'Middle Back' },
  'outside-back': { pos: 'outside', row: 'back', name: 'Back-row Outside' },
};
export const playerName = (id) => PLAYER_META[id]?.name || id;

/** Normalize a location: 5 | {zone:5} | {x,y} | {zone, x?, y?, label?} */
export function pt(p) {
  if (p == null) return null;
  if (typeof p === 'number') return ZONES[p] ? { ...ZONES[p] } : null;
  if (p.zone != null) {
    const z = ZONES[p.zone];
    if (!z) return null;
    return { x: p.x ?? z.x, y: p.y ?? z.y, label: p.label, zone: p.zone };
  }
  if (typeof p.x === 'number' && typeof p.y === 'number') return { ...p };
  return null;
}

export function describe(p) {
  const q = pt(p);
  if (!q) return 'not set';
  if (q.label) return q.label;
  if (q.y < 0) return 'the other side of the net';
  if (Math.hypot(q.x - SET_SPOT.x, q.y - SET_SPOT.y) < 0.45) return 'the setting spot (between Zones 2 and 3)';
  let best = null, bd = Infinity;
  for (const [z, c] of Object.entries(ZONES)) {
    const d = (c.x - q.x) ** 2 + (c.y - q.y) ** 2;
    if (d < bd) { bd = d; best = z; }
  }
  return bd < 0.36 ? `Zone ${best}` : `near Zone ${best}`;
}

function shape(kind, r = R) {
  if (kind === 'square') return `<rect class="mk-body" x="${-r * 0.9}" y="${-r * 0.9}" width="${r * 1.8}" height="${r * 1.8}" rx="${r * 0.32}"/>`;
  if (kind === 'hex') {
    const pts = Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i + Math.PI / 6;
      return `${(Math.cos(a) * r * 1.06).toFixed(1)},${(Math.sin(a) * r * 1.06).toFixed(1)}`;
    }).join(' ');
    return `<polygon class="mk-body" points="${pts}"/>`;
  }
  if (kind === 'diamond') return `<polygon class="mk-body" points="0,${-r} ${r},0 0,${r} ${-r},0"/>`;
  return `<circle class="mk-body" r="${r}"/>`;
}

/** A standalone marker SVG (used in legends and cards). */
export function markerSVG(pos, row = 'front', { label, size = 30, ghost = false } = {}) {
  const P = POS[pos] || POS.other;
  const l = label ?? P.letter;
  return `<svg class="mk-solo" width="${size}" height="${size}" viewBox="-56 -56 112 112" aria-hidden="true">
    <g class="mk pos-${pos} ${row}${ghost ? ' ghost' : ''}">${shape(P.shape)}<text class="mk-l${l.length > 1 ? ' sm' : ''}" dy="0.35em">${esc(l)}</text></g></svg>`;
}

const ARROW_KINDS = ['move', 'pass', 'set', 'attack', 'cover', 'serve', 'face'];

function defs(uid) {
  return `<defs>
    ${ARROW_KINDS.map((k) => `<marker id="${uid}-a-${k}" class="ah ah-${k}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z"/></marker>`).join('')}
    <pattern id="${uid}-hatch" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="22" height="22" class="hatch-bg"/><line x1="0" y1="0" x2="0" y2="22" class="hatch-line"/></pattern>
  </defs>`;
}

function courtBase(uid, opp) {
  const top = opp ? -190 : -70;
  // Zone numbers sit in the bottom-right corner of each zone so markers never cover them.
  const zones = Object.entries(ZONES).map(([z, c]) =>
    `<text class="zone-n" x="${c.x * U + 128}" y="${c.y < 3 ? 282 : 880}" text-anchor="end">${z}</text>`).join('');
  return `
    <rect class="free" x="-70" y="${top}" width="1040" height="${1040 - top}"/>
    ${opp ? `<rect class="floor opp" x="0" y="${top}" width="900" height="${-top}"/>` : ''}
    <rect class="floor" x="0" y="0" width="900" height="900"/>
    <rect class="front-zone" x="0" y="0" width="900" height="300"/>
    <g class="grid">
      <line x1="300" y1="0" x2="300" y2="900"/><line x1="600" y1="0" x2="600" y2="900"/>
    </g>
    <rect class="lines" x="0" y="0" width="900" height="900"/>
    <line class="lines attack" x1="0" y1="300" x2="900" y2="300"/>
    ${zones}
    <text class="court-lbl" x="14" y="290">Attack line</text>
    <g class="net"><rect x="-40" y="-14" width="980" height="28" rx="6"/><line x1="-40" y1="0" x2="940" y2="0"/></g>
    <text class="court-lbl net-lbl" x="450" y="-24" text-anchor="middle">NET</text>`;
}

function arrowPath(a) {
  const f = pt(a.from), t = pt(a.to), v = a.via ? pt(a.via) : null;
  if (!f || !t) return '';
  const fx = f.x * U, fy = f.y * U, tx = t.x * U, ty = t.y * U;
  const cx = v ? v.x * U : null, cy = v ? v.y * U : null;
  // shorten each end so arrows don't sit under markers
  const sh = (x1, y1, x2, y2, d) => {
    const L = Math.hypot(x2 - x1, y2 - y1) || 1;
    return [x1 + ((x2 - x1) / L) * d, y1 + ((y2 - y1) / L) * d];
  };
  const startPad = a.padStart ?? (a.kind === 'serve' ? 30 : R + 8);
  const endPad = a.padEnd ?? R + 14;
  const [sx, sy] = v ? sh(fx, fy, cx, cy, startPad) : sh(fx, fy, tx, ty, startPad);
  const [ex, ey] = v ? sh(tx, ty, cx, cy, endPad) : sh(tx, ty, fx, fy, endPad);
  const d = v ? `M${sx},${sy} Q${cx},${cy} ${ex},${ey}` : `M${sx},${sy} L${ex},${ey}`;
  const mx = v ? (sx + 2 * cx + ex) / 4 : (sx + ex) / 2;
  const my = v ? (sy + 2 * cy + ey) / 4 : (sy + ey) / 2;
  return { d, mx, my };
}

function areaSVG(a, uid) {
  const c = pt(a.at);
  if (!c) return '';
  const x = c.x * U, y = c.y * U;
  let body = '';
  if (a.kind === 'target') {
    body = `<g class="area target"><circle cx="${x}" cy="${y}" r="70"/><circle cx="${x}" cy="${y}" r="38"/><circle cx="${x}" cy="${y}" r="8"/></g>`;
  } else if (a.w) {
    body = `<rect class="area ${esc(a.kind)}" x="${x - (a.w * U) / 2}" y="${y - (a.h * U) / 2}" width="${a.w * U}" height="${a.h * U}" rx="40" ${a.kind === 'middle' ? `fill="url(#${uid}-hatch)"` : ''}/>`;
  } else {
    body = `<circle class="area ${esc(a.kind)}" cx="${x}" cy="${y}" r="${(a.r || 1.2) * U}" ${a.kind === 'middle' ? `fill="url(#${uid}-hatch)"` : ''}/>`;
  }
  const ly = a.labelAt === 'above' ? y - ((a.r || a.h / 2 || 1) * U) - 16 : y + 6;
  const label = a.label ? `<text class="area-lbl" x="${x}" y="${ly}" text-anchor="middle">${esc(a.label)}</text>` : '';
  return body + label;
}

let uidN = 0;

/**
 * Mount an interactive diagram.
 * spec = {
 *   title, caption, opponent: bool, emptyText,
 *   phases: [{ label, note, players: [{ id, label, name, pos, row, at, info:{start,move,why} }],
 *              arrows: [{ from, to, via, kind, label }], areas: [{ kind, at, r | w,h, label }],
 *              autoMoves: true }]
 * }
 */
export function courtDiagram(host, spec) {
  const uid = `cd${++uidN}`;
  const phases = spec.phases?.length ? spec.phases : [{ label: '', players: [] }];
  const multi = phases.length > 1;
  const opp = !!spec.opponent;
  const top = opp ? -190 : -70;

  // Union of players across phases so markers persist and can tween.
  const roster = new Map();
  phases.forEach((ph) => (ph.players || []).forEach((p) => { if (!roster.has(p.id)) roster.set(p.id, p); }));

  host.innerHTML = `
  <figure class="dia" aria-labelledby="${uid}-t">
    <figcaption class="dia-head">
      <span class="dia-title" id="${uid}-t">${esc(spec.title || 'Court diagram')}</span>
      ${spec.caption ? `<span class="dia-cap">${esc(spec.caption)}</span>` : ''}
    </figcaption>
    ${multi ? `<div class="dia-phases" role="group" aria-label="Steps">${phases.map((p, i) =>
      `<button type="button" class="chip" data-ph="${i}" aria-pressed="false"><b>${i + 1}</b> ${esc(p.label)}</button>`).join('')}</div>` : ''}
    <div class="dia-stage">
      <div class="dia-tilt">
        <svg viewBox="-70 ${top} 1040 ${1040 - top}" role="img" aria-labelledby="${uid}-t" class="court">
          ${defs(uid)}${courtBase(uid, opp)}
          <g class="L-areas"></g><g class="L-ghosts"></g><g class="L-arrows"></g><g class="L-players"></g><g class="L-labels"></g>
        </svg>
      </div>
      <div class="dia-empty" hidden></div>
    </div>
    <div class="dia-ctrl">
      ${multi ? `
        <button type="button" class="btn-ic" data-act="reset" aria-label="Reset">${icon('reset')}<span>Reset</span></button>
        <button type="button" class="btn-ic" data-act="back" aria-label="Step back">${icon('back')}<span>Back</span></button>
        <button type="button" class="btn-ic primary" data-act="play" aria-label="Play">${icon('play')}<span>Play</span></button>
        <button type="button" class="btn-ic" data-act="step" aria-label="Step forward">${icon('step')}<span>Step</span></button>` : ''}
      <button type="button" class="btn-ic" data-act="tilt" aria-pressed="false" aria-label="Tilted view">${icon('cube')}<span>Tilt</span></button>
    </div>
    <p class="dia-note" aria-live="polite"></p>
    <div class="dia-info" aria-live="polite" hidden></div>
    <details class="dia-text"><summary>Read this diagram as text</summary><div></div></details>
  </figure>`;

  const svg = host.querySelector('svg');
  const L = (n) => svg.querySelector('.L-' + n);
  const note = host.querySelector('.dia-note');
  const info = host.querySelector('.dia-info');
  const empty = host.querySelector('.dia-empty');

  // Build persistent markers
  const shown = new Map(); // id -> {x,y} currently displayed (svg units)
  L('players').innerHTML = [...roster.values()].map((p) => {
    const P = POS[p.pos] || POS.other;
    const l = p.label ?? P.letter;
    return `<g class="mk pos-${esc(p.pos || 'other')} ${esc(p.row || 'front')}" data-id="${esc(p.id)}" role="button" tabindex="0"
      aria-label="${esc(p.name || P.name)}">${shape(P.shape)}<text class="mk-l${l.length > 1 ? ' sm' : ''}" dy="0.35em">${esc(l)}</text></g>`;
  }).join('');

  let cur = -1, timer = null, selected = null, raf = null;

  const posIn = (i, id) => {
    const p = (phases[i]?.players || []).find((q) => q.id === id);
    return p ? pt(p.at) : null;
  };

  function setMarker(g, x, y) { g.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`); }

  function tween(targets, animate) {
    cancelAnimationFrame(raf);
    const items = [...L('players').children].map((g) => {
      const id = g.dataset.id;
      const to = targets.get(id);
      g.classList.toggle('off', !to);
      if (!to) return null;
      const from = shown.get(id) || to;
      return { g, id, from, to };
    }).filter(Boolean);
    const dur = animate && !reducedMotion() ? 850 : 0;
    const t0 = performance.now();
    const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
    const frame = (now) => {
      const k = dur ? Math.min(1, (now - t0) / dur) : 1;
      const e = ease(k);
      for (const it of items) {
        const x = it.from.x + (it.to.x - it.from.x) * e, y = it.from.y + (it.to.y - it.from.y) * e;
        setMarker(it.g, x, y);
        shown.set(it.id, { x, y });
      }
      if (k < 1) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  }

  function renderPhase(i, animate = true) {
    i = Math.max(0, Math.min(phases.length - 1, i));
    const prev = cur;
    cur = i;
    const ph = phases[i];
    host.querySelectorAll('[data-ph]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.ph === i)));

    // Areas
    L('areas').innerHTML = (ph.areas || []).map((a) => areaSVG(a, uid)).join('');

    // Auto movement arrows + ghosts from previous phase
    const arrows = [...(ph.arrows || [])];
    const ghosts = [];
    if (i > 0 && ph.autoMoves !== false) {
      for (const p of ph.players || []) {
        const a = posIn(i - 1, p.id), b = pt(p.at);
        if (a && b && Math.hypot(a.x - b.x, a.y - b.y) > 0.25) {
          arrows.unshift({ from: a, to: b, kind: 'move', via: p.via });
          ghosts.push({ p, at: a });
        }
      }
    }
    L('ghosts').innerHTML = ghosts.map(({ p, at }) => {
      const P = POS[p.pos] || POS.other;
      return `<g class="mk ghost pos-${esc(p.pos || 'other')}" transform="translate(${at.x * U},${at.y * U})">${shape(P.shape)}</g>`;
    }).join('');
    const labels = [];
    L('arrows').innerHTML = arrows.map((a) => {
      const g = arrowPath(a);
      if (!g) return '';
      if (a.label) labels.push(`<text class="arrow-lbl k-${esc(a.kind)}" x="${g.mx}" y="${g.my - 14}" text-anchor="middle">${esc(a.label)}</text>`);
      return `<path class="arrow k-${esc(a.kind || 'move')}${animate && !reducedMotion() ? ' draw' : ''}" d="${g.d}" marker-end="url(#${uid}-a-${esc(a.kind || 'move')})" pathLength="100"/>`;
    }).join('');
    L('labels').innerHTML = labels.join('');

    // Markers
    const targets = new Map();
    for (const p of ph.players || []) {
      const q = pt(p.at);
      if (q) targets.set(p.id, { x: q.x * U, y: q.y * U });
      const g = L('players').querySelector(`[data-id="${CSS.escape(p.id)}"]`);
      if (g && p.row) { g.classList.toggle('front', p.row === 'front'); g.classList.toggle('back', p.row === 'back'); }
    }
    if (ph.ball) {
      const b = pt(ph.ball);
      if (b) L('labels').insertAdjacentHTML('beforeend', `<g transform="translate(${b.x * U},${b.y * U})"><circle class="ball" r="22"/><path class="ball-seam" d="M-22,0 Q0,-12 22,0 M-6,-21 Q8,0 -6,21"/></g>`);
    }
    tween(targets, animate && prev !== -1);

    // Empty state
    const hasAny = targets.size > 0;
    empty.hidden = hasAny || !spec.emptyText;
    empty.innerHTML = spec.emptyText ? `<p>${spec.emptyText}</p>` : '';

    note.innerHTML = multi || ph.note
      ? `${multi ? `<b>Step ${i + 1} of ${phases.length}: ${esc(ph.label)}.</b> ` : ''}${ph.note ? esc(ph.note) : ''}` : '';
    note.hidden = !note.innerHTML;
    if (selected) showInfo(selected);
    updateButtons();
  }

  function updateButtons() {
    const play = host.querySelector('[data-act=play]');
    if (!play) return;
    play.innerHTML = timer ? `${icon('pause')}<span>Pause</span>` : `${icon('play')}<span>Play</span>`;
    play.setAttribute('aria-label', timer ? 'Pause' : 'Play');
    host.querySelector('[data-act=back]').disabled = cur === 0;
    host.querySelector('[data-act=step]').disabled = cur === phases.length - 1;
  }

  function stop() { clearInterval(timer); timer = null; updateButtons(); }
  function play() {
    if (timer) return stop();
    if (cur >= phases.length - 1) renderPhase(0, false);
    timer = setInterval(() => {
      if (cur >= phases.length - 1) return stop();
      renderPhase(cur + 1);
    }, 2300);
    renderPhase(cur + 1);
  }

  function showInfo(id) {
    selected = id;
    L('players').querySelectorAll('.mk').forEach((g) => g.classList.toggle('sel', g.dataset.id === id));
    const p = (phases[cur].players || []).find((q) => q.id === id) || roster.get(id);
    if (!p) return;
    const P = POS[p.pos] || POS.other;
    const inf = p.info || {};
    const rows = [
      ['Where she is now', esc(describe(posIn(cur, id)))],
      inf.start ? ['Starts', inf.start] : null,
      inf.move ? ['Moves', inf.move] : null,
      inf.why ? ['Why', inf.why] : null,
    ].filter(Boolean);
    info.hidden = false;
    info.innerHTML = `<div class="info-head">${markerSVG(p.pos || 'other', p.row, { label: p.label, size: 34 })}
      <div><p class="info-name">${esc(p.name || P.name)}</p>${p.row ? `<p class="info-sub">${p.row === 'front' ? 'Front row' : 'Back row'} · ${esc(P.name)}</p>` : ''}</div>
      <button type="button" class="x" aria-label="Close">${icon('x')}</button></div>
      <dl>${rows.map(([k, v]) => `<div class="field"><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
    info.querySelector('.x').onclick = () => { selected = null; info.hidden = true; L('players').querySelectorAll('.mk').forEach((g) => g.classList.remove('sel')); };
  }

  // Text alternative
  host.querySelector('.dia-text div').innerHTML = phases.map((ph, i) => {
    const items = (ph.players || []).map((p) => {
      const now = pt(p.at);
      const before = i > 0 ? posIn(i - 1, p.id) : null;
      const moved = before && now && Math.hypot(before.x - now.x, before.y - now.y) > 0.25;
      return `<li><b>${esc(p.name || p.id)}</b>: ${moved ? `moves from ${esc(describe(before))} to ${esc(describe(now))}` : esc(describe(now))}</li>`;
    });
    (ph.arrows || []).forEach((a) => a.label && items.push(`<li>${esc(a.label)}: from ${esc(describe(a.from))} to ${esc(describe(a.to))}</li>`));
    (ph.areas || []).forEach((a) => a.label && items.push(`<li>Area — ${esc(a.label)}: ${esc(describe(a.at))}</li>`));
    return `${multi ? `<h4>Step ${i + 1}: ${esc(ph.label)}</h4>` : ''}${ph.note ? `<p>${esc(ph.note)}</p>` : ''}
      ${items.length ? `<ul>${items.join('')}</ul>` : `<p>${spec.emptyText ? 'No positions entered yet.' : ''}</p>`}`;
  }).join('');

  // Events
  host.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b?.dataset.ph) { stop(); renderPhase(+b.dataset.ph); return; }
    const act = b?.dataset.act;
    if (act === 'play') play();
    else if (act === 'step') { stop(); renderPhase(cur + 1); }
    else if (act === 'back') { stop(); renderPhase(cur - 1); }
    else if (act === 'reset') { stop(); renderPhase(0, false); }
    else if (act === 'tilt') {
      const on = host.querySelector('.dia-tilt').classList.toggle('on');
      b.setAttribute('aria-pressed', String(on));
    }
    const mk = e.target.closest('.L-players .mk');
    if (mk) showInfo(mk.dataset.id);
  });
  host.addEventListener('keydown', (e) => {
    const mk = e.target.closest?.('.L-players .mk');
    if (mk && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); showInfo(mk.dataset.id); }
  });

  renderPhase(0, false);
  return { destroy: () => { stop(); cancelAnimationFrame(raf); }, go: (i) => renderPhase(i), select: showInfo };
}

/** The visual key / legend, as HTML. */
export function legendHTML({ compact = false } = {}) {
  const arrow = (k, label) => `<li><svg width="46" height="16" viewBox="0 0 46 16" aria-hidden="true" class="lg-arrow"><line class="arrow k-${k}" x1="2" y1="8" x2="36" y2="8"/><path class="ahs k-${k}" d="M34,2 L44,8 L34,14 z"/></svg>${label}</li>`;
  return `<ul class="legend${compact ? ' compact' : ''}">
    <li>${markerSVG('setter', 'front')}Setter (circle)</li>
    <li>${markerSVG('middle', 'front')}Middle (square)</li>
    <li>${markerSVG('outside', 'front')}Outside (hexagon)</li>
    <li>${markerSVG('setter', 'back', { label: 'S' })}Back row: white fill</li>
    <li>${markerSVG('setter', 'front', { ghost: true })}Where she started</li>
    ${compact ? '' : `<li><svg width="30" height="30" viewBox="-50 -50 100 100" aria-hidden="true"><circle class="ball" r="22"/><path class="ball-seam" d="M-22,0 Q0,-12 22,0 M-6,-21 Q8,0 -6,21"/></svg>Ball</li>`}
    ${arrow('move', 'Player movement')}
    ${arrow('pass', 'Pass')}
    ${arrow('set', 'Set')}
    ${arrow('attack', 'Attack')}
    ${compact ? '' : arrow('cover', 'Coverage')}
    <li><svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><rect x="3" y="3" width="24" height="24" rx="8" class="lg-middle"/></svg>Middle responsibility</li>
    ${compact ? '' : `<li><svg width="30" height="30" viewBox="-15 -15 30 30" aria-hidden="true"><g class="area target"><circle r="13"/><circle r="7"/><circle r="2"/></g></svg>Setter target</li>`}
    ${compact ? '' : `<li><svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><rect x="3" y="3" width="24" height="24" rx="8" class="area deep"/></svg>Deep-court responsibility</li>`}
  </ul>`;
}
