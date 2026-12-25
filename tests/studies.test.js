import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { studies, bearers } from '../src/studies/chapters.js'
import { heaven } from '../src/studies/heaven.js'
import { atLimit, limitText } from '../src/studies/instruments.js'
import { trinity, causes, gauge } from '../src/studies/systems.js'
import { mind, triangle } from '../src/studies/mind.js'

import { foundation } from '../src/studies/foundations.js'
import { powerStatus, present, emptied, seen, sides } from '../src/studies/experiments.js'
import { tilt, setScale } from '../src/studies/paradox.js'
import { dot, insightRows } from '../src/studies/insight.js'
import { describe, trials, rangeFor } from '../src/studies/state.js'
import { argument, pathLinks, workshopResult } from '../src/studies/structure.js'
import { figure } from '../src/figures.js'
import { speech, speechControls, speechResult, meaning, sayings } from '../src/studies/word.js'

const excerpts = JSON.parse(readFileSync(new URL('../src/studies/passages.json', import.meta.url)))

for (const [topic, study] of Object.entries(studies)) {
  test(study.title + ' has distinct chapters, complete diagrams and offline sources', () => {
    const ids = new Set()
    for (const c of study.chapters) {
      assert.ok(c.views.length && c.id && !ids.has(c.id))
      ids.add(c.id)
      c.views.forEach(([name, heading, body, ref, quote], i) => {
        assert.ok(name && heading && body)
        assert.ok(excerpts[ref] || /^nature\.(13|18|26|28)$/.test(ref), ref)
        if (quote) assert.ok(excerpts[quote], quote)
        if (!ref.startsWith('nature.')) assert.match(argument(ref, i), /Map the article/)
        for (const n of [0, 50, 100]) {
          const picture = {
            heaven: () => heaven[c.id](i, n),
            trinity: () => trinity(c.id, i, 0, n),
            mind: () => mind(c.id, i, n),
            causes: () => causes(c.id, i),
            foundations: () => foundation(c.id, i, n),
          }[topic]()
          assert.match(picture, /print|<svg/)
          const description = describe(c.id, i, n)
          assert.ok(description?.length > 8, c.id + ' ' + name)
          assert.doesNotMatch(description, /undefined|NaN/)
          assert.doesNotMatch(picture, /NaN|undefined|Infinity/)
        }
      })
    }
  })
}
test('Moving the vertex keeps the interior angle sum and parallel-line construction', () => {
  for (let n = 0; n <= 100; n++) {
    const { x, left, apex, right } = triangle(n)
    const cosine =
      ((x - 105) * (x - 495) + 224 ** 2) / (Math.hypot(x - 105, 224) * Math.hypot(x - 495, 224))
    assert.ok(Math.abs(Math.cos(apex) - cosine) < 1e-10)
    assert.ok(Math.abs(left + right + apex - Math.PI) < 1e-10)
  }
})
test('Only active spiration has two bearers and fits both gauges', () => {
  assert.deepEqual(
    bearers.filter((a) => a.length === 2),
    [['Father', 'Son']],
  )
  for (const i of [0, 1]) {
    assert.equal(gauge(1, i, 100).shared, ['Father', 'Son'][i])
    assert.equal(gauge(1, i, 100).gap, 0)
    assert.ok(gauge(0, i, 100).gap > 0)
    assert.equal(gauge(0, i, 100).gap, gauge(0, i, 85).gap)
  }
  assert.match(limitText('four', 2), /Father and the Son/)
})
test('The path of prayer persists without sound and disappears for a private thought', () => {
  assert.match(heaven.prayer(0), /class="wave"/)
  assert.doesNotMatch(heaven.prayer(1), /class="wave"/)
  assert.match(heaven.prayer(1), /class="flow/)
  assert.doesNotMatch(heaven.prayer(2), /class="flow/)
})

test('Both minds see a complete sun and degrees change only the blur', () => {
  const normalize = (drawing) => drawing.replaceAll(/blur\([^)]+\)/g, 'blur()')
  for (const n of [0, 50, 100]) {
    const drawing = heaven.vision(1, n)
    assert.equal(drawing.match(/class="complete"/g).length, 2)
    for (const x of [155, 445]) assert.ok(drawing.includes('translate(' + x + ' 320) scale(1.44)'))
    assert.equal(normalize(drawing), normalize(heaven.vision(1, 0)))
    assert.equal(new Set(drawing.match(/blur\([^)]+\)/g)).size, n === 50 ? 1 : 2)
    assert.equal(figure(5, 1, 0, 3, n), drawing)
    assert.equal(figure(5, 3, 0, 3, n), heaven.vision(3, n))
  }
  assert.notEqual(heaven.vision(3, 0), heaven.vision(3, 100))
})

