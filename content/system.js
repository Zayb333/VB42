/*
 * SYSTEM CONTENT — the big ideas of the 4–2 system.
 *
 * Everything in this file came from the coach's brief.
 * `null` means "not supplied yet": the site shows a clearly marked
 * placeholder instead of guessing. Replace `null` with text when ready.
 */

export const system = {
  name: '4–2 System',
  headline: 'Know where to start. Know when to move. Know what to do next.',
  intro:
    'This is our team’s way of playing volleyball. It teaches every player where she starts, when she is allowed to move, where she goes, what she watches, what she says, and why.',
  audience:
    'Built for players around 9 to 12 years old, many of them new to volleyball systems, and for the coaches who teach them.',

  // The ten building blocks shown on the home page and System page.
  pillars: [
    { id: 'start', title: 'Starting position', text: 'Every rally begins from your correct starting spot.' },
    { id: 'recognize', title: 'Recognizing the rotation', text: 'Find the setter. Her zone tells everyone which rotation we are in.' },
    { id: 'wait', title: 'Waiting for the serve', text: 'Stay in your legal starting spot until the server contacts the ball.' },
    { id: 'move', title: 'Moving after serve contact', text: 'Once the server hits the ball, you are allowed to leave your spot and follow your route.' },
    { id: 'pass', title: 'Passing', text: 'Four players pass. The setter is not one of them, because she needs to be ready for the second ball.' },
    { id: 'transition', title: 'Transitioning', text: 'Your job does not end when you pass. Start moving to your next spot right away.' },
    { id: 'attack', title: 'Attacking', text: 'The setter sets from just off the net, between Zone 2 and Zone 3.' },
    { id: 'cover', title: 'Covering', text: 'When a teammate attacks, the team stays ready for the ball to come back, and the middle stays protected.' },
    { id: 'defend', title: 'Defending', text: 'Middle Back stays responsible for the deep part of the court.' },
    { id: 'communicate', title: 'Communicating', text: '“I got hands.” “Setter out!” Talking tells your teammates what is happening.' },
  ],

  // Positional pairs. Each pair stays opposite each other through every rotation.
  positions: [
    {
      id: 'setter',
      name: 'Setter',
      frontZone: 2,
      backZone: 5,
      summary:
        'Plays the second ball. The setter is not one of the four passers, so she is free to get to the second ball.',
      facts: [
        'The front-row setter is always the primary setter.',
        'The setter is the team’s rotation identifier. Before every serve she calls “I got hands.”',
        'If the ball comes to her and she can play it, she takes the second ball.',
        'If she cannot play it, she calls “Setter out!”',
        'She sets from just off the net, between Zone 2 and Zone 3, facing toward the middle and outside side of the court.',
      ],
    },
    {
      id: 'middle',
      name: 'Middle',
      frontZone: 3,
      backZone: 6,
      summary: 'The back-row middle (Middle Back) is responsible for the deep part of the court.',
      facts: [
        'Middle Back remains responsible for deep court during serve receive and defense.',
        'Later, Middle Back can learn to attack from behind the attack line as a Pipe hitter.',
      ],
    },
    {
      id: 'outside',
      name: 'Outside',
      frontZone: 4,
      backZone: 1,
      summary: 'The front-row outside attacks from the left side of the net.',
      facts: ['The outside attack is one of the first attacks the team learns.'],
    },
  ],

  pairingWhy:
    'The two players in a pair always stand opposite each other. As the team rotates, the back-row partner moves up into the front row at the same time the front-row partner moves into the back row. That is how the team always keeps one Setter, one Middle and one Outside in the front row, and one of each in the back row.',

  // Which setter calls "I got hands"? Not specified in the brief yet.
  // Set to 'setter-front' or 'setter-back' when decided.
  handsCaller: null,

  handsCall: 'I got hands.',
  setterOutCall: 'Setter out!',

  preServeRoutine: [
    { title: 'Setter calls', text: '“I got hands.”' },
    { title: 'Find the setter', text: 'Everyone looks for the setter.' },
    { title: 'Identify the rotation', text: 'Her starting zone tells you which rotation we are in.' },
    { title: 'Find your spot', text: 'Go to your own starting zone for this rotation.' },
    { title: 'Check your neighbors', text: 'Make sure you are beside, behind or in front of the correct players.' },
    { title: 'Wait', text: 'Stay still until the server contacts the ball.' },
    { title: 'Go', text: 'Follow your route.' },
  ],

  reset: {
    problem:
      'A rally ends and you are standing somewhere different from where you started. If you start the next rally from that new spot, the wrong player might end up in the front row, and the rotation can become illegal.',
    rule: 'After every rally, go back to your correct starting spot before the next serve.',
    reminder: 'Where you finished the last rally is not where you start the next one.',
    steps: [
      'Reset',
      'Find the setter',
      'Identify the rotation',
      'Find your starting zone',
      'Check your positional relationship',
      'Get ready for serve',
      'Wait for serve contact',
      'Move',
    ],
  },

  serveReceive: {
    passers: 'Four players pass the serve. The setter is not one of the four passers.',
    whySetterProtected: 'The setter is protected because she is responsible for the second ball.',
    shape: 'Whenever possible, the four passers make a diamond.',
    diamond: [
      { role: 'Deep', text: 'Middle Back stays responsible for the deep part of the court.' },
      { role: 'Middle', text: 'Another player protects the center, or middle area, of the court.' },
      { role: 'Sides', text: 'The other two passers cover the two sides.' },
    ],
    rotationNote: 'Exactly who stands where depends on the rotation.',
    legalityNote:
      'If a front-row player cannot legally start in the middle spot, a legal back-row player can cover the middle until everyone is released at serve contact.',
  },

  middlePhilosophy: {
    motto: 'Someone should always be close enough to help with a ball that drops in the middle.',
    points: [
      'Middle Back stays responsible for the deep part of the court.',
      'The team avoids leaving the areas behind the front-row outside players open to short tips.',
      'In serve receive the shape is a diamond: one deep, one in the middle, two on the sides.',
      'Protecting the middle is not just a serve-receive idea. It continues through transitions and the rest of the rally.',
    ],
  },

  setterSpot: {
    where: 'Just off the net, between Zone 2 and Zone 3.',
    facing: 'She faces toward the middle and outside side of the court when she sets.',
  },

  legalBasics: {
    // General volleyball rules (not team-specific system choices).
    rule: 'Before the serve, every player must be in the correct order compared with the players beside her and in front of or behind her. Once the server contacts the ball, everyone is free to move.',
    moveWhen: 'When the server contacts the ball.',
  },

  adaptations: {
    motto: 'Learn the basic system first. Adjust it once the team understands why it works.',
    why: 'Young players need consistency, so the system starts out rigid. Once players understand it, coaches can adapt it.',
    factors: [
      'Player strengths',
      'Player weaknesses',
      'Serving ability',
      'Passing ability',
      'Attacking ability',
      'Height',
      'Speed',
      'Communication',
      'Opponent tendencies',
    ],
  },
};
