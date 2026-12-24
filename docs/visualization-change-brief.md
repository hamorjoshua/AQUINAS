# Change brief: how Aquinas's concepts are visualized

24 December 2026 · Proposal only. No app code changes in this PR.

## Summary

The strongest scenes in the app let the reader change one thing and see what the idea predicts: the triangle proof, silent prayer, bronze versus wax. This brief proposes bringing the rest up to that standard. The most urgent changes are to three diagrams that suggest something Aquinas denies.

The work is in six groups, in priority order:

| Group | What it does | Size |
| --- | --- | --- |
| A | Correct diagrams that mislead | Small, contained |
| B | Show structure the studies leave out | Medium to large |
| C | Make the Atlas plates show their claims | Medium |
| D | Make diagrams legible on phones and to screen readers | Small |
| E | Give the pictures one consistent visual language | Small to medium |
| F | Add concepts the app does not cover yet | Large, optional |

## How this was reviewed

- Read the drawing code for the four studies, the Order of Heaven and the Atlas.
- Rendered every study view at 1100×760, six views at 390×844, and two readings from each of Atlas plates II–XI.
- Measured rendered text sizes and button sizes in the browser.

Not reviewed: the Order of Heaven chart beyond one render, tablet sizes, and real assistive technology. Group D's screen reader items come from the markup, not from a screen reader session.

## Principles

1. **A picture must not contradict its caption.** Where the text says "both see the whole God", the picture cannot show one mind receiving less of God.
2. **Change one thing, see the consequence.** Each view should have a control that varies exactly what the concept is about.
3. **One mark, one meaning.** A colour, line style or animation should mean the same thing everywhere.

## A. Correct diagrams that mislead

### A1. Beatific vision: degrees of seeing

- **Where:** `src/studies/heaven.js` (`vision`, views 1 and 3); Atlas plate V in `src/figures.js` (`case 5`).
- **Problem:** The second mind gets a narrower beam, a smaller circle and fewer stars. This reads as seeing less *of God*. Aquinas says each sees the whole essence, more or less perfectly (I, q. 12, a. 6), and none comprehends it (a. 7). Plate V repeats the idea with a small and a large aperture.
- **Change:** Show the entire sun inside both minds and vary its clarity with the slider. Keep the stars as a separate layer for "things known in God", so that "The limit" view still works.
- **Done when:** At every slider value both minds show the complete source, and only clarity differs. Plate V uses the same picture.

### A2. One essence: the three circles

- **Where:** `src/studies/systems.js` (`trinity`, chapter `one`).
- **Problem:** Three overlapping circles read as a Venn diagram, as if the persons share only the middle region. The caption says the opposite: "Each person is wholly God."
- **Change:** One undivided circle. Choosing a person lights all of it and changes only the name and the relation shown.
- **Done when:** No region of the essence belongs to one or two persons only.

### A3. Time, aevum, eternity

- **Where:** `src/studies/heaven.js` (`time`); Atlas plate II in `src/figures.js` (`case 2`).
- **Problem:** All three views use nearly the same dial. Eternity looks like a clock with more stars. In plate II only the red ring changes size.
- **Change:** Show the three side by side under one slider.
  - Time: a point moves, and the past positions fade.
  - Aevum: a still centre with acts that succeed one another.
  - Eternity: a centre equally present to every point of the circle. Aquinas uses this image himself (*Summa contra Gentiles* I, ch. 66).
- **Done when:** Moving the slider changes the time panel, changes only the acts in the aevum panel, and changes nothing in the eternity panel.

### A4. The bell's profile

- **Where:** `bellProfile` in `src/studies/systems.js`; `.bell-art` and `.wax` in `src/studies/studies.css`.
- **Problem:** The outline that stands for the form does not follow the bell, most visibly at the shoulders. The wax bell sits in a grey rectangle. The aevum angel has a dark square behind it.
- **Change:** Redraw the path over the artwork. Fix the two masks.
- **Done when:** The outline stays within a few pixels of the bell's edge at 1100px and 390px wide, and no rectangular edges show.

## B. Show structure the studies leave out

### B1. The Mind: the whole path

- **Problem:** Four chapters show stages, but no picture shows the sequence.
- **Change:** Add an overview: thing → sense → phantasm → active intellect → concept. As the reader moves along it, chalk, colour and size drop away and "three-sided plane figure" remains. Each stage links to its chapter.

### B2. Four Causes: one workshop

- **Problem:** Each cause has its own chapter, so the reader never sees the four together or how they depend on one another.
- **Change:** One scene with four switches. Remove any cause and see what fails. Show the order Aquinas gives in *The Principles of Nature* §28: the end moves the maker, and the maker gives form to the matter.

