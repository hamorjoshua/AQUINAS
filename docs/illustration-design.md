# Replacing every code-drawn picture with illustration

The goal: a reader never sees a shape drawn by code. Every figure, object, ornament, line and diagram is made from illustrated pieces. Code still places, moves, lights, tints and hides those pieces, because the reader has to be able to change them.

The first 24 pieces are done and live in `art/`. This brief covers the other 53.

## What stays as code

- **Words.** Labels, results and numbers stay live text, for screen readers, search and small screens.
- **Controls.** Buttons, sliders and the menu icons.
- **Position and state.** Where a piece sits, how far it turns, whether it is lit.
- **Fallbacks.** Today's drawings stay in the source. They show only when an image fails to load or forced colours are on.

## Rules for the art

The style is set by the angels in `public/choirs.avif`, the bell in `public/campana.avif` and the existing pieces.

- Fine engraved hatching on pure black (`#000000`) to every edge. The app uses screen blending, so black disappears.
- Cream and bronze only. Bright gold light belongs to God alone.
- No lettering, numerals, arrows, scenery, ground or cast shadow unless the table asks for it.
- One subject, centred, with a clear margin of 8% on every side.
- A square PNG master of at least 1024 px in `art/`.

Prompt frame:

> Fine engraving in the manner of a nineteenth-century book plate. [Subject], centred, whole subject visible, generous margin. Cream and bronze line on a pure black #000000 background. No scenery, ground, shadow, lettering or border.

**Never give the answer away.** Most scenes ask the reader to try something before they explain it. Where two things are compared, they must match in style, size and finish. The two jellyfish are the clearest case: neither may look more real than the other.

**Never picture a divine person.** No face, figure, hand, dove or lamb for Father, Son or Spirit. God is shown only by `sun`. Where three persons are named, use the same plain piece three times.

## How lines and diagrams become illustration

A line has to bend, stretch and change colour, so it can't be one fixed picture. Build it from small pieces instead.

- **Lines** are a row of one small piece, repeated along the path and turned to follow it. Compute the positions from the same path the code draws now.
- **Colour** comes from the state, not the art. Make these small pieces in neutral white on black and use each as an SVG luminance mask over a flat colour. One master then serves teal, lilac, blue and coral.
- **Straight edges**, such as a side of the triangle, are one strip stretched between two computed points.

| Name | Subject | Replaces |
| --- | --- | --- |
| `cord` | One short link of twisted silk cord, seamless end to end | Lilac origin lines, `origin()` |
| `spark` | A small point of light with a soft halo | Blue likeness and knowledge paths, `pulse()` |
| `ember` | A short stroke of glowing iron, seamless end to end | Coral causal lines, `causal()` |
| `barb` | A plain arrowhead pointing right | Every arrowhead |
| `thread` | A fine engraved line, seamless end to end | Thin guides, axes, stems, dashed outlines |
| `star` | A four-pointed star | `star()` |
| `bead` | A small round bead | Dots, seats, waypoints |
| `medallion` | A round metal disc with a plain rim, empty centre | Plain circles that hold a word or a figure |

## Exact figures

In these scenes a misplaced mark makes the claim false. The pieces are illustrated, but code computes every position. Check each one against the numbers.

| Scene | Made from | Must stay true |
| --- | --- | --- |
| Universal, both views; Image; the lesson triangles | `chalk`, a strip of chalk line, and `wedge`, a flat hatched quarter disc clipped to each angle | The angles add up to 180° at every slider position |
| Three in one | `ring`, an engraved band of even tone all the way round | Light and dark come only from the two turning patterns. The band must be so even that it cannot be seen to turn |
| Insight | `coin`, one plain coin, tinted two ways | Every coin is identical, and the folded rows fill a square |
| Soul, first view | `wire`, a fine smooth strip | Both shapes are regular, and at a thousand sides they look the same |
| Necessity | `lamp-lit` and `lamp-out`, the same oil lamp | Each lamp is lit exactly when its bar is present now |

If the engraved `ring` weakens the effect, keep the plain light. The scene depends on it.

## Pieces to make, by study

Names in the last column are the functions to change.

**Foundations** (`src/studies/experiments.js`)

| Name | Subject | Where |
| --- | --- | --- |
| `jelly-first`, `jelly-second` | Two jellyfish of different species, equal in size, finish and strangeness | Being, `jelly()` |
| `knife` | A kitchen knife | Good, `glyphs` |
| `lute` | A lute, no player | Good, `glyphs` (replaces the notes on a stave) |
| `screen-wall` | A low curved garden wall seen from above | Sees |
| `complexion` | A smiling face in a round frame | Healthy, `cheek()` |
| `grandparent`, `parent`, `child` | Three figures in plain robes, clearly of three ages | Cause, `series()` (the same `person` is used three times today) |
| `poplar` | A tall narrow tree with its trunk base at the bottom edge | Degrees, `degrees()`, at three scales |
| `flame` | A single fire | Degrees, `degrees()` |
| `arrow` | One archer's arrow pointing right | Direction, `aim()` |

