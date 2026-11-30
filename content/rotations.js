/*
 * ROTATIONS 1–6
 * -------------
 *
 * Fixed positional pairs:
 *
 *   Setter:  Zone 2 <-> Zone 5
 *   Middle:  Zone 3 <-> Zone 6
 *   Outside: Zone 4 <-> Zone 1
 *
 * Rotation direction:
 *
 *   1 -> 6 -> 5 -> 4 -> 3 -> 2 -> 1
 *
 * Three teaching patterns:
 *
 *   Pattern A = Rotations 1 and 4
 *   Pattern B = Rotations 2 and 5
 *   Pattern C = Rotations 3 and 6
 *
 * System rules:
 * - The front-row setter is the primary setter.
 * - The front-row setter is protected from serve receive.
 * - The back-row setter is one of the four passers.
 * - Middle Back owns deep responsibility.
 * - Whenever possible, the four passers form a diamond:
 *     deep = Middle Back
 *     middle = a player close enough to help the middle
 *     sides = two additional passers
 * - Players must maintain their legal starting relationships until
 *   the server contacts the ball.
 * - After serve contact, players release into their playing jobs.
 * - Starting position is not the same as playing position.
 * - The ball always has priority over the formation.
 */

import { rotationTemplate } from './rotation-template.js';

function merge(base, extra) {
  if (extra === undefined) return base;
  if (Array.isArray(extra) || extra === null || typeof extra !== 'object') {
    return extra;
  }

  const out = { ...base };

  for (const key of Object.keys(extra)) {
    const b = base ? base[key] : undefined;

    out[key] =
      b && typeof b === 'object' && !Array.isArray(b)
        ? merge(b, extra[key])
        : extra[key];
  }

  return out;
}

function defineRotation(data) {
  return merge(rotationTemplate(data.number), data);
}

const PLAYER_NAMES = {
  'setter-front': 'Setter Front',
  'middle-front': 'Middle Front',
  'outside-front': 'Outside Front',
  'setter-back': 'Setter Back',
  'middle-back': 'Middle Back',
  'outside-back': 'Outside Back',
};

const PLAYER_ROUTES = {
  'setter-front': [
    'setter-front-to-setting',
    'setter-front-second-ball',
    'setter-front-emergency-release',
  ],

  'middle-front': [
    'middle-front-attack',
  ],

  'outside-front': [
    'outside-front-left-attack',
  ],

  'setter-back': [
    'setter-back-pass-and-transition',
  ],

  'middle-back': [
    'middle-back-deep',
    'middle-back-middle-help',
  ],

  'outside-back': [
    'outside-back-pass-and-cover',
  ],
};

/*
 * Court relationships.
 *
 * Front row:
 *   4 = left
 *   3 = middle
 *   2 = right
 *
 * Back row:
 *   5 = left
 *   6 = middle
 *   1 = right
 */

const ZONE_INFO = {
  4: { row: 'front', side: 'left', column: 'left' },
  3: { row: 'front', side: 'middle', column: 'middle' },
  2: { row: 'front', side: 'right', column: 'right' },

  5: { row: 'back', side: 'left', column: 'left' },
  6: { row: 'back', side: 'middle', column: 'middle' },
  1: { row: 'back', side: 'right', column: 'right' },
};

const FRONT_BY_COLUMN = {
  left: 4,
  middle: 3,
  right: 2,
};

const BACK_BY_COLUMN = {
  left: 5,
  middle: 6,
  right: 1,
};

function roleAtZone(zoneMap, zone) {
  return Object.keys(zoneMap).find(
    (player) => zoneMap[player] === zone
  );
}

