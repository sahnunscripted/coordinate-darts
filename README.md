# Math Pinata

Math Pinata is a small React arcade for the coordinate plane — two games and a
practice set. The first thing you see is the **Choose a Game** page with a
thumbnail card for each:

- **Coordinate Darts** — balloons appear on exact grid intersections (e.g.
  `(3, 2)` — never in the middle of a square); type the balloon's coordinates
  into the two entry boxes and throw a dart to pop it for **10 points**. The
  boxes are deliberately not labelled x/y — reading the ordered pair in the
  right order is part of the challenge. The dart glides in slow motion for
  about 1.6 seconds before landing; a hit pops the balloon with a synthesized
  "pop" sound and a **HIT!** announcement, while a miss is a whiff with its
  own sound and a **Miss** message.
- **Transformation Wizard** — scalene triangles on a coordinate plane. A solid
  source triangle `ABC` sits in one quadrant and a dashed target outline sits
  in another. Pick the transformation type (Reflection, Translation, Rotation
  or Dilation), then the exact details (e.g. *Reflect across the Y-axis*,
  *Rotate 90° counterclockwise*, *Dilate by a factor of 2*). Both right and
  the triangle animates onto the dashed outline for **10 points**. Both
  selections made but the combination wrong and the transformation plays out
  in slow motion, lands where the chosen transformation actually goes, and
  prompts you to try again.
- **30m Transformations Practice Set** — a 30-minute worksheet: explain
  translation in your own words, then plot an isosceles right triangle in
  quadrant 1 and write/plot its reflection across the Y axis. Answers save on
  the device.

Progress, preferences and practice answers are saved on the device with
`localStorage`. All pages share the same look, and the two games synthesize
their sound effects.

Built with React (hooks only, plain JSX — no TypeScript), React Router and
Vite. No UI framework or external assets; icons, graphics and sounds are all
generated in the app.

## Run it