Warm stones reuse `stone` with a coral tint. The shadow in Sees becomes a soft dark gradient cut from `sky`.

**The Trinity** (`paradox.js`, `word.js`, `systems.js`)

| Name | Subject | Where |
| --- | --- | --- |
| `beam` | A plain balance beam, level, no pans | Together, `between` |
| `fulcrum` | A small wedge-shaped stand | Together, `between` |
| `inner-word` | A small clear lens, holding nothing | The Word and Love, `meaning` |

Four relations and Three persons use `medallion` three times, joined by `cord`. The last step of The Word and Love keeps two identical symbols and no `knower`.

**Heaven** (`src/studies/heaven.js`)

| Name | Subject | Where |
| --- | --- | --- |
| `mirror` | A round polished mirror in a thin frame, nothing reflected | The two minds in Vision |
| `wall` | A short stretch of stone wall seen face-on | Movement, the barrier |
| `candle-1` to `candle-5` | One candle burning down in five equal steps, same base point | Time, first strip |
| `wheel` | A wheel with 24 fine spokes and an empty hub | Eternity; `sun` sits at the hub |

**Four Causes** (`structure.js`, `systems.js`)

| Name | Subject | Where |
| --- | --- | --- |
| `purpose` | A village gathered at a church door | The bell, Purpose |
| `maker` | A founder in an apron holding tongs | The bell, Maker |
| `pattern` | A drawing of a bell on parchment | The bell, Form |
| `ingot` | One bronze ingot | The bell, Matter |
| `profile` | A thin wire bent to the outline of the bell in `campana` | Form and No maker, `bellProfile` |

Purpose, maker, form and matter are still switches. The illustration goes behind each label.

**The Atlas** (`src/figures.js`, `src/studies/plates.js`, `src/diagram.js`)

| Name | Subject | Where |
| --- | --- | --- |
| `coast` | A wide coast with a walled city, a peak, an abbey and an isle, evenly spaced from left to right | Plate IV, `landscape()` |
| `heart` | A plain engraved heart | Plates III, VII and XI |
| `gate` | An arched doorway with one door standing open | Plate VII, the Fathers |
| `refining` | Gold melting in a small crucible | Plate VII, Purgatory |
| `sphere` | One thin ring of an armillary sphere, face-on | Plate VIII, five scales |
| `planet` | A small plain globe | Plate VIII |
| `earth` | A larger globe showing land and sea | Plate VIII, with `poplar` at its centre |
| `narcissus` | A figure bent over a still pool, face hidden | Plate X, Pride |
| `voice`, `hearing` | A mouth in profile; an ear | Plate XI, Senses |

`coast` is the exception to the square rule: make a 2048 × 1024 master. The four places must line up with `sites` in `src/figures.js`, so move those coordinates to fit the finished picture. In the chart of heaven, `sun` replaces the drawn centre and `sphere` replaces the three bands.

## Building it

- Add each piece to `src/studies/art.js` and draw it with `cutout()`, with today's drawing as the fallback. A piece can be added alone, so nothing has to wait for the full set.
- Add one helper for lines, for example `strand(name, d, colour)`, and change `origin()`, `pulse()`, `causal()` and `star()` in `src/studies/drawing.js` to use it. That converts most diagrams at once.
- `scripts/encode-art.mjs` exports every piece at 512 px. Export the small pieces in the lines table at 128 px.
- Keep the total number of placed images in one scene under about 150. Use fewer, longer links rather than more.
- Animate only transforms and opacity. With reduced motion, show the end state.

**Size.** Pictures total 2.70 MB today against a tested limit of 3.0 MB. Existing pieces average 25 KB, so this set should add about 1 MB. Raise the limit in `tests/art.test.js` to 4.0 MB with the first phase.

**Tests that must change.** `tests/art.test.js` says several scenes contain no `<image>`. Replace that with the two rules above: scenes that stand for God use no piece but `sun` and the plain shared pieces, and no scene names a missing file. Keep the test that every scene still draws with an empty manifest, and every test of angles, rows, lamps, limits and balance.

## Order of work

| Phase | Work | Done when |
| --- | --- | --- |
| 1 | The eight line pieces and the helper | Every line, star and dot in the app is illustrated, and labels still read first |
| 2 | Foundations and The Trinity | Each comparison is still a fair one |
| 3 | Heaven and Four Causes | The sliders and switches work as before |
| 4 | The Atlas and the chart of heaven | Each site in Plate IV still answers to a click |
| 5 | The exact figures | Each passes its row in the table above |

Look at every changed scene at 390 px and 1280 px wide before finishing a phase. If the picture is read before the label, dim the picture. Check hands, ears, tools and strings at full size, since generated images often get them wrong.