function relationshipsFor(zoneMap, player) {
  const zone = zoneMap[player];
  const info = ZONE_INFO[zone];

  if (!info) {
    return {
      beside: null,
      inFrontOf: null,
      behind: null,
      leftOf: null,
      rightOf: null,
    };
  }

  const relationships = {
    beside: null,
    inFrontOf: null,
    behind: null,
    leftOf: null,
    rightOf: null,
  };

  const rowZones =
    info.row === 'front'
      ? [4, 3, 2]
      : [5, 6, 1];

  const rowIndex = rowZones.indexOf(zone);

  const leftZone = rowZones[rowIndex - 1];
  const rightZone = rowZones[rowIndex + 1];

  if (leftZone !== undefined) {
    relationships.leftOf = roleAtZone(zoneMap, leftZone)
      ? PLAYER_NAMES[roleAtZone(zoneMap, leftZone)]
      : null;
  }

  if (rightZone !== undefined) {
    relationships.rightOf = roleAtZone(zoneMap, rightZone)
      ? PLAYER_NAMES[roleAtZone(zoneMap, rightZone)]
      : null;
  }

  const oppositeZone =
    info.row === 'front'
      ? BACK_BY_COLUMN[info.column]
      : FRONT_BY_COLUMN[info.column];

  const oppositePlayer = roleAtZone(zoneMap, oppositeZone);

  if (oppositePlayer) {
    if (info.row === 'front') {
      relationships.behind = PLAYER_NAMES[oppositePlayer];
    } else {
      relationships.inFrontOf = PLAYER_NAMES[oppositePlayer];
    }
  }

  const besidePlayers = [];

  if (relationships.leftOf) besidePlayers.push(relationships.leftOf);
  if (relationships.rightOf) besidePlayers.push(relationships.rightOf);

  relationships.beside =
    besidePlayers.length > 0
      ? besidePlayers.join(' and ')
      : null;

  return relationships;
}

function legalNoteFor(player, zone) {
  const info = ZONE_INFO[zone];

  if (player === 'setter-front') {
    return `The front-row setter starts in Zone ${zone} and is protected from serve receive. She must remain in her legal starting relationship until serve contact.`;
  }

  if (player === 'setter-back') {
    return `The back-row setter starts in Zone ${zone} and is one of the four serve-receive passers. She must remain in her legal starting relationship until serve contact.`;
  }

  if (player === 'middle-back') {
    return `Middle Back starts in Zone ${zone}. She must remain legally positioned until serve contact, then takes responsibility for deep court.`;
  }

  return `This player starts in Zone ${zone} and must remain in the correct legal relationship until serve contact.`;
}

function cannotBeforeServeFor(player) {
  if (player === 'setter-front') {
    return 'Do not move toward the setting spot before serve contact.';
  }

  if (player === 'setter-back') {
    return 'Do not leave the legal starting relationship early.';
  }

  if (player === 'middle-back') {
    return 'Do not move early toward deep defense.';
  }

  return 'Do not move early toward your playing position.';
}

function playerPreServeJob(player) {
  switch (player) {
    case 'setter-front':
      return 'Call “I got hands,” confirm the rotation, and prepare to move to the setting spot after serve contact.';

    case 'setter-back':
      return 'Prepare to pass as one of the four serve-receive players.';

    case 'middle-back':
      return 'Prepare to pass while remembering that you will own deep after the serve.';

    case 'middle-front':
      return 'Prepare to transition toward the middle attack area and help protect the middle.';

    case 'outside-front':
      return 'Prepare to pass when needed, then transition toward the outside attack area.';

    case 'outside-back':
      return 'Prepare to pass and transition into your back-row defensive responsibility.';

    default:
      return 'Prepare for serve contact.';
  }
}

