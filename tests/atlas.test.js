import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { plates } from '../src/plates.js'
import { figure } from '../src/figures.js'
import { sharedState, plateSummary } from '../src/studies/plates.js'
import { argument } from '../src/studies/structure.js'

test('each atlas question has a diagram, local dispute and connected plate', () => {
  const disputes = JSON.parse(readFileSync(new URL('../src/disputes.json', import.meta.url)))
  assert.equal(plates.length, 11)
  for (const [i, p] of plates.entries()) {
    if (!i) continue
    assert.ok(plates[p.related - 1])
    for (const [k, e] of p.entries.entries()) {
      assert.ok(e.question.endsWith('?') && e.answer)
      const [objection, reply] = disputes[e.ref]
      assert.ok(objection && reply)
      assert.doesNotMatch(figure(i + 1, k, 0, 3), /undefined|NaN/)
    }
  }
})

test('Each Atlas reading has a state description and an offline article diagram', () => {
  for (const [i, plate] of plates.entries()) {
    if (!i) continue
    const drawings = new Set()
    for (const [k, e] of plate.entries.entries()) {
      const summary = sharedState(i + 1, k, 50)?.description || plateSummary[i + 1]?.[k]
      assert.ok(summary?.length > 10, e.question)
      assert.doesNotMatch(summary, /undefined|NaN|"/)
      const path = argument(e.ref)
      assert.equal(path.match(/data-part=/g)?.length, 4)
      drawings.add(figure(i + 1, k, 0, 3))
    }
    if ([2, 3, 5, 6, 7, 11].includes(i + 1)) assert.equal(drawings.size, plate.entries.length)
  }
})
