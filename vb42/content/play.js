/*
 * OFFENSE & DEFENSE CONTENT
 * -------------------------
 * Team-wide ideas. Rotation-specific attack, coverage and defense details
 * live in rotations.js.
 *
 * Attack `stage` controls progressive disclosure:
 *   'core'     shown to everyone
 *   'advanced' hidden until the reader turns on "Show advanced attacks"
 * `introduceWhen` is the coach's rule for when the team is ready (not supplied yet).
 */

export const offense = {
  intro:
    'The system starts as a 4–2 and is designed to grow with the team. New attacks are added one at a time, when the team is ready.',
  setter: {
    where: 'Just off the net, between Zone 2 and Zone 3.',
    facing: 'She faces toward the middle and outside side of the court when she sets.',
    at: { x: 6, y: 0.9 },
  },
  attacks: [
    {
      id: 'outside',
      order: 1,
      name: 'Outside attack',
      who: 'Front-row Outside',
      from: 'The left side of the net (Zone 4).',
      at: { zone: 4, y: 1.0 },
      stage: 'core',
      introduceWhen: null,
      notes: null,
    },
    {
      id: 'middle',
      order: 2,
      name: 'Middle attack',
      who: 'Front-row Middle',
      from: 'The middle of the net (Zone 3).',
      at: { zone: 3, y: 1.0 },
      stage: 'core',
      introduceWhen: null,
      notes: null,
    },
    {
      id: 'opposite',
      order: 3,
      name: 'Back-right / opposite attack',
      who: 'Back-right player',
      from: 'Behind the attack line, on the right side.',
      at: { zone: 1, y: 3.8 },
      stage: 'advanced',
      introduceWhen: null,
      notes: null,
    },
    {
      id: 'pipe',
      order: 4,
      name: 'Pipe attack',
      who: 'Middle Back',
      from: 'Behind the attack line, in the middle.',
      at: { zone: 6, y: 3.8 },
      stage: 'advanced',
      introduceWhen: null,
      notes: null,
    },
  ],
};

export const defense = {
  intro: 'Defense is where players move when the other team has an organized attack.',
  principles: [
    'Middle Back stays responsible for the deep part of the court.',
    'The system also accounts for short balls and balls that drop in the middle.',
    'Avoid leaving the areas behind the front-row outside players open to short tips.',
    'Someone should always be close enough to help with a ball that drops in the middle.',
  ],
  baseFormation: null, // team-wide defensive formation, when supplied
  formationNotes: null,
};
