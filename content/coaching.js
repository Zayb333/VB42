/*
 * COACHING CENTER CONTENT
 * -----------------------
 * Coaching cycle, categories, the Problem Finder, position coaching,
 * pairing/substitution ideas, and teaching tips.
 */

export const coachingCycle = [
  {
    title: 'Observe the problem',
    text: 'Watch what is actually happening on the court. Be specific about what players are doing.',
  },
  {
    title: 'Understand why',
    text: 'Find the cause, not just the symptom. Ask what the player knows, sees, or is failing to recognize.',
  },
  {
    title: 'Create or select a drill',
    text: 'Pick a drill built for that exact problem, or create one that isolates it.',
  },
  {
    title: 'Test',
    text: 'Run the drill and watch whether the players understand and perform the correction.',
  },
  {
    title: 'Adjust',
    text: 'Make the drill easier, harder, or different based on what you see. Then test again.',
  },
];

export const categories = [
  'Serve receive',
  'Passing',
  'Setting',
  'Movement',
  'Transition',
  'Communication',
  'Middle coverage',
  'Defense',
  'Short balls',
  'Net balls',
  'Attacking',
  'Coverage',
  'Rotation knowledge',
  'Decision making',
];

/*
 * PROBLEM FINDER — "I'm seeing..."
 * teachingPoints come from rules already written into the system.
 * links: { drills: [...ids], situations: [...ids], routes: [...ids], pages: [...hash names] }
 */
export const problems = [
  {
    id: 'slow-after-pass',
    label: 'Players are slow after passing',
    categories: ['Transition', 'Movement'],
    teachingPoints: [
      'Your job does not end when you pass. As soon as the ball leaves your arms, start moving toward your next job.',
      'The other team may send the ball back immediately.',
      'Do not watch the setter finish the play before starting your own movement.',
    ],
    links: {
      drills: ['quick-transition'],
      situations: ['comes-back', 'not-transitioned'],
    },
  },

  {
    id: 'middle-open',
    label: 'Players are leaving the middle open',
    categories: ['Middle coverage', 'Transition'],
    teachingPoints: [
      'Someone should always be close enough to help with a ball that drops in the middle.',
      'Middle protection continues after serve receive, through transitions and the rest of the rally.',
      'Do not assume another player will cover the middle without communicating.',
    ],
    links: {
      drills: ['quick-transition'],
      situations: ['short-tip', 'comes-back'],
      pages: ['defense'],
    },
  },

  {
    id: 'double-chase',
    label: 'Two players keep chasing the same ball',
    categories: ['Communication', 'Decision making'],
    teachingPoints: [
      'Call the ball loudly and early so only one player takes it.',
      'The player who calls it takes responsibility for the ball.',
      'The other player gets out of the way and gets ready for the next contact.',
    ],
    links: {
      situations: ['between-players', 'bad-pass'],
    },
  },

  {
    id: 'forget-start',
    label: 'Players forget their starting zones',
    categories: ['Rotation knowledge'],
    teachingPoints: [
      'After every rally, go back to your correct starting spot before the next serve.',
      'Where you finished the last rally is not where you start the next one.',
      'Find the setter first. Her starting zone tells you which rotation you are in.',
      'Once you know the rotation, find your own starting spot and check your relationships with the players around you.',
    ],
    links: {
      pages: ['rotations'],
    },
  },

  {
    id: 'when-move',
    label: 'Players do not know when they can move',
    categories: ['Rotation knowledge', 'Movement'],
    teachingPoints: [
      'Stay in your legal starting position until the server contacts the ball.',
      'Once the server contacts the ball, you can leave your starting position and follow your route.',
      'The starting position is for the serve. Your playing position is where you go after the serve is contacted.',
    ],
    links: {
      pages: ['rotations', 'routes'],
    },
  },

  {
    id: 'short-balls',
    label: 'Players do not recognize short balls',
    categories: ['Short balls', 'Net balls'],
    teachingPoints: [
      'Move forward to a short ball. Do not wait for it to come to you.',
      'A ball that touches the net can lose speed and drop quickly.',
      'Watch the ball and the hitter so you can recognize a tip before it lands.',
    ],
    links: {
      situations: ['short-serve', 'short-tip', 'net-graze'],
    },
  },

  {
    id: 'not-talking',
    label: 'Players are not communicating',
    categories: ['Communication'],
    teachingPoints: [
      'Before every serve, the setter calls “I got hands.”',
      'If the setter cannot play the second ball, she calls “Setter out!”',
      'When a ball is between players, someone needs to clearly claim it.',
      'Communication should happen early enough to help the teammate make a decision.',
    ],
    links: {
      situations: ['between-players', 'setter-out', 'setter-first-ball'],
    },
  },

  {
    id: 'setter-late',
    label: 'The front-row setter is not getting to the ball',
    categories: ['Setting', 'Movement'],
    teachingPoints: [
      'The front-row setter is the primary setter.',
      'She can leave her starting position as soon as the server contacts the ball.',
      'Start moving immediately after serve contact instead of waiting to see where the pass goes.',
      'Arriving early gives the setter time to stop, get balanced, and make a controlled set.',
    ],
    links: {
      situations: ['bad-pass', 'setter-out'],
      pages: ['routes'],
    },
  },

  {
    id: 'back-setter-passing',
    label: 'The back-row setter is not passing',
    categories: ['Serve receive', 'Passing', 'Rotation knowledge'],
    teachingPoints: [
      'The back-row setter is one of the four serve-receive passers.',
      'The front-row setter is the protected setter.',
      'Do not leave the back-row setter out of the passing shape just because she is a setter.',
      'After the pass, the back-row setter continues with her back-row responsibility.',
    ],
    links: {
      situations: ['bad-pass', 'comes-back'],
      pages: ['rotations'],
    },
  },

  {
    id: 'watching',
    label: 'Players are watching instead of moving',
    categories: ['Movement', 'Transition', 'Decision making'],
    teachingPoints: [
      'React to the ball first. Do not wait for a perfect formation.',
      'Your job does not end when you pass. You immediately have another job.',
      'Move while the play is developing instead of waiting until the ball is already coming back.',
    ],
    links: {
      drills: ['quick-transition'],
      situations: ['comes-back', 'not-transitioned'],
    },
  },

  {
    id: 'no-cover',
    label: 'Players are not covering after an attack',
    categories: ['Coverage', 'Attacking'],
    teachingPoints: [
      'When a teammate attacks, everyone else still has a job.',
      'Someone must protect the middle.',
      'Players should be ready for the ball to come back instead of watching their teammate attack.',
    ],
    links: {
      situations: ['comes-back', 'not-transitioned'],
      pages: ['defense'],
    },
  },
];