### B3. The shape of an article

- **Problem:** The Summa's method (objections, "on the contrary", answer, replies) is not drawn anywhere. It appears only as collapsed text in the Atlas.
- **Change:** A reusable view that lays out one article as a diagram. `src/disputes.json` already holds first objections and replies for the Atlas readings.

### B4. Links between studies

- **Problem:** Concepts recur without connection. Form appears in the bell, in the soul and body, and in the angels of plate III.
- **Change:** A small concept map in the Library, and a "see also" link on views that share a concept.

### B5. Compare states at once

- **Problem:** Most views replace one state with another, so the reader compares from memory.
- **Change:** Where a view is a comparison (bronze and wax, bell and bar, worship and warning), show both states together or keep a faint trace of the previous one.

## C. Make the Atlas plates show their claims

Reviewed from two readings per plate.

- **C1. Pictures that barely change.** In plates II, III, V, VI, VII and XI, choosing a reading moves or recolours one marker. The claim is carried by the text alone. Each reading should change the figure in the way the claim describes, as plates IV and X already do.
- **C2. Unused space.** On desktop the figure takes roughly a third of its panel's height and the rest is empty. Enlarge the figure to fill the panel.
- **C3. Two pictures for one idea.** The durations, the beatific vision and the glorified body are each drawn once in a study and again, differently, in a plate. Share one drawing per concept between the two.
- **C4. Labels in two languages.** Figure labels are Latin (Forma, Mens, Voluntas) and the buttons are English (Form, Intellect, Will). Show both together, or match them.

## D. Legibility and access

- **D1. Diagram text on phones.** Labels inside the SVG scale with the picture. At 390px wide they measured 7.5–9.7px ("One undivided source", "Generation", "One principle"). Move labels to HTML, or set a floor of about 12px.
- **D2. Tap targets.** The Father, Son and Holy Spirit buttons are 36px tall on a phone. Raise them to 44px.
- **D3. Screen readers.** Every diagram is `aria-hidden`. The changing content, such as the three angles in the proof, is not announced, and sliders have no `aria-valuetext`. Give each view a one-sentence text description of its current state, and set `aria-valuetext` on sliders.
- **D4. Slider state in the address.** The address records the view but not the slider, so a shared link to a particular triangle or moment is lost.

## E. One visual language

- **E1. Gold.** Gold currently means God, the selected item, a line of origin and plain decoration. Reserve it for the divine, and give selection and causal lines their own treatment.
- **E2. The moving pulse.** The same animated line stands for generation in the Trinity, a line of sight in Friendship, a petition in Prayer and a summons in Purpose. Give origin, knowledge and causation distinct line styles, and add a small key.
- **E3. Aquinas's claim or our illustration.** The note that an image is an interpretation sits inside the "Read Aquinas" dialog. Mark it in the picture instead, for example solid lines for what the text states and dashed lines for what the app imagines.
- **E4. Mixed art styles.** Gilt line work, sepia engravings, an oil-painting lesson scene and the flat figure in plate VI sit side by side. Decide which style carries concepts and which is setting.

## F. Concepts not yet covered (optional)

Each of these underlies material already in the app.

| Concept | Why it matters here | Possible picture |
| --- | --- | --- |
| Act and potency | The bell study relies on it without naming it | A slider from "can be" to "is", applied to bronze, a seed and a learner |
| Essence and existence | Explains why angels are not God despite having no matter | Nested layers: what a thing is, and that it is |
| The Five Ways | The best-known arguments in the Summa | A causal chain the reader tries to extend without a first member |
| Analogy | Every heaven diagram depends on it | One word ("good", "sees") applied to creature and God, with what carries over and what does not |
| Powers of the soul | Connects the Mind study to the Resurrection views | A tree of powers, showing which need a bodily organ |

## Suggested order

1. Group A, in one PR. Small, and it corrects what the pictures teach.
2. Group D, in one PR.
3. B2 (causes workshop), then B1.
4. Group C together with E1 and E2, since both touch the shared drawing helpers.
5. B3, B4 and Group F as separate proposals.

## Tests

`tests/studies.test.js` checks that every view renders and asserts specific markers (for example, the prayer path's `flow` and `wave` classes, and two highlighted persons for active spiration). Changes in A and E will need those assertions updated. New tests worth adding:

- A1: both minds render the complete source at slider values 0, 50 and 100.
- A3: the eternity panel's markup is identical at every slider value.
- D3: every view has a non-empty text description.

## Decisions needed

1. Is Group A approved as described, including replacing the three-circle Trinity figure?
2. Should Atlas plates and studies share drawings (C3), or stay visually distinct on purpose?
3. Which of Group F, if any, should be planned?
