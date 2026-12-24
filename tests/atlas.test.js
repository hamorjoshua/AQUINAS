import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { plates } from '../src/plates.js'
import { figure } from '../src/figures.js'

test('each atlas question has a diagram, local dispute and connected plate', () => {
  const disputes = JSON.parse(readFileSync(new URL('../src/disputes.json', import.meta.url)))
  assert.equal(plates.length,11)
  for (const [i,p] of plates.entries()) {
    if (!i) continue
    assert.ok(plates[p.related-1])
    for (const [k,e] of p.entries.entries()) {
      assert.ok(e.question.endsWith('?') && e.answer)
      const [objection,reply]=disputes[e.ref]
      assert.ok(objection && reply)
      assert.doesNotMatch(figure(i+1,k,0,3),/undefined|NaN/)
    }
  }
})
