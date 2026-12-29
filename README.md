# Coordinate Darts

A small React game played on a coordinate plane. Balloons appear on exact grid
intersections (e.g. `(3, 2)` — never in the middle of a square); type the
balloon's coordinates into the two entry boxes and throw a dart to pop it for
**10 points**. The boxes are deliberately not labelled x/y — reading the
ordered pair in the right order is part of the challenge. The dart glides in
slow motion for about 1.6 seconds before landing; a hit pops the balloon for
**10 points** with a synthesized "pop" sound and a **HIT!** announcement, while
a miss is a whiff with its own sound and a **Miss** message. Progress and
preferences are saved on the device with `localStorage`.

Built with React (hooks only, plain JSX — no TypeScript) and Vite. No UI
framework or external assets; icons, graphics and sounds are all generated in
the app.

## Run it

```bash
npm install
npm run dev      # start Vite dev server, open the printed URL
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## How to play

1. Each balloon is anchored at a grid intersection, e.g. `(3, 2)`.
2. Type the coordinates into the two boxes (first box, then second box) and
   press **Throw** (or Enter).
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

Switch modes at any time from the header toggle. In Little squares mode, odd
tick labels are hidden on narrow screens so the 21 labels never overlap.

### Sound

Sound effects are synthesized with the Web Audio API (`src/lib/sound.js`): a
short noise crack + descending thump for a pop, and a falling band-passed
whoosh for a whiff. A speaker button in the header mutes/unmutes; the choice is
persisted. Audio is created only from click handlers, so no autoplay warnings.

### Local storage

All keys are prefixed with `coordinate-darts:`.

| Key | Stores |
| --- | --- |
| `mode` | `"big"` or `"little"` |
| `muted` | sound toggle |
| `score`, `hits`, `misses`, `streak` | current game (survives reloads) |
| `high-score` | best score ever |

**New game** zeroes the current score, hits, misses and streak while keeping
the best score, mode and sound preference.

### Accessibility

- **Keyboard:** every control is a native button, input or form; focus rings
  are always visible and a skip link jumps straight to the game board. Focus
  returns to the first coordinate box when a dart lands (or the next balloon
  appears), and validation errors move focus to the field that needs fixing.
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
- **Motion:** `prefers-reduced-motion: reduce` skips the dart flight and CSS
  animations while keeping the same feedback and results.

## Project structure

```
src/
  main.jsx                    React entry (StrictMode)
  App.jsx                     Game state, timers, handlers, layout
  styles.css                  Theme, responsive layout, SVG + keyframe animations
  components/
    CoordinatePlane.jsx       SVG plane: grid, X/Y axes, tick labels, pieces
    CoordinateEntry.jsx       Unlabelled coordinate boxes + Throw button (form)
    Balloon.jsx               Balloon sized in grid units, centered on its intersection
    Dart.jsx                  Dart that glides in over 1.6s; tip lands on the typed point
    PopSvgAnimation.jsx       Short-lived ring, flash and confetti after a pop
    FeedbackBox.jsx           Announcer: "HIT!", "Miss", or the coordinate-entry prompt
    Scoreboard.jsx            Score, best, accuracy, streak, hits/misses, New game
    ModeToggler.jsx           Big squares / Little squares segmented control
    SoundToggler.jsx          Mute/unmute button
    BrandHeading.jsx          Header logo
  hooks/
    useLocalStorage.js        useState mirrored to localStorage (fails safe)
  lib/
    constants.js              Grid modes, colors, points, storage keys
    geometry.js               Plot geometry, pixel ↔ plane conversion, hit radius
    game.js                   Balloon spawning, hit test, coordinate formatting
    sound.js                  Web Audio pop and whiff effects
```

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