function playerSaysFor(player, zone) {
  switch (player) {
    case 'setter-front':
      return {
        start: `Start in Zone ${zone}.`,
        check: 'Find the players beside you and behind you. Make sure the starting relationships are correct.',
        whenServeHit: 'Go to the setting spot.',
        watch: 'Watch the pass and get ready for the second ball.',
        afterPass: 'Get under the second ball and set.',
        ifBallComesBack: 'Be ready to defend.',
        remember: 'You are protected. Get ready for the second ball.',
      };

    case 'setter-back':
      return {
        start: `Start in Zone ${zone}.`,
        check: 'Find the players beside you and in front of you. Remember that you are one of the four passers.',
        whenServeHit: 'Pass, then transition.',
        watch: 'Watch the serve and the ball.',
        afterPass: 'Move into your back-row defensive job.',
        ifBallComesBack: 'Help protect the middle.',
        remember: 'Back-row setter passes.',
      };

    case 'middle-back':
      return {
        start: `Start in Zone ${zone}.`,
        check: 'Find the players beside you and in front of you.',
        whenServeHit: 'Pass, then get ready for deep.',
        watch: 'Watch the serve and the ball.',
        afterPass: 'Move into deep defense.',
        ifBallComesBack: 'Own deep.',
        remember: 'You own deep.',
      };

    case 'middle-front':
      return {
        start: `Start in Zone ${zone}.`,
        check: 'Find the Setter and Outside around you.',
        whenServeHit: 'Move toward the middle attack area.',
        watch: 'Watch the pass and setter.',
        afterPass: 'Get ready to attack or cover.',
        ifBallComesBack: 'Protect the middle and be ready for a short ball.',
        remember: 'Do not leave the middle open.',
      };

    case 'outside-front':
      return {
        start: `Start in Zone ${zone}.`,
        check: 'Find the Middle and your back-row relationship.',
        whenServeHit: 'Pass if the ball comes to you, then transition.',
        watch: 'Watch the serve and pass.',
        afterPass: 'Get ready to attack from the outside.',
        ifBallComesBack: 'Protect the outside and help the middle.',
        remember: 'Be ready for a short ball.',
      };

    case 'outside-back':
      return {
        start: `Start in Zone ${zone}.`,
        check: 'Find the players beside you and in front of you.',
        whenServeHit: 'Pass your area, then transition.',
        watch: 'Watch the serve and the ball.',
        afterPass: 'Move into back-row defense.',
        ifBallComesBack: 'Protect your side and help the middle.',
        remember: 'Do not leave the middle uncovered.',
      };

    default:
      return {
        start: `Start in Zone ${zone}.`,
        check: 'Check your legal relationship.',
        whenServeHit: 'Release after serve contact.',
        watch: 'Watch the ball.',
        afterPass: 'Transition.',
        ifBallComesBack: 'React to the ball.',
        remember: 'Play the ball first.',
      };
  }
}

function playerCoachNotes(player) {
  switch (player) {
    case 'setter-front':
      return 'Primary setter. Protected from serve receive. Her first priority after serve contact is getting to the setting spot.';

    case 'setter-back':
      return 'Back-row setter. She is one of the four passers and transitions into defense after the first contact.';

    case 'middle-back':
      return 'Middle Back owns deep. She should not drift so far forward that the deep court is left open.';

    case 'middle-front':
      return 'Front-row Middle is a primary attack option and an important part of middle coverage.';

    case 'outside-front':
      return 'Front-row Outside is a primary attack option and is also the fourth passer in this system.';

    case 'outside-back':
      return 'Outside Back helps cover a side of the court and closes gaps toward the middle.';

    default:
      return null;
  }
}

function buildPlayers(zoneMap) {
  const players = {};

  for (const player of Object.keys(PLAYER_NAMES)) {
    const zone = zoneMap[player];

    players[player] = {
      start: zone,

      relationships: relationshipsFor(zoneMap, player),

      legalNote: legalNoteFor(player, zone),

      cannotBeforeServe: cannotBeforeServeFor(player),

      preServeJob: playerPreServeJob(player),

      playerSays: playerSaysFor(player, zone),

      routeIds: PLAYER_ROUTES[player] || [],

      coachNotes: playerCoachNotes(player),
    };
  }

  return players;
}

/*
 * The four serve-receive players are:
 *
 *   - Front-row Outside
 *   - Back-row Setter
 *   - Middle Back
 *   - Outside Back
 *
 * The front-row setter is protected.
 *
 * The diamond is intentionally simple:
 *
 *   Middle Back = deep
 *   one passer = middle help
 *   two passers = sides
 *
 * The exact side assignments can change based on the rotation.
 */

