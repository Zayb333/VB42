/*
 * ROUTE LIBRARY
 * -------------
 * A route is one player's movement, written so a young player can follow it.
 * Rotations point at routes by `id` (rotation.players[id].routeIds).
 *
 * The back-row setter IS a passer in this system.
 * The front-row setter is the protected primary setter.
 */

export const routes = [
  {
    id: 'setter-back-pass-and-transition',
    title: 'Back-Row Setter — Pass and Transition',
    position: 'setter',
    row: 'back',
    status: 'confirmed',
    start: 'Your legal starting zone for this rotation.',
    waitFor: 'Server contact',
    move:
      'Move into your serve-receive position and be ready to pass. After you pass, immediately get ready for the next ball.',
    watch:
      'Watch the server, the ball, and the passer next to you. Be ready to help if the ball comes toward the middle.',
    finish:
      'Stay in the back row and be ready to defend. Do not leave your area just to chase the second ball unless the front-row setter cannot take it.',
    why:
      'The back-row setter is one of our four passers. Keeping her in the passing group gives the team another reliable passer while the front-row setter gets ready to set.',
    path: [],
    coachNotes:
      'The exact serve-receive location changes by rotation. Do not attach this route to a specific court path until the rotation has been defined.',
    commonMistakes: [
      'Forgetting that the back-row setter is a passer.',
      'Leaving the passing area too early after the serve.',
      'Following the front-row setter toward the setting spot.',
      'Watching only the server instead of reading the ball after contact.',
    ],
  },

  {
    id: 'setter-front-to-setting',
    title: 'Front-Row Setter — Move to Setting Position',
    position: 'setter',
    row: 'front',
    status: 'confirmed',
    start: 'Your legal starting zone for this rotation.',
    waitFor: 'Server contact',
    move:
      'After the serve is contacted, move quickly to the setting spot just off the net between Zones 2 and 3.',
    watch:
      'Watch the pass while you move. Try to arrive early enough to stop and get balanced.',
    finish:
      'Get balanced at the setting spot and face the court so you can see your hitters.',
    why:
      'The setter needs time to get under the second ball and make a controlled set. Getting there early makes the next play easier.',
    path: [],
    coachNotes:
      'The exact path depends on the rotation and the serve-receive formation. Rotation-specific routes should provide the actual starting point and path.',
    commonMistakes: [
      'Waiting for the pass before moving.',
      'Standing directly under the net.',
      'Arriving at the setting spot while still moving.',
      'Watching only the ball and not seeing the hitters.',
    ],
  },

  {
    id: 'setter-front-second-ball',
    title: 'Front-Row Setter — Take the Second Ball',
    position: 'setter',
    row: 'front',
    status: 'confirmed',
    start: 'Setting position.',
    waitFor: 'The first pass or first ball.',
    move:
      'Read the first ball and move to get underneath the second ball.',
    watch:
      'Watch the ball all the way to your hands. Before you set, see which hitters are available.',
    finish:
      'Stop, get balanced, and send the ball to the hitter you choose.',
    why:
      'The setter has the best view of the court and can give the team a better attacking choice when she gets to the second ball early.',
    path: [],
    coachNotes:
      'This is a live-play route rather than a fixed court path.',
    commonMistakes: [
      'Calling for a ball she cannot reach.',
      'Running into a teammate instead of communicating.',
      'Setting while off balance.',
      'Forgetting to look for an available hitter.',
    ],
  },

  {
    id: 'setter-front-emergency-release',
    title: 'Front-Row Setter — Setter Out',
    position: 'setter',
    row: 'front',
    status: 'confirmed',
    start: 'Wherever the setter is when the ball comes to her.',
    waitFor: 'A ball she cannot safely play as the second ball.',
    move:
      'Call “Setter out!” so a teammate knows she needs to take the second ball.',
    watch:
      'After calling out, stay involved in the play and get ready to attack, cover, or defend.',
    finish:
      'Do not stand and watch. Follow the ball and help the team with the next job.',
    why:
      'Calling “Setter out!” prevents two players from chasing the same ball and makes it clear that someone else needs to take the second ball.',
    path: [],
    coachNotes:
      'The specific emergency second-ball player should be assigned in each rotation.',
    commonMistakes: [
      'Trying to take a ball she cannot reach.',
      'Not calling “Setter out!” early enough.',
      'Calling it and then stopping instead of continuing the play.',
    ],
  },

  {
    id: 'middle-back-deep',
    title: 'Middle Back — Protect Deep',
    position: 'middle',
    row: 'back',
    status: 'confirmed',
    start: 'Your legal starting zone for this rotation.',
    waitFor: 'Server contact.',
    move:
      'After the serve, get ready to defend the deep part of the court.',
    watch:
      'Watch the hitter and the ball. Be ready for a deep ball, especially one coming over the front-row players.',
    finish:
      'Stay responsible for the deep area while also helping the middle when the play requires it.',
    why:
      'Someone has to protect the back of the court. Middle Back owns that job so the rest of the team knows who has the deep ball.',
    path: [],
    coachNotes:
      'Exact defensive depth and lateral position should be defined in each rotation.',
    commonMistakes: [
      'Moving too far forward and leaving deep open.',
      'Assuming a side player will take the deep ball.',
      'Standing still instead of reading the hitter.',
    ],
  },

  {
    id: 'middle-back-middle-help',
    title: 'Middle Back — Help Protect the Middle',
    position: 'middle',
    row: 'back',
    status: 'confirmed',
    start: 'Your defensive area.',
    waitFor: 'The ball moving toward the middle.',
    move:
      'Stay close enough to help with a ball that drops into the middle without giving away your deep responsibility.',
    watch:
      'Watch the space between teammates. If nobody is close to a middle ball, be ready to step in.',
    finish:
      'Take the ball when it is yours and communicate when a teammate should take it.',
    why:
      'The middle is one of the easiest places for a ball to fall when everyone assumes someone else has it.',
    path: [],
    coachNotes:
      'This is a principle route. Rotation-specific defensive positions determine exactly how far the player moves.',
    commonMistakes: [
      'Staying so deep that the middle is uncovered.',
      'Moving so far forward that deep is uncovered.',
      'Waiting for another player to call the ball.',
    ],
  },

  {
    id: 'outside-front-left-attack',
    title: 'Front-Row Outside — Move to Attack',
    position: 'outside',
    row: 'front',
    status: 'confirmed',
    start: 'Your legal starting zone for this rotation.',
    waitFor: 'Server contact and the setter getting to the second ball.',
    move:
      'After the serve, get into position to attack from the left side of the net.',
    watch:
      'Watch the setter and the ball. Be ready to approach when the setter has the ball under control.',
    finish:
      'Be ready to attack from the left side and then move into coverage after the attack.',
    why:
      'The outside gives the setter a clear attacking option on the left side of the net.',
    path: [],
    coachNotes:
      'Exact approach position and timing should be defined as the team develops its attacking system.',
    commonMistakes: [
      'Moving before the setter has control of the ball.',
      'Standing too close to the setter.',
      'Forgetting to cover after attacking.',
    ],
  },

  {
    id: 'middle-front-attack',
    title: 'Front-Row Middle — Get Ready to Attack',
    position: 'middle',
    row: 'front',
    status: 'confirmed',
    start: 'Your legal starting zone for this rotation.',
    waitFor: 'Server contact and the setter reading the first pass.',
    move:
      'After the serve, get ready to attack from the middle when the play allows it.',
    watch:
      'Watch the setter and the first pass. Be ready to move when the setter has control.',
    finish:
      'Be available as a middle attack option and then be ready to cover the hitter.',
    why:
      'A middle attack gives the setter another option and can keep defenders from knowing exactly where the ball will go.',
    path: [],
    coachNotes:
      'The exact middle attacking location and timing should be introduced progressively.',
    commonMistakes: [
      'Leaving too early.',
      'Standing in the setter’s path.',
      'Forgetting that the play may change after a poor pass.',
    ],
  },

  {
    id: 'outside-back-pass-and-cover',
    title: 'Back-Row Outside — Pass and Defend',
    position: 'outside',
    row: 'back',
    status: 'confirmed',
    start: 'Your legal starting zone for this rotation.',
    waitFor: 'Server contact.',
    move:
      'Move into your serve-receive position, pass when the ball comes to you, then transition into your defensive area.',
    watch:
      'Watch the server, the ball, and the players around you. Be ready for a ball to the side or a short ball.',
    finish:
      'Be ready to defend your area and help cover the middle when needed.',
    why:
      'Passing does not end your job. After the pass, you have to get ready for the next ball.',
    path: [],
    coachNotes:
      'Exact passing and defensive locations are rotation-specific.',
    commonMistakes: [
      'Stopping after the pass.',
      'Watching the ball instead of getting into defensive position.',
      'Leaving a gap between players.',
    ],
  },
];