```bash
npm install
npm run dev      # start Vite dev server, open the printed URL
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## Navigating

The app opens on the **Choose a Game** dashboard at `/`. Routing uses React
Router with browser paths, so browser Back/Forward and direct links work:

| Route | Page |
| --- | --- |
| `/` | Choose a Game dashboard (`GameSelectionDashboard`) |
| `/games/coordinate-darts` | Coordinate Darts |
| `/games/coordinate-darts/about` | Coordinate Darts About tab (when `SHOW_ABOUT` is true) |
| `/games/transformation-wizard` | Transformation Wizard |
| `/games/transformations-practice` | 30m Transformations Practice Set |
| `/about` | About Math Pinata (hidden until `SHOW_ABOUT_PAGE = true`) |
| any other path | Not found page |

Every route shares the app-wide header; its Math Pinata brand links back to
the dashboard. The **Games** nav tab is hidden until `SHOW_GAMES_TAB = true`,
and **About** appears only when `SHOW_ABOUT_PAGE = true`.
Game routes render through a shared `GameLayout` (logo, title, subtitle,
controls slot and optional game-specific tabs). Games with extra tabs declare
them in `src/games/gameRegistry.jsx` using game-prefixed ids such as
`coordinate-darts-play` and `coordinate-darts-about`, so game tabs are always
clearly scoped to their game. Adding a game means adding one registry entry
and (optionally) its custom thumbnail; the dashboard card, route and game
header are generated from that entry.

`src/app/router.jsx` holds the complete app route tree — layout, dashboard,
generated game routes, About and the 404 — via `createBrowserRouter`. Since
this uses real browser paths, a production static host needs an SPA fallback
that serves `index.html` for unknown paths.

## Coordinate Darts — how to play

1. Each balloon is anchored at a grid intersection, e.g. `(3, 2)`.
2. Type the coordinates into the two boxes (first box, then second box) and
   press **Throw** (or Enter). On phones and tablets an on-screen keypad
   appears below the boxes with large digit keys and a prominent **−** key
   that toggles the negative sign; use **First** / **Second** to switch boxes
   and **⌫** to delete.
   - The dart flies in slow motion for about 1.6 seconds before it lands; the
     result is not revealed until then.
   - **Pop:** +10 points, streak +1, "HIT!" and a pop sound.
   - **Whiff:** streak resets to 0, "Miss" and a whiff sound; the balloon stays put.
3. After a pop, the next balloon appears at a different intersection.

### Grid modes

| Mode | Axis range | Notes |
| --- | --- | --- |
| **Big squares** (default) | −5 to 5 | Large cells, e.g. `(3, 2)` is easy to find |
| **Little squares** | −10 to 10 | Half-size cells, full −10…10 plane |

The board is labelled like a textbook coordinate plane: the tick numbers run
right along the axes through the origin, with `x` at the right end of the
x-axis and `y` at the top of the y-axis. Switch modes at any time from the
header toggle. In Little squares mode, odd tick labels are hidden so the 21
along-axis labels never crowd or overlap near the origin.

## Transformation Wizard — how to play

Each puzzle shows a solid, scalene source triangle `ABC` and a dashed target
triangle `A′B′C′` on a −7…7 coordinate plane. The board is labelled like a
textbook plane: the numbers run right along the axes through the origin, with
`x` at the right end of the x-axis and `y` at the top of the y-axis. Every
transformation is centred on the origin `(0, 0)`.

1. **Step 1 — Transformation type.** Pick *Reflection*, *Translation*,
   *Rotation* or *Dilation*. A wrong type says "Not quite — try again" and
   resets the streak. A right type locks in and unlocks the details card.
2. **Step 2 — Transformation details.** Pick the exact transformation for the
   chosen type:
   - Reflection: across the X-axis or Y-axis
   - Rotation: 90° counterclockwise, 180°, or 270° counterclockwise
   - Dilation: factor 2 or factor 3
   - Translation: a direction such as "5 right and 4 up"
3. **Both right:** the source triangle animates onto the dashed outline
   (reflections collapse across their mirror axis, rotations sweep an arc,
   dilations grow from the origin, translations slide). The outline turns
   green, confetti pops, and you earn **10 points** (+1 solved, +1 streak).
   A new puzzle appears automatically.
4. **Wrong combination (both selections made):** the chosen transformation
   plays out in slow motion — 2.6 seconds — and the triangle lands where that
   transformation actually goes, marked red, not on the dashed outline. The
   message says it doesn't fit, the miss counter increments and the streak
   resets. The same puzzle stays on screen and you try again.

Notes:

- Puzzle triangles are always scalene (three different side lengths), so only
  one transformation in a puzzle's option list can map the source onto the
  target.
- Reflections, rotations and translations always move the triangle to a
  different quadrant. Dilations scale from the origin, so the image stays in
  the same quadrant, expanded outward. Dilation puzzles use small scalene
  triangles near the origin (coordinates 0–2) so both the 2× and 3× images
  fit the ±7 board; a vertex may sit on an axis or at the origin.
- Images and every wrong option stay within ±6 on the ±7 board, so the wrong
  landing is always visible and never clipped by the edge.
- The generator never repeats the same transformation type twice in a row.
- **New game** zeroes score, solved, misses and streak while keeping the best
  score and sound preference.

## 30m Transformations Practice Set

A single-page worksheet with three questions:

1. **Explain translation** — "Write down how you would explain what a
   Translation is to your Grandmother." Free-text answer, saved on the device
   as you type.
2. **Translation vs. transformation** — "What's the relationship between a
   translation and a transformation?" Free-text answer, saved on the device as
   you type.
3. **Reflect an isosceles right triangle** — "Draw an isosceles right triangle
   in quadrant 1 (+x, +y), write down the coordinates for A, B and C. Then,
   reflect the triangle across the Y axis and draw A′B′C′ and also write down
   the coordinates for A′, B′ and C′."

The page provides a −7…7 coordinate plane and twelve labelled coordinate
boxes (A, B, C, A′, B′ and C′, each with x and y). Typed points are plotted
live — a triangle appears once all three of its vertices are valid integers on
the board, and single points show as soon as they are entered. **Check my
work** verifies:

- all six points have whole-number coordinates between −7 and 7;
- A, B and C are three different points in quadrant 1 (`x > 0`, `y > 0`);
- ABC is an isosceles right triangle (two equal sides and a 90° angle);
- A′B′C′ matches the Y-axis reflection point-for-point: `(x, y)` becomes
  `(−x, y)`.

Feedback explains the first rule that isn't met yet; a correct check turns
the reflected outline solid green. Editing any coordinate clears the old
feedback. All answers persist in `localStorage` under `practice-set:answers`.

## Sound

Sound effects are synthesized with the Web Audio API (`src/lib/sound.js`): a
short noise crack + descending thump for a pop, and a falling band-passed
whoosh for a whiff. Both games use the same effects: a correct answer plays
the pop when the triangle lands, a wrong type or wrong landing plays the
whiff. A speaker button in each header mutes/unmutes; the choice is persisted
per game. Audio is created only from click handlers, so no autoplay warnings.

## Local storage

Coordinate Darts keys are prefixed with `coordinate-darts:`;
Transformation Wizard keys use `transformation-wizard:`.

| Key | Stores |
| --- | --- |
| `coordinate-darts:mode` | `"big"` or `"little"` |
| `coordinate-darts:muted` | darts sound toggle |
| `coordinate-darts:score`, `hits`, `misses`, `streak` | darts current game (survives reloads) |
| `coordinate-darts:high-score` | darts best score ever |
| `transformation-wizard:muted` | transformation sound toggle |
| `transformation-wizard:score`, `solved`, `misses`, `streak` | transformation current game |
| `transformation-wizard:high-score` | transformation best score ever |
| `practice-set:answers` | practice set explanation and coordinate answers |

Darts **New game** zeroes the current score, hits, misses and streak while
keeping the best score, mode and sound preference. Transformation Wizard's
**New game** does the same for its own counters.

### Accessibility

- **Keyboard:** every control is a native button, input, form or link; focus
  rings are always visible and a skip link jumps straight to the main content.
  Focus returns to the first coordinate box when a dart lands (or the next
  balloon appears), and validation errors move focus to the field that needs
  fixing.
- **Screen readers:** the feedback box is a `role="status"` live region that
  announces the flight, hit/miss result and every new balloon. Because the
  balloon's on-screen coordinates are part of the challenge, the current
  position is provided only as visually hidden text inside that live region.
  The two entry boxes keep accessible names (`First coordinate`,
  `Second coordinate`) without adding visible x/y labels.
- **Errors:** messages use `role="alert"`, and the inputs are linked to them
  with `aria-describedby` / `aria-invalid`.
- **Contrast and zoom:** text meets 4.5:1, interactive borders and grid lines
  meet 3:1, and the layout reflows at 320 CSS px and with enlarged text
  spacing. Decorative SVGs and icons are `aria-hidden`.
- **Motion:** `prefers-reduced-motion: reduce` skips the dart flight, the
  transformation animation (results jump straight to the landing) and CSS
  animations while keeping the same feedback and results.
- **Transformation Wizard:** type and detail choices are native buttons with
  `aria-pressed`; the feedback box is a live region; the plane's accessible
  name lists both triangles' vertex coordinates and quadrants, and new puzzles
  are announced in a visually hidden live region. Visual state (correct,
  wrong, selected) is paired with text in the feedback box, never colour
  alone.
- **Practice set:** every coordinate box has an accessible name (`A
  x-coordinate`, `A′ y-coordinate`, …); the check feedback is a live region;
  the plane's accessible name lists the points currently plotted; editing a
  coordinate clears stale feedback.
- **Mobile keypad:** on narrow or touch devices the native keyboard is
  suppressed (`inputMode="none"`) and the on-screen keypad is shown instead.
  Its keys are real buttons with accessible names; the minus key toggles the
  sign of the active box and the First/Second selector keeps focus in the
  chosen box.

## About pages and tutoring

Both About surfaces are **hidden for now**:

- The app-wide **About Math Pinata** page (`/about`) and its **About** nav link
  are hidden until `SHOW_ABOUT_PAGE = true` in `src/lib/constants.js`; while
  hidden the `/about` route is not registered.
- The Coordinate Darts game-specific **About Coordinate Darts** tab
  (`/games/coordinate-darts/about`, route id `coordinate-darts-about`) is
  hidden until `SHOW_ABOUT = true`; while hidden the game-specific tab bar is
  not rendered and its route is not registered.

Both About surfaces explain the app or game goal and note that the developer
is a private Geometry tutor available for hire. They use the shared
`TutoringSessionRequest` component, which includes a prominent **"Request a
free 30-minute intro & diagnostic session"** button that opens a pre-filled
email to the tutor, plus the email address as a plain `mailto:` link.

The contact address and session request email content are defined once at the
top of `src/components/TutoringSessionRequest.jsx` (`TUTOR_EMAIL`,
`TUTOR_SESSION_REQUEST_SUBJECT`, `TUTOR_SESSION_REQUEST_BODY`); change them
there to use a different address or request template.

## License

Math Pinata is free and open source software, licensed under the
**Apache License, Version 2.0**. The full, canonical license text is in
[`LICENSE`](LICENSE), and `package.json` declares `"license": "Apache-2.0"`.
Source files carry SPDX identifiers.

You are free to use, copy, modify, merge, publish, distribute, sublicense and
sell copies of the app and its games and derivative works, including for
commercial use, provided you keep the license notices, state significant
changes, and comply with the patent and trademark terms of the license. The
software is provided "as is", without warranty of any kind. See `LICENSE` for
the exact terms.

## Project structure

```
src/
  main.jsx                    React entry (StrictMode)
  App.jsx                     React Router provider
  styles.css                  Theme, responsive layout, SVG + keyframe animations
  app/
    AppLayout.jsx             Shared shell: header, primary nav, skip link, outlet
    AppNavigation.jsx         Optional app-wide navigation (Games / About when enabled)
    GameLayout.jsx            Shared game header, controls slot and game tabs
    GameHeaderControls.jsx    Portals game controls into the shared game header
    routePaths.js             Route ids and URL builders
    router.jsx                Complete route tree: dashboard, games, About, 404
  games/
    gameRegistry.jsx          Game metadata, components, thumbnails and tabs
  pages/
    GameSelectionDashboard.jsx  "Choose a Game" dashboard with thumbnail cards
    AboutPage.jsx             App-wide About Math Pinata page
    NotFoundPage.jsx          404 page for unknown routes
  components/
    GameThumbnail.jsx         Dispatches game artwork from registry or fallback
    GameThumbnails.jsx        Static SVG thumbnails + generic fallback artwork
    CoordinateDarts.jsx       Coordinate Darts content: state, timers, handlers
    TransformationWizard.jsx  Transformation Wizard content: puzzle state, scoring
    TransformPlane.jsx        SVG plane with source triangle, dashed target and moving triangle
    TransformationsPracticeSet.jsx  Practice worksheet: explanation, coordinate inputs, check
    PracticePlane.jsx         Practice-set plane with live ABC/A′B′C′ plotting
    PlaneBackdrop.jsx         Shared grid, axes, along-axis ticks and x/y labels
    PlottedTriangle.jsx       Shared plotted polygon with vertex dots and labels
    AboutPanel.jsx            Coordinate Darts game-specific About tab (hidden)
    TutoringSessionRequest.jsx     Tutoring offer card + session request mailto UI
    CoordinatePlane.jsx       SVG plane: grid, X/Y axes, tick labels, pieces
    CoordinateEntry.jsx       Unlabelled coordinate boxes + Throw button (form)
    CoordinateKeypad.jsx      Touch keypad with digits, prominent minus and backspace
    Balloon.jsx               Balloon sized in grid units, centered on its intersection
    Dart.jsx                  Dart that glides in over 1.6s; tip lands on the typed point
    PopSvgAnimation.jsx       Short-lived ring, flash and confetti after a pop
    FeedbackBox.jsx           Announcer: "HIT!", "Miss", or the coordinate-entry prompt
    Scoreboard.jsx            Score, best, accuracy, streak, hits/solved, misses, New game
    ModeToggler.jsx           Big squares / Little squares segmented control
    SoundToggler.jsx          Mute/unmute button
    BrandHeading.jsx          Coordinate Darts logo (balloon on a grid)
    MathPinataLogo.jsx        Math Pinata app logo (striped piñata star)
  hooks/
    useLocalStorage.js        useState mirrored to localStorage (fails safe)
    useMediaQuery.js          Subscribes to CSS media queries for JS behavior
  lib/
    constants.js              Grid modes, colors, points, storage keys, About flags
    geometry.js               Plot geometry, pixel ↔ plane conversion, hit radius
    game.js                   Balloon spawning, hit test, coordinate formatting
    transformations.js        Transformation definitions, puzzle generator, animation paths
    sound.js                  Web Audio pop and whiff effects
