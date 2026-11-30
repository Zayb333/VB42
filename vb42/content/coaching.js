/*
 * COACHING CENTER CONTENT
 * -----------------------
 * Coaching cycle, categories, the Problem Finder, position coaching,
 * pairing/substitution ideas, and teaching tips.
 */

export const coachingCycle = [
  { title: 'Observe the problem', text: 'Watch what is actually happening on the court.' },
  { title: 'Understand why', text: 'Find the cause, not just the symptom.' },
  { title: 'Create or select a drill', text: 'Pick a drill built for that problem, or write a new one.' },
  { title: 'Test', text: 'Run it and watch whether the problem changes.' },
  { title: 'Adjust', text: 'Keep it, change it, or try something else.' },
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
      'Your job does not end when you pass. As soon as the ball leaves your arms, start moving toward your next position.',
      'The other team may send the ball back immediately.',
    ],
    links: { drills: ['quick-transition'], situations: ['comes-back', 'not-transitioned'] },
  },
  {
    id: 'middle-open',
    label: 'Players are leaving the middle open',
    categories: ['Middle coverage', 'Transition'],
    teachingPoints: [
      'Someone should always be close enough to help with a ball that drops in the middle.',
      'Protecting the middle continues after serve receive, through transitions and the rest of the rally.',
    ],
    links: { drills: ['quick-transition'], situations: ['short-tip'], pages: ['defense'] },
  },
  {
    id: 'double-chase',
    label: 'Two players keep chasing the same ball',
    categories: ['Communication', 'Decision making'],
    teachingPoints: [
      'Call the ball loudly so only one player goes for it.',
      'After a bad pass, adjust as a team without everyone chasing the ball.',
    ],
    links: { situations: ['between-players', 'bad-pass'] },
  },
  {
    id: 'forget-start',
    label: 'Players forget their starting zones',
    categories: ['Rotation knowledge'],
    teachingPoints: [
      'After every rally, go back to your correct starting spot before the next serve.',
      'Where you finished the last rally is not where you start the next one.',
      'Find the setter first. Her zone tells you the rotation.',
    ],
    links: { pages: ['rotations'] },
  },
  {
    id: 'when-move',
    label: 'Players don’t know when they can move',
    categories: ['Rotation knowledge', 'Movement'],
    teachingPoints: [
      'Stay in your legal starting spot until the server contacts the ball.',
      'Once the server hits the ball, you can leave your spot and follow your route.',
    ],
    links: { pages: ['rotations', 'routes'] },
  },
  {
    id: 'short-balls',
    label: 'Players don’t recognize short balls',
    categories: ['Short balls', 'Net balls'],
    teachingPoints: [
      'Move forward to a short ball. Do not wait for it to come to you.',
      'A ball that touches the net can drop quickly.',
    ],
    links: { situations: ['short-serve', 'short-tip', 'net-graze'] },
  },
  {
    id: 'not-talking',
    label: 'Players aren’t communicating',
    categories: ['Communication'],
    teachingPoints: [
      'Before every serve the setter calls “I got hands.”',
      'If the setter cannot play the second ball, she calls “Setter out!”',
      'Call the ball when it comes between two players.',
    ],
    links: { situations: ['between-players', 'setter-out'] },
  },
  {
    id: 'setter-late',
    label: 'Setter isn’t getting to the ball',
    categories: ['Setting', 'Movement'],
    teachingPoints: [
      'The setter can leave her starting spot as soon as the server contacts the ball.',
      'Arriving early gives the setter time to stop, get balanced, and make a controlled set.',
    ],
    links: { routes: ['setter-back-left-to-setting'], situations: ['setter-out'] },
  },
  {
    id: 'watching',
    label: 'Players are watching instead of moving',
    categories: ['Movement', 'Transition', 'Decision making'],
    teachingPoints: [
      'React to the ball first. Do not wait for a perfect formation.',
      'Your job does not end when you pass. You immediately have another job.',
    ],
    links: { drills: ['quick-transition'], situations: ['comes-back'] },
  },
  {
    id: 'no-cover',
    label: 'Players aren’t covering after an attack',
    categories: ['Coverage', 'Attacking'],
    teachingPoints: [
      'The middle of the court stays an explicit responsibility throughout the rally.',
    ],
    links: {},
  },
];

/*
 * POSITION COACHING
 * `asks` lists what the system asks of the position (from the brief).
 * `lookFor` are starter prompts for the coach to edit. They are questions,
 * not requirements: there is no single "ideal" player.
 */
export const positionCoaching = {
  intro:
    'There is no single ideal player for any position. Use these notes to think through what each spot asks of a player, then decide based on your team.',
  positions: [
    {
      id: 'setter',
      name: 'Setter',
      asks: [
        'Calls “I got hands” before the serve so everyone can find the rotation.',
        'Gets from her starting spot to the setting area quickly once the server contacts the ball.',
        'Decides fast: take the second ball, or call “Setter out!”',
      ],
      lookFor: null,
    },
    {
      id: 'middle',
      name: 'Middle',
      asks: [
        'In the back row, Middle Back is responsible for the deep part of the court.',
        'Later, Middle Back may learn to attack as a Pipe hitter.',
      ],
      lookFor: null,
    },
    {
      id: 'outside',
      name: 'Outside',
      asks: ['In the front row, attacks from the left side of the net.'],
      lookFor: null,
    },
    {
      id: 'ds',
      name: 'Defensive specialist / libero',
      asks: ['Can replace a front-row player when that player rotates to the back row.'],
      lookFor: null,
    },
  ],
  attributes: [
    { id: 'passing', name: 'Passing ability', prompt: 'Does her pass reach the setter consistently?' },
    { id: 'movement', name: 'Movement ability', prompt: 'How quickly does she get from one spot to the next?' },
    { id: 'communication', name: 'Communication', prompt: 'Does she call the ball, and do teammates hear her?' },
    { id: 'awareness', name: 'Court awareness', prompt: 'Does she know where she is, and where her teammates are?' },
    { id: 'serving', name: 'Serving', prompt: 'How reliably does she get her serve in?' },
    { id: 'attacking', name: 'Attacking', prompt: 'Can she attack a set she was given?' },
    { id: 'blocking', name: 'Blocking', prompt: 'Is she ready to block at the net?' },
    { id: 'consistency', name: 'Consistency', prompt: 'Does she do the same thing well rally after rally?' },
    { id: 'decisions', name: 'Decision making', prompt: 'Does she make good choices when the play breaks down?' },
  ],
};

export const pairing = {
  intro:
    'The system is built around positional pairs that always stand opposite each other. Because one partner is in the front row while the other is in the back row, coaches can pair players so their strengths balance out.',
  examples: [
    'Strong front-row player paired with a stronger defensive player',
    'Middle hitter replaced by a defensive specialist when rotating to the back row',
    'Strong passer paired with a weaker passer',
    'Strong server paired with a weaker server',
    'Strong attacker paired with a stronger defender',
    'Front-row-only player paired with a back-row specialist',
  ],
  reminder:
    'These are coaching decisions. They are kept out of the player pages on purpose, so players can focus on their own job.',
  rulesNote: 'Check your league’s substitution and libero rules before planning substitution patterns.',
};
