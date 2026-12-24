import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { studies, bearers } from '../src/studies/chapters.js'
import { heaven } from '../src/studies/heaven.js'
import { trinity, causes } from '../src/studies/systems.js'
import { mind, triangle } from '../src/studies/mind.js'

import { foundation, powerStatus } from '../src/studies/foundations.js'
import { describe } from '../src/studies/state.js'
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
      c.views.forEach(([name, heading, body, ref], i) => {
        assert.ok(name && heading && body)
        assert.ok(excerpts[ref] || /^nature\.(13|18|26|28)$/.test(ref), ref)
        if (!ref.startsWith('nature.')) assert.match(argument(ref, i), /Map the article/)
        for (const n of [0, 50, 100]) {
          const picture = {
            heaven: () => heaven[c.id](i, n),
            trinity: () => trinity(c.id, i, null),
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
test('Only active spiration has two bearers and both are highlighted', () => {
  assert.deepEqual(
    bearers.filter((a) => a.length === 2),
    [['Father', 'Son']],
  )
  const answer = trinity('three', 1, null)
  assert.equal(answer.match(/aria-pressed="true"/g).length, 2)
  assert.match(answer, /Active spiration/)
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

test('Choosing a person lights the same undivided essence', () => {
  for (const [i, name] of ['Father', 'Son', 'Holy Spirit'].entries()) {
    const drawing = trinity('one', 1, i)
    assert.equal(drawing.match(/<circle /g).length, 1)
    assert.match(drawing, /data-essence="whole"/)
    assert.ok(drawing.includes(name + ' is wholly God'))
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
  assert.match(foundation('ways', 0, 100, 0), /No borrowed action/)
  assert.match(foundation('ways', 2, 0, 1), /A common gap/)
  assert.match(argument('1010.1'), /Omitted here/)
  assert.match(argument('1012.6'), /On the contrary/)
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
    assert.equal(drawing.split(meaning).length, 2)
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
      const [speaker, spoken] = figures(drawing)
      assert.equal(figures(drawing).length, 2)
      assert.equal(speaker === spoken, mask === 7)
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
test('Love changes posture alone and needs the inner word', () => {
  const inside = (drawing) =>
    drawing.match(/<g class="leaning"[^>]*>(.*?)<\/g><g transform="translate\(525/s)[1]
  const knowing = speech('love', 0, 0),
    wanting = speech('love', 0, 1)
  assert.equal(inside(knowing), inside(wanting))
  assert.match(knowing, /data-lean="0"/)
  assert.match(wanting, /data-lean="12"/)
  assert.equal(wanting.split(meaning).length, 2)
  const unknown = speech('love', 1, 1)
  assert.match(speech('love', 1, 0), /data-lean="12"/)
  assert.match(unknown, /data-lean="0"/)
  assert.doesNotMatch(unknown, /data-like|class="origin"/)
  assert.equal(unknown.split(meaning).length, 1)
  assert.equal(speech('love', 2, 0).match(/data-lean="-?6"/g).length, 2)
})