/*
 * POSITION COACHING
 * `asks` lists what the system asks of the position.
 * `lookFor` are coaching prompts, not requirements.
 */
export const positionCoaching = {
  intro:
    'There is no single ideal player for any position. Start with what the position asks the player to do, then use the player’s strengths, weaknesses, and development to decide where she fits best.',

  positions: [
    {
      id: 'setter',
      name: 'Setter',
      asks: [
        'The front-row setter is the primary setter.',
        'Calls “I got hands” before the serve so everyone can identify the rotation.',
        'Gets from her starting position to the setting area quickly after the server contacts the ball.',
        'Takes the second ball whenever she can.',
        'Calls “Setter out!” when she cannot take the second ball.',
        'Understands what the team needs when the first pass is not perfect.',
      ],
      lookFor: [
        'Can she get to the setting area quickly?',
        'Can she stop and get balanced before setting?',
        'Does she make a decision quickly when the pass is bad?',
        'Does she communicate clearly?',
        'Can she stay calm when the play breaks down?',
      ],
    },

    {
      id: 'middle',
      name: 'Middle',
      asks: [
        'In the front row, attacks from the middle of the net.',
        'In the back row, Middle Back is responsible for the deep part of the court.',
        'Helps protect the middle of the court.',
        'Later, Middle Back may learn to attack as a Pipe hitter.',
      ],
      lookFor: [
        'Does she understand her deep-court responsibility?',
        'Does she recognize short balls?',
        'Can she move quickly without losing awareness of the middle?',
        'Can she transition from passing into her next responsibility?',
        'Is she comfortable attacking from the middle when playing front row?',
      ],
    },

    {
      id: 'outside',
      name: 'Outside',
      asks: [
        'In the front row, attacks from the left side of the net.',
        'In the back row, contributes to serve receive and back-row defense.',
        'Helps protect the side and short areas when needed.',
        'Transitions quickly after passing.',
      ],
      lookFor: [
        'Is she a reliable passer?',
        'Can she attack a set from the left side?',
        'Does she recognize when a ball is short?',
        'Does she transition quickly after passing?',
        'Does she communicate with the players around her?',
      ],
    },

    {
      id: 'ds',
      name: 'Defensive specialist / libero',
      asks: [
        'Can provide a stronger back-row option when substitution rules allow it.',
        'Can replace a front-row player when that player rotates into the back row.',
        'Is primarily used to strengthen passing and defense.',
        'Must still understand the team’s rotation and defensive responsibilities.',
      ],
      lookFor: [
        'Is she a consistent passer?',
        'Does she communicate clearly?',
        'Does she recognize short balls?',
        'Does she understand where the middle needs help?',
        'Can she enter the game and immediately understand the current rotation?',
      ],
    },
  ],

  attributes: [
    {
      id: 'passing',
      name: 'Passing ability',
      prompt: 'Does her pass consistently give the team a playable second ball?',
    },
    {
      id: 'movement',
      name: 'Movement ability',
      prompt: 'How quickly does she get from one responsibility to the next?',
    },
    {
      id: 'communication',
      name: 'Communication',
      prompt: 'Does she call the ball clearly, and do teammates hear her?',
    },
    {
      id: 'awareness',
      name: 'Court awareness',
      prompt: 'Does she know where she is, where the ball is, and where her teammates are?',
    },
    {
      id: 'serving',
      name: 'Serving',
      prompt: 'How reliably does she get her serve in and make it difficult to return?',
    },
    {
      id: 'attacking',
      name: 'Attacking',
      prompt: 'Can she approach, time, and attack a set she is given?',
    },
    {
      id: 'blocking',
      name: 'Blocking',
      prompt: 'Is she able to get into position and make a useful block at the net?',
    },
    {
      id: 'consistency',
      name: 'Consistency',
      prompt: 'Can she perform the same responsibility reliably from rally to rally?',
    },
    {
      id: 'decisions',
      name: 'Decision making',
      prompt: 'Does she make good choices when the play does not go according to plan?',
    },
  ],
};

