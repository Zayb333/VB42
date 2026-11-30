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
    see: 'The serve is going to land short instead of deep.',
    do: 'Move forward quickly and get behind the ball. The closest passer takes it if she can get there safely.',
    why: 'A short serve can land before a player who is waiting too far back can reach it.',
    whoReacts: 'The passer closest to the ball reacts first. Nearby teammates help if the ball is between them.',
    steps: [
      'See that the ball is coming short.',
      'Move forward immediately.',
      'Call the ball if you are taking it.',
      'Get your platform under the ball and pass toward the setter area.',
      'After passing, start moving to your next job.',
    ],
    tags: ['Short balls', 'Serve receive', 'Movement'],
    coachNotes:
      'Do not teach players to automatically chase every short serve. The closest player should take it when possible, while teammates stay ready for a ball that changes direction or falls between players.',
  },

  {
    id: 'net-graze',
    title: 'Ball Grazes the Net',
    see: 'The ball touches the top of the net on its way over.',
    do: 'Expect the ball to drop quickly. Move forward and be ready for a short ball.',
    why: 'A ball that touches the net loses speed and can fall fast and short.',
    whoReacts:
      'The player whose area the ball enters reacts first. The nearest teammates help protect the middle and any open space.',
    steps: [
      'See the ball touch the net.',
      'Move forward instead of waiting for it to come to you.',
      'Call it if you are taking it.',
      'Pass or play the ball toward the team.',
      'Recover quickly for the next contact.',
    ],
    tags: ['Net balls', 'Short balls', 'Defense'],
    coachNotes: null,
  },

  {
    id: 'short-tip',
    title: 'Short Tip',
    see: 'The other team softly pushes the ball over instead of hitting it hard.',
    do: 'Move forward to the ball. Do not wait for it to come to you.',
    why: 'A tip drops quickly and close to the net. If you wait, it lands before you get there.',
    whoReacts:
      'The closest defender moves to the ball. The rest of the team stays ready to help, especially in the middle.',
    steps: [
      'Watch the hitter instead of only watching the ball.',
      'Notice when the hitter chooses a soft shot.',
      'Move forward immediately.',
      'Call the ball.',
      'Play it high enough for a teammate to make the next contact.',
      'Recover into your defensive responsibility.',
    ],
    tags: ['Short balls', 'Defense', 'Middle coverage'],
    coachNotes:
      'This is one reason the team cannot leave the area near the middle or short court completely uncovered. Someone must always be close enough to help.',
  },

  {
    id: 'between-players',
    title: 'Ball Between Players',
    see: 'The ball is coming to the space between you and a teammate.',
    do: 'Talk. Call the ball loudly and early so one player takes it.',
    why: 'When nobody calls it, two players may both go for the ball, or both let it drop.',
    whoReacts:
      'The players closest to the ball make the decision. One player calls it and takes it; the other player gets out of the way and gets ready for the next contact.',
    steps: [
      'See that the ball is between you.',
      'Call it early if you are taking it.',
      'The other player backs off.',
      'Play the ball.',
      'Both players recover for the next play.',
    ],
    tags: ['Communication', 'Decision making', 'Movement'],
    coachNotes:
      'The goal is not for every player to yell. The goal is for the team to clearly decide who owns the ball.',
  },

  {
    id: 'overpass',
    title: 'Overpass',
    see: 'Our first or second contact goes over the net and the other team can play it.',
    do: 'React as if the other team is attacking. Get ready to defend immediately.',
    why: 'An overpass can give the other team an easy attack, even though we were trying to control the ball.',
    whoReacts:
      'Everyone reacts. The player closest to the net should not assume the ball is still ours; the rest of the team gets into defensive positions as quickly as possible.',
    steps: [
      'Recognize that the ball crossed the net.',
      'Stop thinking about the next attack.',
      'Turn your attention to the other team.',
      'Get ready for a hit, tip, or quick return.',
      'Protect the middle and short areas.',
      'Play the next ball normally if it comes back.',
    ],
    tags: ['Decision making', 'Defense', 'Transition'],
    coachNotes:
      'Young players often keep following the play they expected instead of reacting to what actually happened. Train the reaction to the ball, not the plan.',
  },

  {
    id: 'setter-first-ball',
    title: 'Setter Takes the First Ball',
    see: 'The ball comes to the setter on the first contact, so she has to pass it.',
    do: 'The setter passes the ball and immediately calls for someone else to take the second ball.',
    why: 'The same player cannot touch the ball twice in a row, so the setter cannot set her own pass.',
    whoReacts:
      'The setter handles the first ball. The nearest appropriate teammate takes responsibility for the second ball.',
    steps: [
      'Setter plays the first ball.',
      'Setter communicates that she cannot take the second contact.',
      'Another player moves under the ball.',
      'That player sends the ball to an attacker.',
      'The setter becomes available for the next contact or defensive job.',
    ],
    tags: ['Setting', 'Decision making', 'Communication'],
    coachNotes:
      'The team should not freeze just because the setter had to pass. The important lesson is that the setter can pass when necessary, but another player must immediately take over the second contact.',
  },

  {
    id: 'setter-out',
    title: 'Setter Calls “Setter Out!”',
    see: 'The setter cannot play the second ball and calls “Setter out!”',
    do: 'Another player takes the second ball right away. The setter gets out of the way and gets ready for the next play.',
    why: 'The team still needs someone to take the second contact and keep the rally organized.',
    whoReacts:
      'The player closest to the second ball who can safely play it takes over.',
    steps: [
      'Setter sees she cannot reach the ball.',
      'Setter calls, “Setter out!”',
      'Another player calls the ball and moves to it.',
      'That player sends the ball to an attacker or keeps it playable.',
      'Setter clears space and prepares for the next contact.',
    ],
    tags: ['Setting', 'Communication', 'Decision making'],
    coachNotes:
      'Do not make players wait for a specific position to rescue every second ball. The priority is getting a playable second contact, then recovering into the system.',
  },

  {
    id: 'bad-pass',
    title: 'Bad Pass',
    see: 'The pass goes somewhere unexpected instead of toward the setter spot.',
    do: 'Adjust as a team without everyone chasing the ball. The player who can make the next contact takes it.',
    why: 'A perfect pass is not guaranteed. The team needs to keep playing even when the first contact is imperfect.',
    whoReacts:
      'The player closest to the ball takes the next contact when she can. Everyone else adjusts around her.',
    steps: [
      'See where the ball actually went.',
      'Do not chase the ball just because it was supposed to go somewhere else.',
      'The best-positioned player takes the next contact.',
      'Everyone else gets ready for the following contact.',
      'After the play, recover into the system.',
    ],
    tags: ['Passing', 'Decision making', 'Movement'],
    coachNotes:
      'Use bad passes as teaching opportunities. The goal is not to make every pass perfect; it is to teach players how to stay calm and solve the next ball.',
  },

  {
    id: 'comes-back',
    title: 'Ball Comes Back Quickly',
    see: 'The other team sends the ball back right away before everyone has finished moving.',
    do: 'React to the ball first. Do not wait for the perfect formation.',
    why: 'The other team may send the ball back immediately, before the team is fully organized.',
    whoReacts:
      'The player closest to the ball reacts first. Everyone else helps protect open space, especially the middle.',
    steps: [
      'See that the ball is coming back.',
      'Stop transitioning.',
      'Move to the ball or your closest defensive responsibility.',
      'Protect the middle and open spaces.',
      'Play the ball.',
      'Reset into the system after the immediate danger is gone.',
    ],
    tags: ['Transition', 'Movement', 'Defense'],
    coachNotes:
      'This is a key reason players need to transition quickly after their first job. A team that takes too long to move can be caught standing in the wrong places.',
  },

  {
    id: 'not-transitioned',
    title: 'Players Not Fully Transitioned Yet',
    see: 'The ball is coming before everyone has reached their next spot.',
    do: 'Play the ball from where you are. React to the ball first, then recover into the system.',
    why: 'The formation is there to help you, but the ball does not wait for the formation.',
    whoReacts:
      'The player who can make the next play reacts first. Everyone else stops transitioning and adjusts around the ball.',
    steps: [
      'Recognize that the ball is coming before you are ready.',
      'Stop trying to finish your route.',
      'React to the ball.',
      'Make the best play you can from your current position.',
      'Recover into the correct position after the immediate play.',
    ],
    tags: ['Transition', 'Movement', 'Decision making'],
    coachNotes:
      'Players should learn the difference between following a route and blindly following a route. The route is the normal plan; the ball always has priority.',
  },
];