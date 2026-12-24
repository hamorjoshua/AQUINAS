# Design: replacing the SVG art with illustrations

Replace the code-drawn SVG that depicts things with illustrated cut-outs. Keep a thin vector layer for relations, measures and labels. State then moves, tilts, fades or swaps the cut-outs.

Nothing here is built yet. The work is incremental: wherever a cut-out does not exist, the study keeps its current SVG drawing.

## Decisions

- The art is generated, as the current plates were, then corrected by hand.
- All illustrations together stay under 3.0 MB. They are 3.9 MB today.
- No separate sample round. The current plates are the style reference.
- Whether to illustrate The Word and Love is decided after the pilot. Do not make that group before then.

## What to replace

If a misplaced pixel would make the claim false, the mark stays vector.

| Kind of mark | Examples | Decision |
| --- | --- | --- |
| Things | Figures, trees, the acorn, the staffs and hand, the archer, the sun | Illustrate |
| Ornament | Gilt rings, tick marks, star fields | One shared illustrated frame, or remove |
| Relations | Origin lines, likeness paths, causal arrows | Keep as vector |
| Measures | The triangle and its angles, dials | Keep as vector |
| Words | Labels, legends, read-outs | Keep as live text |

Of the 75 study views, 32 have no illustration. Of those, 18 gain one: twelve in Foundations, and six in the Trinity if approved. The other 14 stay vector:

- The Trinity: One essence, Four relations and Three persons
- The Mind: both triangle views, and After death
- Foundations: Necessity, Degrees, and God under Being

## Art direction

Match the angels in `public/choirs.webp` and the bell in `public/campana.webp`: fine engraved hatching, light on dark.

- **Background:** pure black (`#000000`) to every edge. The app uses screen blending, so black disappears and no transparency is needed. Navy or textured backgrounds leave a visible square.
- **Colour:** cream and bronze only. Bright gold light is reserved for God. Teal, lilac, blue and coral carry meaning in the vector layer, so they never appear in the art.
- **Content:** no lettering, numerals or arrows.
- **Composition:** one subject, centred, with a clear margin of 8% on every side. No cast shadow, ground line or scenery.
- **Master:** a square PNG of at least 1024 px.

Suggested prompt frame:

> Fine engraving in the manner of a nineteenth-century book plate. [Subject], centred, whole subject visible, generous margin. Cream and bronze line on a pure black #000000 background. No scenery, ground, shadow, lettering or border.

## Pieces to make

Twenty-four in all. The file name is also the manifest key.

**Pilot: Seed (Act & potency) and Direction (Five Ways)**

| Name | Subject |
| --- | --- |
| `acorn` | A single acorn |
| `acorn-root` | The same acorn, split, with a first root |
| `acorn-shoot` | The same acorn with root and a short shoot |
| `acorn-leaves` | A seedling with its first leaves, roots visible |
| `oak` | A young oak with a full crown |
| `archer` | An archer in profile facing right, bow drawn, no arrow; the app draws the arrow |
| `target` | A round archery target seen face-on |

The five growth stages share one scale and one base point, because the slider swaps them in place.

**Foundations**

| Name | Subject | Used in |
| --- | --- | --- |
| `person` | A standing human figure, plain robe | Being |
| `hand` | A hand gripping, reaching down from above | Motion, Cause |
| `staff` | A plain wooden staff, upright | Motion |
| `stone` | A rounded stone | Motion |
| `tool` | An engraver's hand tool, upright, no hand | Cause |
| `wax` | A disc of wax with a pressed seal, no letters | Cause |
| `friend` | Two hands clasped | Analogy: Good |
| `eye` | A human eye | Analogy: Sees |
| `body` | A healthy human figure, upright | Analogy: Healthy |
| `remedy` | A sprig of herbs beside a small jar | Analogy: Healthy |
| `soul` | A human figure facing forward, arms slightly open | Soul |
| `sun` | A radiant sun; the one piece in bright gold | Shared, stands for divine light |
| `frame` | A thin circular gilt frame, empty centre | Shared |

The angel under Being reuses a portrait from `choirs.webp`. The side of each analogy that speaks of God gets no picture.

**The Word and Love: on hold until after the pilot**

| Name | Subject |
| --- | --- |
| `knower` | A person reduced to a few engraved strokes, without face, dress or setting |
| `word-partial` | The same figure, incomplete |
| `word-whole` | The same figure, complete |
| `pine` | A pine at the same scale as `oak` |

The last step of both chapters stays free of new figures. A pictured Father, Son or Spirit would suggest bodies or three gods.

## Architecture

The SVG stays as the stage, and each cut-out enters it as an `<image>` element with `mix-blend-mode: screen`. Art and arrows then share one 600-unit coordinate system. The Atlas portraits already work this way (`portrait()` in `src/figures.js`).

Front to back, a study is made of:

1. Buttons: HTML over the art, as now
2. Relations, measures and words: vector, drawn from state, as now
3. **Things: the new cut-outs**
4. Ground: full engravings such as the village or the lesson, as now

State, routing, controls and `describe()` do not change.

**Manifest.** `src/studies/art.js` lists each piece. A piece is not in the app until it has an entry. The pivot is the point it rotates or grows from.

```js
export const art = {
  oak: { file: 'oak.avif', width: 220, height: 260, pivot: [110, 260] },
}
```

Each entry also records how the piece was made, the date and the licence.

**Helper.** A scene names a thing, a position and today's drawing as the fallback:

```js
cutout('oak', 525, 285, () => tree(525, 285))
```

The fallback is also used when an image fails to load or forced colours are on.

**Tests.** Existing tests on labels, relations and lean stay. Add two: every manifest entry has a file, and every scene renders with an empty manifest.

## Assets

- Keep masters in `art/`, not `public/`. The service worker downloads everything in the build at install and again after each release.
- A script in `scripts/` crops, resizes to 512 px and encodes to AVIF. Commit its output, so the normal build needs no image tools.
- Re-encode the eight current plates first. At AVIF quality 60 they measured 1.9 MB. Compare the hatching with the originals before accepting that quality.
- The new pieces should add 0.6 to 1.1 MB, estimated from four crops of the current art.
- Update the statement about the illustrations in the README.

## Accessibility, motion and speed

- Art stays hidden from screen readers. Reread each description in `src/studies/state.js` when its picture changes.
- Put a dark plate behind any label that overlaps art, and keep text at a 4.5:1 ratio.
- Animate only transforms and opacity. With reduced motion, show the end state at once.
- Preload and decode a study's images when it opens.
- Rebuilding six blended cut-outs held 60 frames a second in desktop Chromium. Phones have not been measured.

## Order of work

| Phase | Ships | Done when |
| --- | --- | --- |
| 1. Groundwork | Helper, manifest, encoding script, re-encoded plates | No study has changed in appearance |
| 2. Pilot | Seed and Direction: 2 views, 7 pieces | Pieces match the current plates, and it runs smoothly on a mid-range Android phone |
| 3. Foundations | The other 10 views, 13 pieces | All art is under 3.0 MB |
| 4. The Trinity | The Word and Love: 6 views, 4 pieces | Only if approved after the pilot |

In every view, the arrows and labels must read before the art does. If the art wins, dim it. Check hands, tools and bows at full size, since generated images often get them wrong.
