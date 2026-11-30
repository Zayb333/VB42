/*
 * ROTATIONS 1–6
 * -------------
 * Fill in each rotation below. See `rotation-template.js` for every field
 * you can use and how to write court locations.
 *
 * Only add what you are ready to publish. Anything missing is shown on the
 * site as "coming soon" for players and as a "needs content" note (with the
 * exact field name) in Coach Mode.
 *
 * Example (do not copy the values, they are only to show the format):
 *
 *   defineRotation({
 *     number: 1,
 *     pattern: 'A',
 *     identification: { setterZone: 2, explanation: '...' },
 *     players: {
 *       'setter-back': {
 *         start: 5,
 *         relationships: { behind: 'Front-row Outside', leftOf: 'Middle Back' },
 *         legalNote: 'The setter starts in Zone 5 in this rotation. ...',
 *         playerSays: { start: 'Start in Zone 5.' },
 *       },
 *     },
 *   })
 */

import { rotationTemplate } from './rotation-template.js';

function merge(base, extra) {
  if (extra === undefined) return base;
  if (Array.isArray(extra) || extra === null || typeof extra !== 'object') return extra;
  const out = { ...base };
  for (const key of Object.keys(extra)) {
    const b = base ? base[key] : undefined;
    out[key] = b && typeof b === 'object' && !Array.isArray(b) ? merge(b, extra[key]) : extra[key];
  }
  return out;
}

function defineRotation(data) {
  return merge(rotationTemplate(data.number), data);
}

// The three core rotation patterns. The brief says only three fundamentally
// different patterns are needed; which rotations share a pattern is not
// supplied yet. Fill in `rotations` (e.g. [1, 4]) and a description.
export const patterns = [
  { id: 'A', name: null, rotations: [], description: null },
  { id: 'B', name: null, rotations: [], description: null },
  { id: 'C', name: null, rotations: [], description: null },
];

export const rotations = [
  defineRotation({ number: 1 }),
  defineRotation({ number: 2 }),
  defineRotation({ number: 3 }),
  defineRotation({ number: 4 }),
  defineRotation({ number: 5 }),
  defineRotation({ number: 6 }),
];
