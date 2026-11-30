/*
 * OFFENSE & DEFENSE CONTENT
 * -------------------------
 * Team-wide ideas. Rotation-specific attack, coverage and defense details
 * live in rotations.js.
 *
 * Attack `stage` controls progressive disclosure:
 *   'core'     shown to everyone
 *   'advanced' hidden until the reader turns on "Show advanced attacks"
 * `introduceWhen` explains when the coach should add an attack.
 */

export const offense = {
  intro:
    'The system starts as a simple 4–2. The team learns to pass, get the setter to the ball, and use the front-row Outside and Middle as the first attack options. More attack options are added only after the team can handle the basics.',

  setter: {
    where: 'Just off the net, between Zone 2 and Zone 3.',
    facing:
      'She faces toward the middle and outside side of the court when she sets.',
    at: { x: 6, y: 0.9 },
    job: [
      'Get to the setting spot when the first pass allows it.',
      'Take the second ball when she can.',
      'Choose an attack option based on the pass and the players who are ready.',
      'If she cannot take the second ball, call “Setter out!” so someone else takes it.',
    ],
    why:
      'Having one primary setter gives the team a predictable place to send the first pass and makes it easier for young players to know what happens next.',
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
      introduceWhen:
        'Start here. Players should be able to pass, get the ball to the setter area, and make a controlled attack before adding more complicated options.',
      notes:
        'The Outside is one of the easiest first attack options for the team to understand. The setter sends the ball toward the left side, and the Outside approaches from there.',
    },

    {
      id: 'middle',
      order: 2,
      name: 'Middle attack',
      who: 'Front-row Middle',
      from: 'The middle of the net (Zone 3).',
      at: { zone: 3, y: 1.0 },
      stage: 'core',
      introduceWhen:
        'Add this after the team understands the Outside attack and the Middle can approach without getting in the setter’s way.',
      notes:
        'The Middle gives the setter another front-row option and keeps the other team from knowing that every set will go to the Outside.',
    },

    {
      id: 'opposite',
      order: 3,
      name: 'Back-right / opposite attack',
      who: 'The player occupying Zone 1',
      from: 'Behind the attack line, on the right side.',
      at: { zone: 1, y: 3.8 },
      stage: 'advanced',
      introduceWhen:
        'Add this once the team can consistently get the setter to the second ball, understand the attack line, and keep the back-row player behind the attack line when she attacks.',
      notes:
        'This gives the setter another option on the right side. The player attacking from Zone 1 must take off behind the attack line because she is a back-row player.',
    },

    {
      id: 'pipe',
      order: 4,
      name: 'Pipe attack',
      who: 'Middle Back',
      from: 'Behind the attack line, in the middle.',
      at: { zone: 6, y: 3.8 },
      stage: 'advanced',
      introduceWhen:
        'Add this after the team understands the basic front-row attacks and can consistently control the first and second contacts.',
      notes:
        'The Pipe gives the setter another attack option through the middle of the court. Middle Back attacks from behind the attack line.',
    },
  ],

  progression: [
    {
      stage: 1,
      title: 'Learn the basic attack',
      attacks: ['outside'],
      goal:
        'Pass the ball, get it to the setter, and send a controlled ball to the Outside.',
    },
    {
      stage: 2,
      title: 'Add the Middle',
      attacks: ['outside', 'middle'],
      goal:
        'Give the setter two front-row options and teach hitters to move without getting in each other’s way.',
    },
    {
      stage: 3,
      title: 'Add the back-right attack',
      attacks: ['outside', 'middle', 'opposite'],
      goal:
        'Teach the team that a back-row player can attack from behind the attack line.',
    },
    {
      stage: 4,
      title: 'Add the Pipe',
      attacks: ['outside', 'middle', 'opposite', 'pipe'],
      goal:
        'Give the setter a fourth option and teach the team to attack from multiple areas of the court.',
    },
  ],
};

export const defense = {
  intro:
    'Defense is what the team does when the other team is about to attack or has already sent the ball back. The goal is not to stand in perfect spots. The goal is to protect the court, see the ball, and react quickly.',

  principles: [
    'Middle Back stays responsible for the deep part of the court.',
    'Someone should always be close enough to help with a ball that drops in the middle.',
    'The team must protect short balls instead of assuming every ball will be hit deep.',
    'Avoid leaving the areas behind the front-row outside players completely open to short tips.',
    'When the other team attacks, watch the hitter and the ball so you can react to either a hard attack or a soft shot.',
    'If the ball comes back before everyone is in position, react to the ball first and recover into the system afterward.',
  ],

  priorities: [
    {
      order: 1,
      title: 'Protect the ball first',
      text:
        'If the ball is coming to you, play it. Do not wait until you are standing in the perfect defensive spot.',
    },
    {
      order: 2,
      title: 'Protect the middle',
      text:
        'Someone needs to be close enough to help when the ball drops in the middle.',
    },
    {
      order: 3,
      title: 'Protect deep court',
      text:
        'Middle Back is responsible for the deep part of the court.',
    },
    {
      order: 4,
      title: 'Be ready for short balls',
      text:
        'Do not stand so far back that a tip or short ball can land untouched in front of you.',
    },
    {
      order: 5,
      title: 'Recover after the play',
      text:
        'Once the immediate danger is gone, return to your normal defensive responsibility.',
    },
  ],

  baseFormation: null, // exact team-wide defensive formation still needs to be defined
  formationNotes: null,
};