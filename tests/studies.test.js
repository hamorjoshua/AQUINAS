import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { studies, bearers } from '../src/studies/chapters.js'
import { heaven } from '../src/studies/heaven.js'
import { trinity, causes } from '../src/studies/systems.js'
import { mind, triangle } from '../src/studies/mind.js'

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
        for (const n of [0, 50, 100]) {
          const picture = {
            heaven: () => heaven[c.id](i, n),
            trinity: () => trinity(c.id, i, null),
            mind: () => mind(c.id, i, n),
            causes: () => causes(c.id, i),
          }[topic]()
          assert.match(picture, /print|<svg/)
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
