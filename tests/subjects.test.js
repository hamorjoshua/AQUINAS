import { test } from 'node:test'
import assert from 'node:assert/strict'
import { choirs, details, heaven, subjects, reference } from '../src/subjects.js'

test('the nine Dionysian choirs run from innermost to outermost', () => {
  assert.deepEqual(choirs(false), [
    'seraphim', 'cherubim', 'thrones',
    'dominions', 'virtues', 'powers',
    'principalities', 'archangels', 'angels'
  ])
  assert.deepEqual(choirs(false).map(id => subjects[id].image), [0, 1, 2, 3, 4, 5, 6, 7, 8])
})

test('Gregory interchanges only Virtues and Principalities and explains the affected offices', () => {
  const order = choirs(true)
  assert.equal(order[4], 'principalities')
  assert.equal(order[6], 'virtues')
  const changed = order.filter((id, i) => id !== choirs(false)[i])
  assert.deepEqual(changed, ['principalities', 'virtues'])
  for (const id of ['principalities', 'virtues', 'powers']) {
    assert.notEqual(details(id, true).text, details(id, false).text)
    assert.equal(details(id, true).source, 'order')
  }
})

test('every subject has a local reading, excerpt, and direct article link in both arrangements', () => {
  for (const gregory of [true, false]) {
    const ids = [...choirs(gregory), ...heaven]
    assert.deepEqual(ids.sort(), Object.keys(subjects).sort())
    for (const id of ids) {
      const item = details(id, gregory)
      assert.ok(item.name && item.epithet && item.text && item.quote, id)
      const source = reference(item.source)
      assert.match(source.url, /^https:\/\/www\.newadvent\.org\/summa\/\d{4}\.htm#article\d+$/)
    }
  }
  assert.equal(reference(subjects.god.source).label, 'I–II, q. 3, a. 8')
  assert.equal(reference(subjects.seraphim.source).label, 'I, q. 108, a. 5')
})
