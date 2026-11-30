/*
 * SITUATIONS
 * ----------
 * Things that happen in real rallies. Each one has:
 *   see         what the player notices
 *   do          the main reaction, in plain words
 *   why         why it matters
 *   whoReacts   who is responsible (team-wide rule). Rotation-specific
 *               answers go in rotation.situations[id] instead.
 *   steps       optional step-by-step list
 *   coachNotes  Coach Mode only
 *
 * Text that came from the brief is filled in. `null` = not supplied yet.
 */

export const situations = [
  {
    id: 'short-serve',
    title: 'Short Serve',
    see: null,
    do: null,
    why: null,
    whoReacts: null,
    steps: null,
    tags: ['Short balls', 'Serve receive'],
    coachNotes: null,
  },
  {
    id: 'net-graze',
    title: 'Ball Grazes the Net',
    see: 'The ball touches the top of the net on its way over.',
    do: 'Expect the ball to drop quickly. Get ready to move forward.',
    why: 'A ball that touches the net loses speed and can fall fast and short.',
    whoReacts: null,
    steps: null,
    tags: ['Net balls', 'Short balls'],
    coachNotes: null,
  },
  {
    id: 'short-tip',
    title: 'Short Tip',
    see: 'The other team softly pushes the ball over instead of hitting it hard.',
    do: 'Move forward to the ball. Do not wait for it to come to you.',
    why: 'A tip drops quickly and close to the net. If you wait, it lands before you get there.',
    whoReacts: null,
    steps: null,
    tags: ['Short balls', 'Defense', 'Middle coverage'],
    coachNotes: null,
  },
  {
    id: 'between-players',
    title: 'Ball Between Players',
    see: 'The ball is coming to the space between you and a teammate.',
    do: 'Talk. Call the ball loudly so only one player goes for it.',
    why: 'When nobody calls it, two players both go for the ball, or both let it drop.',
    whoReacts: null,
    steps: null,
    tags: ['Communication', 'Decision making'],
    coachNotes: null,
  },
  {
    id: 'overpass',
    title: 'Overpass',
    see: 'Our first or second contact goes straight back over the net.',
    do: null,
    why: null,
    whoReacts: null,
    steps: null,
    tags: ['Decision making', 'Defense'],
    coachNotes: null,
  },
  {
    id: 'setter-first-ball',
    title: 'Setter Takes the First Ball',
    see: 'The ball comes to the setter on the first contact, so she has to pass it.',
    do: 'Someone else must take the second ball.',
    why: 'The same player cannot touch the ball twice in a row, so the setter cannot set her own pass.',
    whoReacts: null,
    steps: null,
    tags: ['Setting', 'Decision making', 'Communication'],
    coachNotes: null,
  },
  {
    id: 'setter-out',
    title: 'Setter Calls “Setter Out!”',
    see: 'The setter cannot play the second ball and calls “Setter out!”',
    do: 'Another player must take the second ball right away.',
    why: 'If the setter cannot reach it, the team still needs a second contact to set up the attack.',
    whoReacts: null,
    steps: null,
    tags: ['Setting', 'Communication'],
    coachNotes: null,
  },
  {
    id: 'bad-pass',
    title: 'Bad Pass',
    see: 'The pass goes somewhere unexpected.',
    do: 'Adjust as a team without everyone chasing the ball.',
    why: 'If everyone chases the ball, nobody is left in position to make the next play.',
    whoReacts: null,
    steps: null,
    tags: ['Passing', 'Decision making', 'Movement'],
    coachNotes: null,
  },
  {
    id: 'comes-back',
    title: 'Ball Comes Back Quickly',
    see: 'The other team sends the ball back right away.',
    do: 'React to the ball first. Do not wait for a perfect formation.',
    why: 'The other team may send the ball back immediately, before the team is fully organized.',
    whoReacts: null,
    steps: null,
    tags: ['Transition', 'Movement'],
    coachNotes: null,
  },
  {
    id: 'not-transitioned',
    title: 'Players Not Fully Transitioned Yet',
    see: 'The ball is coming before everyone has reached their next spot.',
    do: 'Play the ball from where you are. React to the ball first.',
    why: 'The formation is there to help you, but the ball does not wait for the formation.',
    whoReacts: null,
    steps: null,
    tags: ['Transition', 'Movement'],
    coachNotes: null,
  },
];
