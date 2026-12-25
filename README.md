# Aquinas · A Visual Summa

An installable collection of interactive arguments from Thomas Aquinas. Start with **What is heaven like?** or choose another study across the top. Use the lower navigation to change chapters, and the controls and luminous points to change the example. **Read Aquinas** opens the source for the current question. **Library** searches the five studies and all eleven plates of the Atlas of Heaven.

| Study | An experiment to try |
| --- | --- |
| Heaven | Compare a spoken and silent petition. Then switch to an unspoken thought that asks for nothing. |
| The Trinity | Follow a dot round a ring, reverse the dot, and see whether the ring turns with it. Fold rows of odd numbers into a square and notice what you formed. Name a tree in three languages and find the inner word that stays. Turn the same act on yourself, then remove its limits. Want the tree and watch the knower lean. Find the relation that belongs to two persons. Then take one picture away and see which error the others fall into. |
| The Mind | Trace a chalk mark from sensation to a universal concept. Move the apex of an imagined triangle and reconstruct why its angles add up to two right angles. Ask what remains after death. |
| Four Causes | Remove one cause from the workshop. Compare bells made of bronze and wax, or ask what changes when the same bell serves a different purpose. |
| Foundations | Follow an acorn from potency to act. Guess which of two described animals exists. Take the first member away from two kinds of chain. Remove the limits of eyesight. Add sides to a polygon until your eye gives up and your understanding does not. |

The diagrams are modern teaching examples. Most scenes in The Trinity and Foundations ask you to try something before they explain it. The Trinity study uses several pictures because each one misleads on its own. The ring shows one whole that is distinct only by opposition, and the inner word and love show who is from whom. Its summary diagram concerns relations of origin, without temporal stages. The bell illustrates the bronze statue discussion in *The Principles of Nature* (§§13, 18, 26, 28). Its readings are paraphrases. Heaven, The Trinity, The Mind and Foundations quote the *Summa Theologiae*. The posthumous *Supplement* is marked separately. The examples and generated engravings are interpretations.

Use **Library → Connections between studies** to explore a concept across chapters. **See also** links individual views, and **Read Aquinas → Map the article** follows an objection, the counterpoint when present, the answer and the reply. The article map is also available from the Atlas.

Gold identifies the divine in diagrams, and teal identifies selections. Double lilac lines show relations of origin, dotted blue paths trace knowledge and coral lines show causation. Engravings provide the setting. Labels in each picture distinguish teaching models from Aquinas’s own analogy of the eternal center.

Copy the address to revisit a slider setting, such as `#mind/universal/1/73` or `#atlas/2/1/65`. The final optional number in `#foundations/ways/0/100/1` also restores the hand moving five intermediate staffs. Workshop switches and every choice in The Trinity and Foundations use the same optional setting. Keyboard users can tab through controls and use the arrow keys to change chapters or adjust a focused slider. Reduced motion is supported, and the moving ring can be paused.

## The Order of Heaven

Choose **The choirs** in the opening scene or open **Library** and select the first atlas plate. Choose a choir to read about its office, the sun for the beatific vision, the saints for the place of human beings in heaven, or the star above the clouds for the Empyrean. The Aquinas wordmark returns to the studies.


- Select a citation to open the illustration and an excerpt from Aquinas. **Sources** links to the full articles online.
- Open **Index** to switch between the arrangements of Dionysius and Gregory. The app remembers that choice on this device.
- Swipe up or down to scroll the page. Pinch or use Ctrl + scroll to zoom the chart, then drag to pan. When the entire page fits on screen, scrolling over the chart also zooms it.
- Use ← and → to browse a group, + and − to zoom, R to reset, and F to toggle focus mode. Escape closes a dialog or leaves focus mode.

## Reading the diagram