const RECEIVE_SHAPES = {
  1: {
    left: 'outside-front',
    middle: 'setter-back',
    right: 'outside-back',
  },

  2: {
    left: 'setter-back',
    middle: 'outside-back',
    right: 'outside-front',
  },

  3: {
    left: 'outside-back',
    middle: 'setter-back',
    right: 'outside-front',
  },

  4: {
    left: 'outside-back',
    middle: 'setter-back',
    right: 'outside-front',
  },

  5: {
    left: 'outside-front',
    middle: 'setter-back',
    right: 'outside-back',
  },

  6: {
    left: 'outside-front',
    middle: 'setter-back',
    right: 'outside-back',
  },
};

function buildServeReceive(rotationNumber) {
  const shape = RECEIVE_SHAPES[rotationNumber];

  return {
    passers: [
      shape.left,
      shape.middle,
      'middle-back',
      shape.right,
    ],

    diamond: {
      deep: 'middle-back',
      middle: shape.middle,
      left: shape.left,
      right: shape.right,
    },

    positions: {
      [shape.left]: {
        x: 2.0,
        y: 5.7,
        label: 'Left-side passer',
      },

      [shape.middle]: {
        x: 4.5,
        y: 5.6,
        label: 'Middle passer',
      },

      'middle-back': {
        x: 4.5,
        y: 7.6,
        label: 'Deep responsibility',
      },

      [shape.right]: {
        x: 7.0,
        y: 5.7,
        label: 'Right-side passer',
      },
    },

    middleHelper:
      `${PLAYER_NAMES[shape.middle]} helps protect the middle while Middle Back remains responsible for deep.`,

    explanation:
      'The front-row setter is protected. The back-row setter is one of the four passers. Middle Back owns deep, one passer helps protect the middle, and the two side passers protect the sides.',
  };
}

function buildRelease() {
  return {
    summary:
      'After serve contact, the front-row setter moves to the setting spot. The four passers transition out of the passing shape into their next responsibilities.',

    moves: {
      'setter-front': {
        to: {
          x: 6,
          y: 0.9,
          label: 'Setting spot',
        },
        routeId: 'setter-front-to-setting',
        note:
          'Move to the setting spot between Zones 2 and 3 after serve contact.',
      },

      'middle-front': {
        to: {
          x: 4.5,
          y: 2.0,
          label: 'Middle attack area',
        },
        routeId: 'middle-front-attack',
        note:
          'Transition toward the middle attack area.',
      },

      'outside-front': {
        to: {
          x: 1.2,
          y: 2.0,
          label: 'Outside attack area',
        },
        routeId: 'outside-front-left-attack',
        note:
          'Transition toward the outside attack area.',
      },

      'setter-back': {
        to: {
          x: 4.5,
          y: 6.5,
          label: 'Back-row defense',
        },
        routeId: 'setter-back-pass-and-transition',
        note:
          'Pass first, then transition into back-row defense.',
      },

      'middle-back': {
        to: {
          x: 4.5,
          y: 7.5,
          label: 'Deep area',
        },
        routeId: 'middle-back-deep',
        note:
          'Protect deep court.',
      },

      'outside-back': {
        to: {
          x: 7.0,
          y: 6.5,
          label: 'Back-row defense',
        },
        routeId: 'outside-back-pass-and-cover',
        note:
          'Pass, then transition into back-row defense and help cover the middle.',
      },
    },
  };
}

function buildFirstPass(rotationNumber) {
  const shape = RECEIVE_SHAPES[rotationNumber];

  return {
    summary:
      'Four players pass. The front-row setter is protected. The back-row setter is one of the passers, Middle Back owns deep, and the other passers protect the sides and middle.',

    byPlayer: {
      'middle-back':
        'Own deep balls. Communicate when the ball is moving toward your area.',

      'setter-back':
        'Pass the ball and help protect the middle after your first contact.',

      'outside-front':
        'Take balls in your passing area and help with balls moving toward the middle.',

      'outside-back':
        'Take balls in your passing area and help close gaps toward the middle.',
    },

    shapeNote:
      `In this rotation, ${PLAYER_NAMES[shape.left]} starts as the left-side passer, ${PLAYER_NAMES[shape.middle]} helps protect the middle, and ${PLAYER_NAMES[shape.right]} protects the right side.`,
  };
}

