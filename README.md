# 4–2 Volleyball System

A static coaching website for a youth 4–2 volleyball system. It teaches players where they start, when they move, where they go, what they watch, what they say, and why, and it helps coaches teach the system, diagnose problems and pick drills.

- No backend, database, login or build step.
- Plain HTML, CSS and JavaScript modules.
- Runs on GitHub Pages as-is.

---

## Quick start

You need a tiny local web server, because browsers don't load JavaScript modules from `file://`.

```bash
cd vb42
python3 -m http.server 8000
# open http://localhost:8000
```

Any static server works (`npx serve`, the VS Code Live Server extension, and so on).

## Deploy to GitHub Pages

1. Create a new repository on GitHub and upload everything in this folder, with `index.html` at the top level.
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.
4. After a minute the site is live at `https://<your-user>.github.io/<repo-name>/`.

The `.nojekyll` file tells GitHub Pages to serve the files exactly as they are. Every link uses `#page-name` addresses, so the site works from any sub-folder without extra configuration.

---

## Updating the volleyball content

**All volleyball content lives in the `content/` folder.** You never need to touch the page code to change the system.

| File | What's in it |
| --- | --- |
| `content/system.js` | The big ideas: positions and pairs, "I got hands", the reset routine, the serve-receive diamond, the middle-of-court philosophy, adaptations |
| `content/rotations.js` | Rotations 1–6 and the three core patterns. **This is where most of the system still needs to be entered.** |
| `content/rotation-template.js` | Every field a rotation can have, with explanations. Read this, then fill in `rotations.js`. |
| `content/routes.js` | The route library (START / WAIT FOR / MOVE / WATCH / FINISH / WHY) |
| `content/situations.js` | Short serve, net balls, tips, overpass, "Setter out!", and the rest |
| `content/play.js` | Offense (setter spot, attack options and stages) and team-wide defense |
| `content/drills.js` | The drill library |
| `content/coaching.js` | Coaching cycle, categories, Problem Finder entries, position coaching, pairing ideas |

### How missing content shows up

Anything left as `null` (or an empty list) appears on the site as a placeholder:

- **Player mode** shows a friendly "Coming soon".
- **Coach mode** (toggle in the top bar) shows **"Needs content"** with the exact file and field to fill in, for example `rotations.js → rotation 3 → players['setter-back'].legalNote`.
- **Coaching → Content status** lists every empty field for each rotation, with a progress bar.

The site never invents volleyball rules to fill a gap.

### Entering a rotation

Open `content/rotations.js` and add only the fields you're ready to publish:

```js
defineRotation({
  number: 1,
  pattern: 'A',
  identification: { setterZone: 2, explanation: '...' },
  players: {
    'setter-back': {
      start: 5,                                   // Zone 5
      relationships: { behind: 'Front-row Outside', leftOf: 'Middle Back' },
      legalNote: 'The setter starts in Zone 5 in this rotation. She needs to be ...',
      playerSays: { start: 'Start in Zone 5.', whenServeHit: 'Go to the setting spot.' },
      routeIds: ['setter-back-left-to-setting'],
    },
  },
  serveReceive: {
    passers: ['outside-front', 'middle-front', 'middle-back', 'outside-back'],
    diamond: { middle: 'middle-front', left: 'outside-front', right: 'outside-back' },
    positions: { 'middle-back': { x: 4.5, y: 7.4 } },
  },
  release: { moves: { 'setter-back': { to: { x: 6, y: 0.9 } } } },
})
```

The six player IDs are always:
`setter-front`, `middle-front`, `outside-front`, `setter-back`, `middle-back`, `outside-back`.

**Court locations** can be a zone number (`5`), `{ zone: 5 }`, or exact meters `{ x, y }`:
- `x` is meters from the **left** sideline (0–9), looking at the net from our side.
- `y` is meters back from the **net** (0–9). The attack line is `y: 3`.
- The setting spot (between Zones 2 and 3, just off the net) is about `{ x: 6, y: 0.9 }`.

As soon as `start` locations exist, the rotation's court diagram appears. Adding `serveReceive.positions`, `release.moves`, `attack.positions`, `coverage.positions` or `defense.positions` adds a step to the animated diagram (Play / Pause / Step / Reset).

### Adding a drill, route or situation

Copy an existing entry in the matching file, change the `id` and the text, and save. It appears automatically on its page, in search, and (for drills) in the Problem Finder through the `categories` and `links` fields.

### Things the brief left open (shown as placeholders)

- Which rotation number goes with which setter zone, and which rotations share each of the three patterns
- Which setter makes the "I got hands" call (`system.js → handsCaller`)
- Every rotation's starting relationships, serve-receive diamond, routes, transitions, attack options, coverage, defense and quick-situation answers
- Who reacts in each situation, and the specifics for short serves and overpasses
- When to introduce the back-right/opposite and Pipe attacks
- Drill progressions and common mistakes; position "what to look for" notes
- The base defensive formation

The one route in the library ("Setter Route — Back Left to Setting Position") is the example from the original brief. It is marked as an example in Coach mode until it's confirmed.

---

## How the code is organized

```
index.html              App shell: header, mobile tab bar, menu, search dialog, icon sprite
assets/css/styles.css   All styles (light + dark, responsive, reduced motion)
assets/js/app.js        Hash router, Player/Coach mode, menu, search dialog
assets/js/court.js      SVG court diagram engine (markers, arrows, areas, phases, controls, text alternative)
assets/js/ui.js         Escaping, placeholders, table of contents, storage helpers
assets/js/search.js     Client-side search index
assets/js/pages/*.js    One module per section; each returns { title, html, mount() }
content/*.js            All volleyball content (see above)
```

**Adding a page:** create `assets/js/pages/my-page.js` exporting a function that returns `{ title, html, mount(root) }`, then add a line to `ROUTES` in `app.js` and a link in `index.html`.

**Diagrams:** `courtDiagram(element, { title, caption, phases: [...] })`. Each phase lists `players` (with `id`, `pos`, `row`, `at`), optional `arrows` (`move`, `pass`, `set`, `attack`, `cover`, `serve`) and `areas` (`middle`, `deep`, `side`, `tip`, `target`). Movement arrows and "started here" outlines are drawn automatically between phases.

### Visual language

| Thing | How it's drawn |
| --- | --- |
| Setter | Violet **circle**, letter S |
| Middle | Green **square**, letter M |
| Outside | Blue **hexagon**, letter O |
| Front row / back row | Solid fill / white fill with colored ring |
| Where she started | Dashed outline |
| Movement | Dark dashed arrow |
| Pass / Set / Attack | Teal / violet / red arrows |
| Middle responsibility | Hatched area with dashed outline |
| Setter target | Rings at the setting spot |

Shapes and letters carry the meaning, so nothing depends on color alone. Every diagram also has a "Read this diagram as text" panel.

### Accessibility

Semantic HTML, keyboard access throughout (markers are focusable buttons; `/` opens search), visible focus, a skip link, sufficient contrast, `prefers-reduced-motion` support, and text alternatives for every diagram.

### Fonts

Headings use Barlow Condensed and body text uses Inter, both from Google Fonts. If they can't load, the site falls back to system fonts.