The rings represent three ways of participating in divine providence. Their spacing is symbolic. All the blessed angels [see God directly](https://www.newadvent.org/summa/1106.htm#article1).

| Hierarchy | Office | Choirs in the order of Dionysius |
| --- | --- | --- |
| First | Contemplate God’s designs | Seraphim, Cherubim, Thrones |
| Second | Order the work | Dominions, Virtues, Powers |
| Third | Carry it out | Principalities, Archangels, Angels |

Aquinas discusses [the names of the orders](https://www.newadvent.org/summa/1108.htm#article5) and [both arrangements](https://www.newadvent.org/summa/1108.htm#article6). He also asks how [human beings can share angelic glory](https://www.newadvent.org/summa/1108.htm#article8), what constitutes [perfect happiness](https://www.newadvent.org/summa/2003.htm#article8), and whether [the Empyrean](https://www.newadvent.org/summa/1066.htm#article3) existed from the beginning of creation.

The captions and illustrations are interpretations. Excerpts follow the Fathers of the English Dominican Province translation, second revised edition (1920), as published by New Advent. The illustrations were generated for this app and adjusted by hand. The engraved figures sit beneath live labels, measurements and arrows. Forced colors or a missing cut-out leave the vector diagram in place. Font and icon licenses are in [public/licenses.txt](public/licenses.txt).

## Run locally

Use Node.js 22.18 or later.

```sh
npm ci
npm test
npm run dev
```

Run `npm run build` and `npm run preview` to test the installable version. Vite builds relative URLs so the same `dist/` folder works at the site root and under `/AQUINAS/`. The build creates a service worker with a cache version based on the bundled files. Development mode skips registration.

The service worker stores only the public files listed by the build. A new release downloads a fresh copy before replacing the old one. During installation both copies can be present. After activation only the current release remains in the app’s cache. A failed install leaves the last working version available offline. Open tabs keep their place and show the updated interface on the next load.

## Install and deploy

Serve `dist/` over HTTPS or localhost. Once loaded, the app, illustrations, fonts and excerpts work offline. Use the browser’s install action or **Share → Add to Home Screen** in Safari. The full texts at New Advent and the online translation of The Principles of Nature require a connection.

For GitHub Pages, select **GitHub Actions** as the source in **Settings → Pages**. The Pages workflow runs the tests and build on pull requests, and deploys builds of `main`.

## An Atlas of Heaven

Choose **Library** and find Plate XI, The Experience of Heaven. Each of its nine readings compares a separated soul with embodied life after resurrection. Use the plate list (a selector on phones) to explore II–X. Plate I returns to the original chart. Try choosing sites in IV and committing to a branch in X.

The ten companion plates include 50 original commentary entries. The diagrams and imagined examples are interpretive. The first objection and reply excerpts are from the English Dominican translation of the Summa Theologiae via [New Advent](https://www.newadvent.org/summa/). The map flags joint answers and omitted counterpoints. The complete article is available through its citation. Supplement readings draw on the posthumous compilation from Thomas’s commentary on the Sentences. References to the Summa contra Gentiles and De malo guide further reading. The full linked articles require connectivity.


## Illustration assets

The eight original plates are in `art/plates/`. The 77 PNG masters in `art/` are 1024 × 1024, except for the 2048 × 1024 coast.
The [manifest](src/studies/art.js) records each illustration’s source, date, licence information,
size and pivot. Being borrows the middle angel from the Choirs plate. The Word and Love use a
faceless figure for the human analogy. Removing the last limit replaces both figures with
equal symbols and leaves the relation of origin visible.

The eight small line pieces export at 128 px. Other pieces export at 512 px wide.
The diagram renderers sample paths, tint reusable luminance masks and place illustrations
at measured pivots. Each drawing retains a vector fallback for forced colors or a failed image.
The ring is a stationary mask over the two moving light patterns. Only the light turns.

The build uses the committed AVIFs in `public/` and `public/art/`. Their combined size must
stay below 4,000,000 bytes because the service worker installs the complete set for offline use.
To rebuild them, run the following commands from the repository root. Add
`--pieces-only` to the second command to leave the plates alone.

```sh
npm install --prefix ./scripts --no-save --no-package-lock sharp@0.34.5
node scripts/encode-art.mjs
npm test
```