function buildSetter(rotationNumber, setterZone) {
  let transitionNote =
    `After serve contact, move from Zone ${setterZone} to the setting spot just off the net between Zones 2 and 3.`;

  if (setterZone === 3) {
    transitionNote =
      'After serve contact, move slightly toward the setting spot between Zones 2 and 3.';
  }

  return {
    who: 'setter-front',

    howSheGetsThere: transitionNote,

    watches:
      'Watch the pass while moving. Adjust your feet based on where the ball actually goes.',

    ifSecondBall:
      'If you can take the second ball, take it and set. If you cannot, call “Setter out!”',

    whoTakesSecondIfSetterOut:
      'The closest available teammate takes the second ball after hearing “Setter out!”',

    notes:
      'The front-row setter is protected from serve receive. Her job is to get to the setting spot, take second ball when possible, and organize the attack.',
  };
}

function buildAttack(rotationNumber) {
  const advancedOppositePlayer =
    rotationNumber === 2 || rotationNumber === 5
      ? 'setter-back'
      : 'outside-back';

  return {
    options: [
      {
        type: 'outside',
        player: 'outside-front',
        note:
          'Primary attack option. Start here when teaching the system.',
      },

      {
        type: 'middle',
        player: 'middle-front',
        note:
          'Second attack option. Add this after the team understands the Outside attack and can move without getting in each other’s way.',
      },

      {
        type: 'opposite',
        player: advancedOppositePlayer,
        note:
          'Advanced back-right attack. The back-row attacker must take off behind the attack line.',
      },

      {
        type: 'pipe',
        player: 'middle-back',
        note:
          'Advanced Pipe attack from behind the attack line. Add this only after the basic system is reliable.',
      },
    ],

    positions: {
      'outside-front': {
        x: 1.2,
        y: 2.0,
        label: 'Outside attack',
      },

      'middle-front': {
        x: 4.5,
        y: 2.0,
        label: 'Middle attack',
      },

      'setter-front': {
        x: 6,
        y: 0.9,
        label: 'Setting spot',
      },
    },
  };
}

function buildCoverage() {
  return {
    summary:
      'After the setter sets, the hitters attack while the rest of the team gets ready for the ball to come back. Keep the middle protected.',

    whoCoversAttacker:
      'The closest available teammates cover the hitter and the areas where a blocked, tipped, or deflected ball could fall.',

    whoProtectsMiddle:
      'The front-row Middle and the closest available back-row player protect the middle.',

    positions: {},
  };
}

function buildDefense() {
  return {
    summary:
      'Middle Back owns deep. The other back-row players protect the sides and help close gaps toward the middle.',

    deep: 'middle-back',

    whoProtectsMiddle:
      'The closest available back-row player and the front-row Middle help protect the middle.',

    shortBalls:
      'Front-row players stay alert for short tips, especially balls that can fall behind the outside players. Do not assume Middle Back will run forward for every short ball.',

    positions: {},
  };
}

function buildSituations() {
  return {
    'short-serve':
      'The nearest passer steps forward and takes the ball. If it falls between two players, communicate early instead of both waiting.',

    'net-graze':
      'React forward if the ball barely clears the net. The closest player takes it while the others prepare for the next contact.',

    'short-tip':
      'The closest player reacts forward. Middle Back keeps deep responsibility unless the ball clearly requires a different response.',

    'between-players':
      'Call early and loudly. The player who can get there first takes the ball while the other player gets out of the way.',

    overpass:
      'Recognize the overpass quickly. If the ball is attackable, the front row prepares to attack it.',

    'bad-pass':
      'The setter adjusts to the pass. If she can still take second ball, she does. If she cannot, she calls “Setter out!”',

    'setter-first-ball':
      'If the ball comes directly to the setter and she can make a controlled first contact, she plays it and communicates the next job.',

    'setter-out':
      'The setter calls “Setter out!” when she cannot take second ball. The closest available teammate takes it.',

    'comes-back':
      'React to the ball first. Do not stop just because the team was transitioning. Recover into the system after the immediate play is handled.',

    'not-transitioned':
      'If you are still standing where you passed, move once you know where the next ball is going. Passing is only the first part of your job.',
  };
}

