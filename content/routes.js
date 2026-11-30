/*
 * ROUTE LIBRARY
 * -------------
 * A route is one player's movement, written so a young player can follow it.
 * Rotations point at routes by `id` (rotation.players[id].routeIds).
 *
 * Fields:
 *   id        unique, lowercase-with-dashes
 *   title     "Setter Route — Back Left to Setting Position"
 *   position  'setter' | 'middle' | 'outside'
 *   row       'front' | 'back' | null
 *   start, waitFor, move, watch, finish, why   plain-language text
 *   path      court locations for the diagram: [start, ...waypoints, finish]
 *             (see rotation-template.js for how to write locations)
 *   coachNotes, commonMistakes   Coach Mode only
 *   status    'confirmed' once the coach has checked it; 'example' if it is
 *             still the sample from the original brief
 */

export const routes = [
  {
    id: 'setter-back-left-to-setting',
    title: 'Setter Route — Back Left to Setting Position',
    position: 'setter',
    row: 'back',
    status: 'example',
    start: 'Left Back',
    waitFor: 'Server contact',
    move: 'Move quickly toward the setting area.',
    watch: 'Watch the passer and the ball.',
    finish: 'Get balanced under the second ball between Zones 2 and 3.',
    why: 'Arriving early gives the setter time to stop, get balanced, and make a controlled set.',
    // Drawn as a straight line from Zone 5 to the setting spot until waypoints are supplied.
    path: [{ zone: 5 }, { x: 6, y: 0.9, label: 'Setting spot' }],
    coachNotes: null,
    commonMistakes: [],
  },
];
