// Diagram builders shared by several pages.
import { ZONES, PLAYER_IDS, PLAYER_META, playerName, pt, describe } from '../court.js';
import { esc, val, ph, isBlank } from '../ui.js';
import { system } from '../../../content/system.js';
import { routes } from '../../../content/routes.js';

// Clockwise rotation: the player in Zone 2 moves to Zone 1, 1→6, 6→5, 5→4, 4→3, 3→2.
const NEXT = { 2: 1, 1: 6, 6: 5, 5: 4, 4: 3, 3: 2 };

/**
 * The positional pairs from the brief (Setter 2 & 5, Middle 3 & 6, Outside 4 & 1),
 * shown rotating one spot at a time. Demonstrates that each pair stays opposite and
 * the front row always holds one Setter, one Middle and one Outside.
 * Steps are not labeled with rotation numbers: that mapping is supplied by the coach.
 */
export function pairingPhases(turns = 6) {
  const start = [];
  for (const p of system.positions) {
    start.push({ id: `${p.id}-a`, pos: p.id, zone: p.frontZone, name: `${p.name} A` });
    start.push({ id: `${p.id}-b`, pos: p.id, zone: p.backZone, name: `${p.name} B` });
  }
  const phases = [];
  let cur = start.map((s) => ({ ...s }));
  for (let t = 0; t < turns; t++) {
    const players = cur.map((s) => ({
      id: s.id, pos: s.pos, name: s.name, at: { zone: s.zone },
      row: [2, 3, 4].includes(s.zone) ? 'front' : 'back',
      info: { start: esc(`Zone ${s.zone}`), why: esc(`Her partner, ${s.name.endsWith('A') ? s.name.replace(/A$/, 'B') : s.name.replace(/B$/, 'A')}, is always directly opposite her.`) },
    }));
    const pairLines = system.positions.map((p) => {
      const a = cur.find((s) => s.id === `${p.id}-a`), b = cur.find((s) => s.id === `${p.id}-b`);
      return { from: { zone: a.zone }, to: { zone: b.zone }, kind: 'pair', padStart: 50, padEnd: 50 };
    });
    phases.push({
      label: t === 0 ? 'Pairs' : `Rotate ×${t}`,
      note: t === 0
        ? 'Each pair stands opposite each other: Setters in Zones 2 and 5, Middles in 3 and 6, Outsides in 4 and 1.'
        : 'Everyone moves one spot clockwise. Partners are still opposite, and the front row still has one Setter, one Middle and one Outside.',
      players,
      arrows: pairLines,
    });
    cur = cur.map((s) => ({ ...s, zone: NEXT[s.zone] }));
  }
  return phases;
}

/** Player info for markers in a rotation diagram. */
function rotInfo(rot, id) {
  const p = rot.players[id];
  const base = `rotations.js → rotation ${rot.number} → players['${id}']`;
  const moveTo = rot.release.moves[id]?.to;
  return {
    start: p.start ? esc(describe(p.start)) : ph(`${base}.start`),
    move: moveTo ? esc(`to ${describe(moveTo)}`) : (p.playerSays.whenServeHit ? esc(p.playerSays.whenServeHit) : ph(`${base}.playerSays.whenServeHit`)),
    why: p.legalNote ? esc(p.legalNote) : ph(`${base}.legalNote`, 'Explanation coming soon'),
  };
}

/** Build the phases for one rotation from its data. Only phases with data appear. */
export function rotationPhases(rot, { focus } = {}) {
  const mk = (id, at) => ({ id, ...PLAYER_META[id], at, info: rotInfo(rot, id), focus: focus === id });
  const list = (getAt) => PLAYER_IDS.map((id) => { const at = getAt(id); return at && pt(at) ? mk(id, at) : null; }).filter(Boolean);

  const startAt = (id) => rot.players[id].start;
  const recvAt = (id) => rot.serveReceive.positions[id] || startAt(id);
  const relAt = (id) => rot.release.moves[id]?.to || recvAt(id);
  const atkAt = (id) => rot.attack.positions[id] || relAt(id);
  const covAt = (id) => rot.coverage.positions[id] || atkAt(id);
  const defAt = (id) => rot.defense.positions[id] || startAt(id);

  const phases = [];
  const before = list(startAt);
  if (before.length) phases.push({ key: 'before', label: 'Before the serve', note: 'Everyone in her legal starting spot. Nobody moves yet.', players: before });
  if (Object.keys(rot.serveReceive.positions).length) {
    const d = rot.serveReceive.diamond;
    phases.push({
      key: 'receive', label: 'Serve-receive shape', note: 'The four passers make the diamond. The setter is not a passer.',
      players: list(recvAt), autoMoves: true,
      areas: d.middle && pt(recvAt(d.middle)) ? [{ kind: 'middle', at: recvAt(d.middle), r: 1.1, label: 'Middle' }] : [],
    });
  }
  if (Object.keys(rot.release.moves).length) phases.push({ key: 'release', label: 'Serve contact', note: 'The server hits the ball. Now everyone may leave her starting spot.', players: list(relAt), areas: [{ kind: 'target', at: { x: 6, y: 0.9 } }] });
  if (Object.keys(rot.attack.positions).length) phases.push({ key: 'attack', label: 'Attack', players: list(atkAt) });
  if (Object.keys(rot.coverage.positions).length) phases.push({ key: 'cover', label: 'Coverage', players: list(covAt) });
  if (Object.keys(rot.defense.positions).length) phases.push({ key: 'defense', label: 'Defense', players: list(defAt), autoMoves: false });
  return phases;
}

export function routeById(id) { return routes.find((r) => r.id === id); }

export function routePhases(r) {
  const path = (r.path || []).map(pt).filter(Boolean);
  if (path.length < 2) return [];
  const meta = { id: 'p', pos: r.position, row: r.row || 'front', name: r.title };
  const info = { start: esc(r.start || ''), move: esc(r.move || ''), why: esc(r.why || '') };
  const via = path.length > 2 ? path[1] : undefined;
  return [
    { label: 'Start', note: `Start: ${r.start ?? 'see route'}. Wait for ${String(r.waitFor ?? 'the signal').toLowerCase()}.`, players: [{ ...meta, at: path[0], info }] },
    {
      label: 'Finish', note: r.finish || '', players: [{ ...meta, at: path[path.length - 1], via, info }],
      areas: r.position === 'setter' ? [{ kind: 'target', at: path[path.length - 1] }] : [],
    },
  ];
}

export function rotationsUsingRoute(rotations, id) {
  return rotations.filter((r) => Object.values(r.players).some((p) => (p.routeIds || []).includes(id)) ||
    Object.values(r.release.moves).some((m) => m?.routeId === id));
}

export const posLabel = (id) => playerName(id);
export { isBlank, val };