function buildCommonMistakes() {
  return [
    'Players confuse the legal starting position with the playing position.',
    'The front-row setter tries to pass instead of preparing for second ball.',
    'The back-row setter forgets that she is one of the four passers.',
    'Middle Back moves too far forward and leaves deep uncovered.',
    'Players stop moving after they pass.',
    'Two players chase the same ball and leave another area open.',
    'Players leave the middle uncovered.',
    'A player moves before serve contact and loses the legal starting relationship.',
    'Players watch the ball instead of transitioning into their next job.',
    'Players forget to reset to their legal starting spots before the next serve.',
  ];
}

/*
 * ================================================================
 * ROTATION MAP
 * ================================================================
 *
 * These are the actual six starting formations.
 *
 * R1:
 *   4 Outside Front
 *   3 Middle Front
 *   2 Setter Front
 *   5 Setter Back
 *   6 Middle Back
 *   1 Outside Back
 *
 * R2:
 *   4 Setter Back
 *   3 Outside Front
 *   2 Middle Front
 *   5 Middle Back
 *   6 Outside Back
 *   1 Setter Front
 *
 * R3:
 *   4 Middle Back
 *   3 Setter Back
 *   2 Outside Front
 *   5 Outside Back
 *   6 Setter Front
 *   1 Middle Front
 *
 * R4:
 *   4 Outside Back
 *   3 Middle Back
 *   2 Setter Back
 *   5 Setter Front
 *   6 Middle Front
 *   1 Outside Front
 *
 * R5:
 *   4 Setter Front
 *   3 Outside Back
 *   2 Middle Back
 *   5 Middle Front
 *   6 Outside Front
 *   1 Setter Back
 *
 * R6:
 *   4 Middle Front
 *   3 Setter Front
 *   2 Outside Back
 *   5 Outside Front
 *   6 Middle Back
 *   1 Setter Back
 */

const ROTATION_MAPS = {
  1: {
    'setter-front': 2,
    'middle-front': 3,
    'outside-front': 4,
    'setter-back': 5,
    'middle-back': 6,
    'outside-back': 1,
  },

  2: {
    'setter-front': 1,
    'middle-front': 2,
    'outside-front': 3,
    'setter-back': 4,
    'middle-back': 5,
    'outside-back': 6,
  },

  3: {
    'setter-front': 6,
    'middle-front': 1,
    'outside-front': 2,
    'setter-back': 3,
    'middle-back': 4,
    'outside-back': 5,
  },

  4: {
    'setter-front': 5,
    'middle-front': 6,
    'outside-front': 1,
    'setter-back': 2,
    'middle-back': 3,
    'outside-back': 4,
  },

  5: {
    'setter-front': 4,
    'middle-front': 5,
    'outside-front': 6,
    'setter-back': 1,
    'middle-back': 2,
    'outside-back': 3,
  },

  6: {
    'setter-front': 3,
    'middle-front': 4,
    'outside-front': 5,
    'setter-back': 6,
    'middle-back': 1,
    'outside-back': 2,
  },
};