test('Every setting of every trial has a drawing, a result and working controls', () => {
  for (const [id, trial] of Object.entries(trials)) {
    const chapter = Object.values(studies)
      .flatMap((s) => s.chapters)
      .find((c) => c.id === id)
    assert.equal(trial.most.length, chapter.views.length, id)
    chapter.views.forEach((_, v) => {
      for (let mode = 0; mode <= trial.most[v]; mode++) {
        for (const n of [0, 37, 100]) {
          const scene = trial.draw(v, n, mode)
          const told = trial.result(v, n, mode)
          assert.match(scene, /<svg/)
          assert.ok(told.length > 12, id + v + mode)
          assert.doesNotMatch(scene + told + trial.controls(v, mode), /NaN|undefined|Infinity/)
          assert.doesNotMatch(describe(id, v, n, mode), /</)
        }
        // A control never leads to a setting the scene cannot draw.
        const markup = trial.controls(v, mode) + trial.draw(v, 0, mode)
        for (const [, target] of markup.matchAll(/data-mode="(-?\d+)"/g))
          assert.ok(+target >= 0 && +target <= trial.most[v], `${id} ${v} ${mode} to ${target}`)
      }
    })
  }
})
test('The ring is the same whichever person the reader follows', () => {
  const ring = (v, mode) =>
    trinity('one', v, mode).match(/<div class="light-ring".*?<\/div><\/div>/s)[0]
  for (const v of [0, 2]) assert.equal(new Set([0, 1, 2].map((mode) => ring(v, mode))).size, 1)
  assert.equal(ring(2, 0).match(/class="turning/g).length, 2)
  assert.equal(ring(2, 3).match(/class="turning/g).length, 1)
})
test('Any picture of the Trinity kept alone leans toward an error', () => {
  assert.equal(tilt(0), 0)
  assert.ok(tilt(4) < 0 && tilt(3) > 0)
  for (let removed = 1; removed < 7; removed++) assert.notEqual(tilt(removed), 0)
})
test('Folded rows of odd numbers fill a square with none left over', () => {
  for (const rows of insightRows) {
    const places = new Set()
    const gap = dot(1, 0, rows, 1)[2]
    let [low, high] = [Infinity, -Infinity]
    for (let k = 0; k < rows; k++)
      for (let j = -k; j <= k; j++) {
        const [x, y] = dot(k, j, rows, 1).map((c) => Math.round(c + 0.013))
        places.add(x + ' ' + y)
        low = Math.min(low, x)
        high = Math.max(high, x)
      }
    assert.equal(places.size, rows * rows)
    assert.equal(new Set([...places].map((p) => p.split(' ')[0])).size, rows)
    assert.ok(low > gap && high < 600 - gap)
  }
})

test('The three durations share a slider, eternity is invariant', () => {
  const eternal = (picture) => picture.slice(picture.indexOf('<g data-duration="eternity"'))
  const start = heaven.time(0, 0)
  assert.match(start, /data-duration="eternity"/)
  for (let n = 1; n <= 100; n++) {
    const next = heaven.time(0, n)
    assert.notEqual(start, next)
    assert.equal(eternal(start), eternal(next))
  }
  for (const n of [0, 50, 100]) {
    for (const v of [0, 1, 2]) assert.equal(figure(2, v, 0, 3, n), heaven.time(v, n))
    for (const [k, v] of [5, 1, 4, 3, 2, 6].entries())
      assert.equal(figure(6, k, 0, 3, n), heaven.body(v, n))
  }
})

test('Each cause is necessary and the workshop describes every missing combination', () => {
  const outcomes = new Set()
  for (let mask = 0; mask < 16; mask++) {
    const picture = causes('bell', 0, mask)
    assert.equal(picture.match(/role="switch"/g).length, 4)
    assert.equal(picture.includes('call product'), mask === 15)
    outcomes.add(workshopResult(mask))
  }
  assert.equal(outcomes.size, 16)
})

test('All five stages lead to the intended chapters and views', () => {
  assert.equal(pathLinks.length, 5)
  for (const [v, link] of pathLinks.entries()) {
    const [, id, step = 0] = link.split('/')
    assert.ok(studies.mind.chapters.find((c) => c.id === id)?.views[step])
    assert.match(mind('path', v, 50), /Active intellect/)
  }
})
test('The Five Ways have distinct two-state experiments and source passages', () => {
  const excerpts = new Set()
  for (let v = 0; v < 5; v++) {
    assert.notEqual(foundation('ways', v, 100, 0), foundation('ways', v, 100, 1))
    excerpts.add(argument('1002.3', v).split('<strong>I answer</strong>')[1].split('</p>')[0])
  }
  assert.equal(excerpts.size, 5)
  assert.match(foundation('ways', 0, 100, 0), /Staff 5/)
  assert.match(foundation('ways', 0, 100, 0), /The stone is still/)
  assert.match(argument('1010.1'), /Omitted here/)
  assert.match(argument('1012.6'), /On the contrary/)
})
test('Three contingent things share a gap once, and only a fourth lets them return', () => {
  for (let i = 0; i < 3; i++)
    assert.ok(Array.from({ length: emptied }, (_, t) => present(i, t)).includes(false))
  for (let t = 0; t < emptied; t++)
    assert.ok(
      [0, 1, 2].some((i) => present(i, t)),
      'gap at ' + t,
    )
  const bars = (drawing) => drawing.match(/<rect/g).length
  assert.equal(bars(foundation('ways', 2, emptied, 0)), bars(foundation('ways', 2, 100, 0)))
  assert.ok(bars(foundation('ways', 2, 100, 1)) > bars(foundation('ways', 2, emptied, 1)))
})
test('Taking a limit from sight never hides anything', () => {
  assert.equal(seen(0).held.length, 1)
  assert.equal(seen(7).held.length, 9)
  for (let mask = 0; mask < 8; mask++)
    for (const bit of [1, 2, 4])
      if (!(mask & bit)) {
        assert.ok(seen(mask | bit).reach.length >= seen(mask).reach.length)
        assert.ok(seen(mask | bit).held.length >= seen(mask).held.length)
      }
})
test('Existence leaves an outline behind for a creature and nothing for God', () => {
  assert.match(foundation('being', 1, 0, 1), /What it is</)
  assert.match(foundation('being', 2, 0, 1), /stroke="currentColor"><\/svg>$/)
  assert.equal(sides(0), 3)
  assert.equal(sides(100), 999)
})
test('Embodiment changes the exercise of bodily powers', () => {
  assert.equal(powerStatus(0, 1), 'Uses organs')
  assert.equal(powerStatus(1, 1), 'In root only')
  assert.equal(powerStatus(2, 1), 'Uses organs')
  for (const v of [0, 1, 2])
    for (const i of [4, 5]) assert.equal(powerStatus(v, i), 'No organ of its own')
})

test('The inner word holds while the sound and the tree change', () => {
  const pictures = new Set()
  for (let mode = 0; mode < 6; mode++) {
    const drawing = speech('word', 0, mode)
    pictures.add(drawing)
    assert.equal(drawing.split(meaning()).length, 2)
    assert.ok(drawing.includes('data-said="' + sayings[mode % 3] + '"'))
    assert.match(drawing, /data-like="thing"/)
    assert.match(drawing, /class="origin"/)
    assert.match(describe('word', 0, 0, mode), /inner word is unchanged/)
  }
  assert.equal(pictures.size, 6)
  assert.equal(speechControls('word', 0, 4).match(/aria-pressed="true"/g).length, 2)
})
test('Knowing oneself turns the likeness back, and removing limits equalizes the word', () => {
  const self = speech('word', 1)
  assert.match(self, /data-like="self"/)
  assert.doesNotMatch(self, /data-like="thing"/)
  const figures = (drawing) => drawing.match(/<g class="self[^"]*" stroke-width="[^"]+">.*?<\/g>/g)
  const results = new Set()
  for (let mask = 0; mask < 8; mask++) {
    for (const id of ['word', 'love']) {
      const drawing = speech(id, 2, mask)
      if (mask === 7) {
        assert.equal(drawing, atLimit(id))
        assert.doesNotMatch(drawing, /class="self/)
      } else {
        const [speaker, spoken] = figures(drawing)
        assert.equal(figures(drawing).length, 2)
        assert.notEqual(speaker, spoken)
      }
      assert.equal(drawing.includes('class="divine"'), mask === 7)
      assert.equal(drawing.includes('passing'), !(mask & 2))
      assert.equal(
        speechControls(id, 2, mask).match(/aria-checked="true"/g)?.length ?? 0,
        [1, 2, 4].filter((b) => mask & b).length,
      )
      results.add(speechResult(id, mask))
    }
  }
  assert.equal(results.size, 16)
  assert.match(speech('love', 2, 7), /Holy Spirit/)
})
test('A closed gate stops the stream without erasing inclination or knowledge', () => {
  const knowing = speech('love', 0, 0),
    wanting = speech('love', 0, 1)
  const closed = speech('love', 0, 1, 100)
  const unknown = speech('love', 1, 1)
  for (const drawing of [knowing, wanting, closed]) {
    assert.equal(drawing.split(meaning()).length, 2)
    assert.match(drawing, /data-like="thing"/)
  }
  assert.doesNotMatch(knowing, /data-ink="ember"/)
  assert.equal(wanting.match(/data-ink="ember"/g).length, 2)
  assert.equal(closed.match(/data-ink="ember"/g).length, 1)
  assert.match(closed, /pressure remains/)
  assert.doesNotMatch(unknown, /data-like|data-ink="ember"/)
  assert.equal(unknown.split(meaning()).length, 1)
  assert.equal(speech('love', 2, 0).match(/data-lean="-?6"/g).length, 2)
})
test('The shutter intercepts light, never the inner word', () => {
  for (let mode = 0; mode < 6; mode++) {
    const closed = speech('word', 0, mode, 100)
    assert.match(closed, /Covered/)
    assert.ok(closed.includes(meaning()))
    assert.notEqual(closed, speech('word', 0, mode, 0))
  }
  assert.equal(speech('word', 1, 0, 85), speech('word', 1, 0, 100))
})
test('The forks rewind but the origin stays fixed when time is removed', () => {
  for (let v = 0; v < 4; v++) {
    const scene = (n, limit = false) => trinity('four', v, 0, n, limit)
    assert.match(scene(0), /Resonance/)
    assert.match(scene(70), /Silent/)
    assert.doesNotMatch(scene(100), /data-ringing="true"/)
    assert.equal(scene(0, true), scene(100, true))
    assert.equal(scene(0, true), atLimit('four', v ^ 1))
  }
})
test('Every chapter has a physical trial and a limit independent of the apparatus', () => {
  for (const { id, views } of studies.trinity.chapters) {
    assert.ok(
      views.some((_, v) => rangeFor(id, v)),
      id,
    )
    for (const [v] of views.entries()) {
      const end = trinity(id, v, 0, 0, true)
      assert.equal(end, trinity(id, v, trials[id].most[v], 100, true))
      assert.ok(limitText(id, v).length > 30)
    }
  }
})

test('A single allowance binds the scales until the weights are removed', () => {
  for (let n = 0; n <= 100; n++) {
    assert.deepEqual(setScale(50, 50, false, n, false), [n, 100 - n])
    assert.deepEqual(setScale(50, 50, true, n, false), [100 - n, n])
    assert.deepEqual(setScale(100, 50, true, n, true), [100, n])
    assert.deepEqual(setScale(50, 100, false, n, true), [n, 100])
  }
})
