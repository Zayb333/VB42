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
    {
      id: 'start',
      title: 'Starting position',
      text: 'Every rally begins from your correct starting spot. Your starting spot is based on the rotation, not where you finished the last rally.',
    },
    {
      id: 'recognize',
      title: 'Recognizing the rotation',
      text: 'Find the setter. The setter’s starting zone tells everyone which rotation we are in, so everyone knows where to start.',
    },
    {
      id: 'wait',
      title: 'Waiting for the serve',
      text: 'Stay in your legal starting spot until the server contacts the ball. Do not leave early just because you know where you want to go.',
    },
    {
      id: 'move',
      title: 'Moving after serve contact',
      text: 'Once the server hits the ball, you are allowed to leave your starting spot and follow your route to the place where you actually play the ball.',
    },
    {
      id: 'pass',
      title: 'Passing',
      text: 'Four players pass. The setter is not one of them, because she needs to be ready for the second ball.',
    },
    {
      id: 'transition',
      title: 'Transitioning',
      text: 'Your job does not end when you pass. As soon as you know where the ball is going, start moving toward your next job.',
    },
    {
      id: 'attack',
      title: 'Attacking',
      text: 'The front-row setter sets from just off the net, between Zone 2 and Zone 3. The team starts with simple attacks and adds more options as players are ready.',
    },
    {
      id: 'cover',
      title: 'Covering',
      text: 'When a teammate attacks, everyone else gets ready for a ball that comes back. Someone must stay close enough to help in the middle.',
    },
    {
      id: 'defend',
      title: 'Defending',
      text: 'Middle Back is responsible for the deep part of the court, while the rest of the team protects the sides, short areas, and middle.',
    },
    {
      id: 'communicate',
      title: 'Communicating',
      text: '“I got hands.” “Setter out!” These calls tell teammates what is happening so everyone knows who has the next job.',
    },
  ],

  // Positional pairs. Each pair stays opposite each other through every rotation.
  positions: [
    {
      id: 'setter',
      name: 'Setter',
      frontZone: 2,
      backZone: 5,
      summary:
        'The setter is responsible for the second ball. The front-row setter is always the primary setter, and the back-row setter is protected during serve receive.',
      facts: [
        'The front-row setter is always the primary setter.',
        'The setter is the team’s rotation identifier. Before every serve she calls “I got hands.”',
        'The back-row setter is protected from serve receive so she can get to the second ball.',
        'If the ball comes to the setter and she can play it, she takes the second ball.',
        'If she cannot play the second ball, she calls “Setter out!” so another player knows to take it.',
        'The setter gets to her setting spot just off the net, between Zone 2 and Zone 3.',
        'The setter should face toward the middle and outside side of the court when setting.',
      ],
    },
    {
      id: 'middle',
      name: 'Middle',
      frontZone: 3,
      backZone: 6,
      summary:
        'The front-row middle is one of the team’s first attacking options. Middle Back is responsible for the deep part of the court.',
      facts: [
        'Middle Back remains responsible for the deep part of the court during serve receive and defense.',
        'The middle of the court should always have someone close enough to help when possible.',
        'The front-row middle is one of the first attacks the team learns.',
        'Later, Middle Back can learn to attack from behind the attack line as a Pipe hitter.',
      ],
    },
    {
      id: 'outside',
      name: 'Outside',
      frontZone: 4,
      backZone: 1,
      summary:
        'The front-row outside is one of the team’s main attacking options and attacks from the left side of the net.',
      facts: [
        'The front-row outside attacks from the left side of the net.',
        'The outside attack is one of the first attacks the team learns.',
        'The back-row outside helps cover the court and can later become part of more advanced offensive options.',
      ],
    },
  ],

  pairingWhy:
    'The two players in a pair always stand opposite each other in the rotation. When the team rotates, the back-row partner moves toward the front row while the front-row partner moves toward the back row. This keeps one Setter, one Middle and one Outside in the front row, and one of each in the back row.',

  // The front-row setter is the primary setter and calls the team's rotation cue.
  handsCaller: 'setter-front',

  handsCall: 'I got hands.',
  setterOutCall: 'Setter out!',

  /*
   * Players need to understand that these are three different things:
   *
   * 1. Starting spot — where you must legally be before the serve.
   * 2. Playing spot — where you go after the serve and where you expect
   *    to play the ball.
   * 3. Reaction spot — where you move based on what actually happens.
   */
  positionConcepts: [
    {
      id: 'starting',
      title: 'Starting spot',
      text:
        'This is where you stand before the serve. It is determined by the rotation and must be legal. Do not use your position from the last rally as your starting spot.',
    },
    {
      id: 'playing',
      title: 'Playing spot',
      text:
        'After the server contacts the ball, you leave your starting spot and move toward the place where your job happens. This is where you expect to pass, set, attack, or defend.',
    },
    {
      id: 'reaction',
      title: 'Reaction spot',
      text:
        'The ball may not go where you expected. When that happens, react to the ball. Move to help the team, communicate, and take the ball if it becomes your responsibility.',
    },
  ],

  preServeRoutine: [
    {
      title: 'Reset',
      text: 'After the rally ends, go back to your correct starting spot. Do not start the next rally from where you finished the last one.',
    },
    {
      title: 'Setter calls',
      text: 'The front-row setter calls, “I got hands.”',
    },
    {
      title: 'Find the setter',
      text: 'Everyone looks for the setter and sees which zone she is starting in.',
    },
    {
      title: 'Identify the rotation',
      text: 'Use the setter’s starting zone to identify the rotation.',
    },
    {
      title: 'Find your spot',
      text: 'Go to your own starting zone for that rotation.',
    },
    {
      title: 'Check your relationships',
      text: 'Make sure the players who should be beside, in front of, or behind you are in the correct relationship.',
    },
    {
      title: 'Check the serve-receive shape',
      text: 'Make sure the four passers are ready to cover the sides, middle and deep areas.',
    },
    {
      title: 'Wait',
      text: 'Stay in your legal starting position until the server contacts the ball.',
    },
    {
      title: 'Go',
      text: 'Once the ball is served, follow your route and move into your playing position.',
    },
  ],

  reset: {
    problem:
      'A rally ends and you are standing somewhere different from where you started. If you start the next rally from that new spot, the wrong player can end up in the wrong place and the rotation can become illegal.',
    rule:
      'After every rally, go back to your correct starting spot before the next serve.',
    reminder:
      'Where you finished the last rally is not where you start the next one.',
    steps: [
      'Reset',
      'Find the setter',
      'Identify the rotation',
      'Find your starting zone',
      'Check your positional relationship',
      'Check the serve-receive shape',
      'Get ready for serve',
      'Wait for serve contact',
      'Move',
    ],
  },

  serveReceive: {
    passers:
      'Four players pass the serve. The front-row setter is not one of the four passers because she needs to be ready for the second ball. The back-row setter is one of the four passers.',
    whySetterProtected:
	  'The front-row setter is protected because she needs to be available for the second ball.',
    shape:
      'Whenever the rotation and legal starting positions allow it, the four passers form a diamond. The goal is to protect deep, middle and both sides without leaving an easy short ball uncovered.',
    diamond: [
      {
        role: 'Deep',
        text: 'Middle Back stays responsible for the deep part of the court.',
      },
      {
        role: 'Middle',
        text: 'One passer stays in or close to the middle so there is someone available for balls that fall between players.',
      },
      {
        role: 'Sides',
        text: 'The other two passers cover the left and right sides.',
      },
    ],
    rotationNote:
      'Exactly who stands in each part of the diamond depends on the rotation and the legal starting positions.',
    legalityNote:
      'The serve-receive shape cannot override the legal starting order. If the player who will eventually protect the middle cannot legally start there, a legal back-row player can cover that area until the server contacts the ball. After contact, players release into their normal playing positions.',
    shortBallNote:
      'The team does not want both side players sitting too deep. Middle Back owns deep responsibility, while the rest of the shape helps protect short and middle areas.',
  },

  middlePhilosophy: {
    motto:
      'Someone should always be close enough to help with a ball that drops in the middle.',
    points: [
      'Middle Back stays responsible for the deep part of the court.',
      'The team avoids leaving the areas behind the front-row outside players open to short tips.',
      'In serve receive, the preferred shape is a diamond: one deep, one in the middle, and two on the sides.',
      'The middle responsibility continues after the serve. Players should keep watching the open middle during transitions and defense.',
      'If two teammates are both moving toward the same ball, communication should decide who takes it instead of both players assuming the other person has it.',
      'A ball that drops between two players is usually a positioning and communication problem, not simply a passing mistake.',
    ],
  },

  setterSpot: {
    where:
      'Just off the net, between Zone 2 and Zone 3. This is the team’s main setting spot.',
    movement:
      'The setter does not have to start the rally at the setting spot. She starts wherever the rotation requires, then moves to the setting spot after the server contacts the ball.',
    facing:
      'She faces toward the middle and outside side of the court when she sets.',
    priority:
      'The setter’s first job is to get to the second ball. She should not chase a first ball she cannot realistically control just because it is nearby.',
  },

  legalBasics: {
    // General volleyball rules (not team-specific system choices).
    rule:
      'Before the serve, every player must be in the correct rotational relationship with the teammates around her. Players must be in their legal order at the moment the server contacts the ball. Once the server contacts the ball, everyone is free to move to their playing positions.',
    moveWhen: 'When the server contacts the ball.',
    important:
      'Knowing where you want to play is not the same as being allowed to stand there before the serve. Start legally, wait for contact, then move.',
  },

  adaptations: {
    motto:
      'Learn the basic system first. Adjust it once the team understands why it works.',
    why:
      'Young players need consistency while they are learning. The system should be rigid enough that players can learn their responsibilities, but flexible enough to change once the team understands the reasons behind those responsibilities.',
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
    coachingApproach:
      'Adaptations should solve a real problem rather than change the system just because another formation looks better. First identify what is going wrong, understand why it is happening, make one adjustment, and then see whether the adjustment actually solves the problem.',
    substitutionExamples: [
      'A middle who struggles in back-row passing can be replaced by a defensive specialist when she rotates to the back row, then return when she rotates back to the front row.',
      'A strong front-row attacker can be paired with a stronger passer if the team needs more stability in the back row.',
      'A strong server can be paired with a weaker server so the team can make better use of serving strengths without changing the basic system.',
      'A player who is currently stronger in the back row can be used as a defensive specialist while other players develop their passing.',
    ],
    playerNote:
      'Players do not need to know why a coach makes a substitution or pairing decision. They only need to know their current position, their job, and where they go next.',
  },
};