const ROTATION_META = {
  1: {
    pattern: 'A',
    title: 'Setter starts on the right',
    setterZone: 2,
    explanation:
      'Find the front-row setter starting in Zone 2. That identifies Pattern A and Rotation 1.',
    coachNotes:
      'This is the easiest rotation for teaching the basic 4–2 because the front-row setter starts close to the setting area. Focus on reset, legal starting positions, the protected setter, four-person passing, and Middle Back owning deep.',
  },

  2: {
    pattern: 'B',
    title: 'Setter starts on the left',
    setterZone: 4,
    explanation:
      'Find the front-row setter starting in Zone 4. That identifies Pattern B and Rotation 2.',
    coachNotes:
      'This rotation teaches the setter to travel farther from her starting spot while the four passers establish the diamond.',
  },

  3: {
    pattern: 'C',
    title: 'Setter starts in the middle',
    setterZone: 3,
    explanation:
      'Find the front-row setter starting in Zone 3. That identifies Pattern C and Rotation 3.',
    coachNotes:
      'This rotation is useful for teaching the setter transition because she starts near the setting area. Reinforce that she still cannot move until serve contact.',
  },

  4: {
    pattern: 'A',
    title: 'Setter starts on the right — second cycle',
    setterZone: 2,
    explanation:
      'Find the front-row setter starting in Zone 2. This is the second occurrence of Pattern A.',
    coachNotes:
      'Pattern A repeats here with different players in the zones. Teach the girls to recognize the pattern rather than memorize player-specific locations.',
  },

  5: {
    pattern: 'B',
    title: 'Setter starts on the left — second cycle',
    setterZone: 4,
    explanation:
      'Find the front-row setter starting in Zone 4. This is the second occurrence of Pattern B.',
    coachNotes:
      'Pattern B repeats here. Reinforce that starting position and playing position are different and that the setter releases after serve contact.',
  },

  6: {
    pattern: 'C',
    title: 'Setter starts in the middle — second cycle',
    setterZone: 3,
    explanation:
      'Find the front-row setter starting in Zone 3. This is the second occurrence of Pattern C.',
    coachNotes:
      'Pattern C repeats here. Use it to reinforce recognition of the rotation from the setter rather than memorizing individual player locations.',
  },
};

function createRotation(number) {
  const zoneMap = ROTATION_MAPS[number];
  const meta = ROTATION_META[number];

  return defineRotation({
    number,
    pattern: meta.pattern,
    title: meta.title,

    identification: {
      setterZone: meta.setterZone,
      explanation: meta.explanation,
    },

    players: buildPlayers(zoneMap),

    serveReceive: buildServeReceive(number),

    release: buildRelease(),

    firstPass: buildFirstPass(number),

    setter: buildSetter(number, meta.setterZone),

    attack: buildAttack(number),

    coverage: buildCoverage(),

    defense: buildDefense(),

    situations: buildSituations(),

    commonMistakes: buildCommonMistakes(),

    drillIds: [
      'quick-transition',
    ],

    coachNotes: meta.coachNotes,
  });
}

/*
 * The three patterns describe the three starting shapes.
 *
 * Pattern A:
 *   Front-row setter starts in Zone 2.
 *
 * Pattern B:
 *   Front-row setter starts in Zone 4.
 *
 * Pattern C:
 *   Front-row setter starts in Zone 3.
 *
 * The second occurrence of each pattern happens after the players
 * have moved through the opposite half of the rotation cycle.
 */

export const patterns = [
  {
    id: 'A',
    name: 'Setter starts on the right',
    rotations: [1, 4],
    description:
      'The front-row setter starts in Zone 2. After serve contact, she moves toward the setting spot between Zones 2 and 3.',
  },

  {
    id: 'B',
    name: 'Setter starts on the left',
    rotations: [2, 5],
    description:
      'The front-row setter starts in Zone 4. After serve contact, she releases toward the setting spot between Zones 2 and 3.',
  },

  {
    id: 'C',
    name: 'Setter starts in the middle',
    rotations: [3, 6],
    description:
      'The front-row setter starts in Zone 3. After serve contact, she releases toward the setting spot between Zones 2 and 3.',
  },
];

export const rotations = [
  createRotation(1),
  createRotation(2),
  createRotation(3),
  createRotation(4),
  createRotation(5),
  createRotation(6),
];