```

### Shared plane pieces

- `PlaneBackdrop.jsx` draws the surface, grid, axes, arrows, origin dot and
  textbook-style along-axis labels for every plane (Darts, Wizard and
  Practice). It labels every grid line up to ±7; on the ±10 Darts board it
  labels every even grid line so the 21 along-axis labels never crowd.
- `PlottedTriangle.jsx` draws a labelled polygon with vertex dots; it is
  shared by the Wizard animation and the practice plane.

### How hit detection, entry and positioning work

- The plane is an `800 × 800` SVG viewBox with a square plot (`672 × 672`) and
  margins for tick labels and axis arrows.
- `toPlanePixel(x, y, range)` maps a grid intersection to SVG pixels. The
  Balloon is drawn centered on that pixel point (with its knot and string
  hanging from it), so the balloon's origin is the intersection itself.
- The two entry boxes submit `(x, y)` in reading order; the plane itself is not
  clickable. `isHit` counts the typed point as a hit when it is within `0.56`
  coordinate units of the balloon's origin (`hitRadiusFor` in
  `src/lib/geometry.js`).
- On submit, the dart starts 360 SVG units back along its 38° flight axis and
  glides to the typed point for about 1.6 seconds (`--dart-flight-duration`).
  Hit/miss, score, pop burst, sound and the announcer update only when the
  flight timer ends. With `prefers-reduced-motion: reduce`, the flight is
  skipped.
- Balloon positions are random integer intersections within the active range
  and never repeat the previous position or color.

### How Transformation Wizard works

- `src/lib/transformations.js` generates each puzzle on a −7…7 board: it
  picks a type, an exact detail, a quadrant and a random scalene triangle,
  then computes the target by applying that transformation to the triangle's
  vertices. Reflection and rotation sources sit within 1–5 units,
  translations within 1–3 units (moving 4 or 5 units in each direction), and
  dilations use a pool of 40 scalene triangles with vertices in 0–2 so both
  the 2× and 3× images stay within ±6. Translation distractors are picked
  after the source exists so every wrong landing is in bounds too.
- Because a scalene triangle has no rotational, reflection or scaling
  symmetry, exactly one option in a puzzle can map the source onto the target.
- `interpolatePoint(detail, point, t)` drives the animation: reflection
  collapses the triangle onto its mirror axis, rotation sweeps an arc around
  the origin, dilation scales from the origin, and translation slides
  linearly. The correct animation runs for 1.3 s; a wrong combination runs
  for 2.6 s (slow motion) and stops at the wrong landing.
- `TransformPlane.jsx` draws the −7…7 grid, axes and ticks in an 800 × 800
  viewBox (same geometry helpers as Coordinate Darts). Tick numbers sit along
  the axes through the origin like a textbook coordinate plane, with `x` at
  the right end of the x-axis and `y` at the top of the y-axis. It also draws
  the solid source triangle, the dashed target outline, the moving triangle
  and an emerald pop burst when the transformation completes. Both triangles
  carry prime/unprimed vertex labels.
- `TransformationWizard.jsx` runs the two-step selection flow as a small state
  machine: `choose-type` → `choose-details` → `animating` → `solved` (new
  puzzle after 2.2 s) or `wrong` (same puzzle reset after 2.4 s). A wrong
  type is rejected immediately; wrong details play out before the retry
  prompt. Scoring, streak, best score, solved/misses and sound mute are saved
  under `transformation-wizard:` keys. With reduced motion the animation
  duration is 0, so the result resolves immediately.
