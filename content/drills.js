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
  *   progression    how to make it harder (array)
  *   coachWatches   what the coach should watch (array)
  *   commonMistakes array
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

    problem:
      'Two back-row players were making the first pass but were too slow to switch into their next responsibilities. That left open areas if the other team sent the ball back quickly, tipped it short, or an overpass came across before they were ready.',

    teaching:
      'Your job does not end when you pass. As soon as the ball leaves your platform, start moving to your next job.',

    players: [
      'Middle Back',
      'Outside Back',
      'Front-row Setter',
    ],

    setup:
      'Put the Middle Back and Outside Back in their normal back-row starting areas. Put the Front-row Setter near the normal setting spot. The coach stands on the opposite side of the net with a ball ready to send back into the area the two passers should be covering after their first pass.',

    instructions: [
      'Coach serves toward the Middle Back and Outside Back.',
      'The two players pass the ball toward the setter area.',
      'The Front-row Setter gets under the pass, squares up, and catches the ball instead of setting it.',
      'The instant the pass is made, both passers begin moving toward their next responsibilities.',
      'The coach waits just long enough for the players to begin their transition.',
      'The coach sends a second ball into an area they should now be covering.',
      'The players must stop their transition, react to the second ball, communicate, and play it.',
      'Reset and repeat.',
    ],

    progression: [
      'Start with the coach giving the players enough time to begin their movement before sending the second ball.',
      'Send the second ball sooner so players have less time to transition.',
      'Change where the second ball goes so players cannot memorize one movement.',
      'Add a short ball or tip instead of always sending the ball deep.',
      'Have the setter release after catching the first pass and become part of the second-ball situation.',
      'Run the drill from different rotations so players learn the movement rather than memorizing one spot.',
    ],

    coachWatches: [
      'Do players start moving immediately after the first pass?',
      'Do they know where they are supposed to go without being told?',
      'Do they move through the middle instead of leaving it uncovered?',
      'Do they communicate when the second ball is sent?',
      'Does one player clearly take responsibility for the ball?',
      'Can they stop their planned movement and react when the ball goes somewhere unexpected?',
      'Do they recover into the system after playing the second ball?',
    ],

    commonMistakes: [
      'Watching the setter instead of immediately beginning the next movement.',
      'Standing still after making a good pass.',
      'Moving toward the same space as a teammate.',
      'Leaving the middle uncovered while transitioning.',
      'Continuing to follow the planned route after the coach sends the second ball somewhere unexpected.',
      'Both players going after the second ball instead of communicating.',
    ],

    why:
      'A good first pass does not guarantee that the rally will slow down. The other team can send the ball back quickly, and players who have not transitioned can leave large areas of the court uncovered. This drill teaches players to make the first play and immediately prepare for the next one.',

    categories: [
      'Transition',
      'Movement',
      'Passing',
      'Communication',
      'Middle coverage',
      'Decision making',
    ],

    rotations: [],
    routeIds: [],

    diagram: {
      note:
        'The two back-row players start in their back-row areas. The setter is at the setting area. The first ball is served to the passers; the second ball is sent back into the space they should be covering after they begin transitioning.',
      markers: [
        {
          id: 'mb',
          label: 'M',
          name: 'Middle Back',
          pos: 'middle',
          row: 'back',
          at: { zone: 6 },
        },
        {
          id: 'ob',
          label: 'O',
          name: 'Outside Back',
          pos: 'outside',
          row: 'back',
          at: { zone: 5 },
        },
        {
          id: 'st',
          label: 'S',
          name: 'Front-row Setter',
          pos: 'setter',
          row: 'front',
          at: { x: 6, y: 0.9 },
        },
        {
          id: 'coach',
          label: 'C',
          name: 'Coach',
          pos: 'coach',
          at: { x: 2.6, y: -1.1 },
        },
      ],
      arrows: [
        {
          from: { x: 2.6, y: -1.1 },
          to: { x: 3.2, y: 5.8 },
          kind: 'serve',
          label: '1 · Serve',
        },
        {
          from: { x: 3.0, y: 5.8 },
          to: { x: 5.9, y: 1.2 },
          kind: 'pass',
          label: '2 · Pass',
        },
      ],
    },
  },
];