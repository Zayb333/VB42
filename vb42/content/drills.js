/*
 * DRILL LIBRARY
 * -------------
 * Drills are organized around the problem they solve.
 *
 * Fields:
 *   id, title
 *   problem        what the coach saw
 *   teaching       what we're teaching (the one sentence players should remember)
 *   players        list of who is needed
 *   setup          how to set it up
 *   instructions   numbered steps (array)
 *   progression    how to make it harder (array) — null if not written yet
 *   coachWatches   what the coach should watch (array)
 *   commonMistakes array — null if not written yet
 *   why            why it matters
 *   categories     coaching categories (see coaching.js `categories`)
 *   rotations      rotation numbers this drill is tied to (optional)
 *   routeIds       route ids this drill is tied to (optional)
 *   diagram        optional: { markers: [{ label, name, pos, at }], arrows: [...] }
 *                  pos = 'setter' | 'middle' | 'outside' | 'other' | 'coach'
 */

export const drills = [
  {
    id: 'quick-transition',
    title: 'Quick Transition / Second-Ball Reaction',
    problem: 'Players were making the first pass but not moving quickly enough afterward.',
    teaching: 'Your job does not end when you pass. You immediately have another job.',
    players: ['Middle Back', 'Left Back', 'Front-row Setter'],
    setup: 'The two back-row players receive a serve while the setter waits near the setting area.',
    instructions: [
      'Coach serves toward the two passers.',
      'Passers successfully pass toward the setter.',
      'Setter gets under the ball, squares up, and catches it rather than setting it.',
      'As soon as the pass is made, the two passers begin moving into their next positions.',
      'Coach waits just long enough for them to start moving.',
      'Coach sends a second ball toward an area they should now be covering.',
      'Players must react quickly and handle the second ball.',
    ],
    progression: null,
    coachWatches: [
      'How quickly players move after passing',
      'Whether they know where they are going',
      'Whether they communicate',
      'Whether they leave the middle open',
      'Whether they can stop and react to the second ball',
    ],
    commonMistakes: null,
    why: 'The opponent may send the ball back immediately before the team is fully organized.',
    categories: ['Transition', 'Movement', 'Passing', 'Communication', 'Middle coverage'],
    rotations: [],
    routeIds: [],
    diagram: {
      note: 'Starting spots for the drill. Where passers move next depends on the rotation being practiced.',
      markers: [
        { id: 'mb', label: 'M', name: 'Middle Back', pos: 'middle', row: 'back', at: { zone: 6 } },
        { id: 'lb', label: 'LB', name: 'Left Back', pos: 'other', row: 'back', at: { zone: 5 } },
        { id: 'st', label: 'S', name: 'Front-row Setter', pos: 'setter', row: 'front', at: { x: 6, y: 0.9 } },
        { id: 'coach', label: 'C', name: 'Coach', pos: 'coach', at: { x: 2.6, y: -1.1 } },
      ],
      arrows: [
        { from: { x: 2.6, y: -1.1 }, to: { x: 3, y: 5.6 }, kind: 'serve', label: '1 · Serve' },
        { from: { x: 2.4, y: 5.6 }, to: { x: 5.9, y: 1.2 }, kind: 'pass', label: '2 · Pass' },
      ],
    },
  },
];