/*
 * POSITIONAL PAIRING
 *
 * The permanent system pairs players across the rotation:
 *   Front Setter  ↔ Back Setter
 *   Front Middle  ↔ Back Middle
 *   Front Outside ↔ Back Outside
 *
 * These are coaching decisions, not player-facing rules.
 */
export const pairing = {
  intro:
    'The system is built around three positional pairs. The Front-row Setter pairs with the Back-row Setter, the Front-row Middle pairs with the Back-row Middle, and the Front-row Outside pairs with the Back-row Outside. The pairings move through the rotation together so the team always has one Setter, one Middle, and one Outside in each row.',

  pairs: [
    {
      front: 'Front-row Setter',
      back: 'Back-row Setter',
      why:
        'Keeps the primary setter in the front row while the back-row setter contributes as a passer and back-row player.',
    },
    {
      front: 'Front-row Middle',
      back: 'Back-row Middle',
      why:
        'Keeps the Middle role consistent while allowing the coach to strengthen the back row when needed.',
    },
    {
      front: 'Front-row Outside',
      back: 'Back-row Outside',
      why:
        'Keeps the Outside role connected between front-row attacking and back-row passing/defense.',
    },
  ],

  examples: [
    'Pair a strong front-row player with a stronger defensive player.',
    'Use a defensive specialist or libero for the Middle when the Middle rotates into the back row, when league rules allow it.',
    'Pair a strong passer with a weaker passer to balance the serve-receive group.',
    'Pair a strong server with a weaker server when balancing the rotation.',
    'Pair a strong attacker with a stronger defender.',
    'Use a front-row-focused player with a back-row specialist when the roster requires it.',
  ],

  selectionFactors: [
    'Passing ability',
    'Serving ability',
    'Attacking ability',
    'Defensive ability',
    'Speed',
    'Communication',
    'Consistency',
    'Court awareness',
    'Development needs',
  ],

  reminder:
    'These are coaching decisions. They are kept out of the player pages on purpose, so players can focus on their own job.',

  rulesNote:
    'Check your league’s substitution and libero rules before planning substitution patterns.',
};