# Aquinas · A Visual Summa

An installable collection of interactive arguments from Thomas Aquinas. Start with **What is heaven like?** or choose another study across the top. Use the lower navigation to change chapters, and the controls and luminous points to change the example. **Read Aquinas** opens the source for the current question. **Library** searches the four studies and all eleven plates of the Atlas of Heaven.

| Study | An experiment to try |
| --- | --- |
| Heaven | Compare a spoken and silent petition. Then switch to an unspoken thought that asks for nothing. |
| The Trinity | Follow generation and spiration in Aquinas’s Latin account. Find the relation that belongs to two persons. |
| The Mind | Erase the chalk triangle. Move the apex of an imagined triangle and reconstruct why its angles add up to two right angles. Ask what remains after death. |
| Four Causes | Keep the bell’s shape while exchanging bronze for wax, then keep the bell itself while changing its purpose. |

The diagrams are modern teaching examples. The Trinity diagram concerns relations of origin, without temporal stages. The bell illustrates the bronze statue discussion in *The Principles of Nature* (§§13, 18, 26, 28). Its readings are paraphrases. The heaven, Trinity and mind studies quote the *Summa Theologiae*. The posthumous *Supplement* is marked separately. The examples and generated engravings are interpretations.

Each chapter has a fragment address such as `#mind/universal/1`. The browser remembers the question in the URL. Sliders and temporary effects reset on reload. Keyboard users can tab through controls and use the arrow keys to change chapters or adjust a focused slider. Reduced motion is supported.

## The Order of Heaven

Choose **The choirs** in the opening scene or open **Library** and select the first atlas plate. Choose a choir to read about its office, the sun for the beatific vision, the saints for the place of human beings in heaven, or the star above the clouds for the Empyrean. The Aquinas wordmark returns to the studies.


- Select a citation to open the illustration and an excerpt from Aquinas. **Sources** links to the full articles online.
- Open **Index** to switch between the arrangements of Dionysius and Gregory. The app remembers that choice on this device.
- Pinch or scroll to zoom, drag to pan, and use the corner controls to reset or enter focus mode.
- Use ← and → to browse a group, + and − to zoom, R to reset, and F to toggle focus mode. Escape closes a dialog or leaves focus mode.

## Reading the diagram

The rings represent three ways of participating in divine providence. Their spacing is symbolic. All the blessed angels [see God directly](https://www.newadvent.org/summa/1106.htm#article1).

| Hierarchy | Office | Choirs in the order of Dionysius |
| --- | --- | --- |
| First | Contemplate God’s designs | Seraphim, Cherubim, Thrones |
| Second | Order the work | Dominions, Virtues, Powers |
| Third | Carry it out | Principalities, Archangels, Angels |

Aquinas discusses [the names of the orders](https://www.newadvent.org/summa/1108.htm#article5) and [both arrangements](https://www.newadvent.org/summa/1108.htm#article6). He also asks how [human beings can share angelic glory](https://www.newadvent.org/summa/1108.htm#article8), what constitutes [perfect happiness](https://www.newadvent.org/summa/2003.htm#article8), and whether [the Empyrean](https://www.newadvent.org/summa/1066.htm#article3) existed from the beginning of creation.

The captions and illustrations are interpretations. Excerpts follow the Fathers of the English Dominican Province translation, second revised edition (1920), as published by New Advent. The illustrations were generated for this app. Font and icon licenses are in [public/licenses.txt](public/licenses.txt).

## Run locally

Use Node.js 22.18 or later.

```sh
npm ci
npm test
npm run dev
```

Run `npm run build` and `npm run preview` to test the installable version. Vite builds relative URLs so the same `dist/` folder works at the site root and under `/AQUINAS/`. The build creates a service worker with a cache version based on the bundled files. Development mode skips registration.

## Install and deploy

Serve `dist/` over HTTPS or localhost. Once loaded, the app, illustrations, fonts and excerpts work offline. Use the browser’s install action or **Share → Add to Home Screen** in Safari. The full texts at New Advent and the online translation of The Principles of Nature require a connection.

For GitHub Pages, select **GitHub Actions** as the source in **Settings → Pages**. The Pages workflow runs the tests and build on pull requests, and deploys builds of `main`.

## An Atlas of Heaven

Choose **Library** and find Plate XI, The Experience of Heaven. Each of its nine readings compares a separated soul with embodied life after resurrection. Use the plate list (a selector on phones) to explore II–X. Plate I returns to the original chart. Try choosing sites in IV and committing to a branch in X.

The ten companion plates include 50 original commentary entries. The diagrams and imagined examples are interpretive. The first objection and reply excerpts are from the English Dominican translation of the Summa Theologiae via [New Advent](https://www.newadvent.org/summa/). Where the author answers objections together, the opening of the main response is supplied instead. Supplement readings draw on the posthumous compilation from Thomas’s commentary on the Sentences. References to the Summa contra Gentiles and De malo guide further reading. The full linked articles require connectivity.
