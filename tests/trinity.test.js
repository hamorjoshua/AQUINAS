import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { cord, line, LINES, meet, RING, SPEED, wave } from '../trinity/geometry.js'

const passages = JSON.parse(readFileSync(new URL('../trinity/passages.json', import.meta.url), 'utf8'))
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) < e, `${a} is not ${b}`)
const all = (side, state) => Array.from({ length: LINES }, (_, i) => line(i, side, state))

test('a whole image is the figure reflected, line for line', () => {
  const you = all(-1, { gap: 40 }), image = all(1, { gap: 40 })
  you.forEach((l, i) => { near(l[0], -image[i][0]); near(l[1], image[i][1]); near(l[2], -image[i][2]); near(l[5], image[i][5]) })
})

test('a one-sided image has less of the figure in it', () => {
  const length = side => side.reduce((n, l) => n + Math.abs(l[2] - l[0]), 0)
  assert.ok(length(all(1, { gap: 40, whole: 0 })) < length(all(-1, { gap: 40 })) * .5)
})

test('brought together, the two are one ring with no line left over', () => {
  const key = l => l.map(v => (Math.round(v * 100) / 100 + 0).toFixed(2)).join()
  const state = { gap: 34, join: 1, t: 1.3 }
  assert.deepEqual(new Set(all(-1, state).map(key)), new Set(all(1, state).map(key)))
  for (const l of all(1, state)) near(Math.hypot(l[2], l[3]), RING.outer)
})

test('only both turnings together make a pulse', () => {
  const peak = (one, two, t) => Math.max(...Array.from({ length: 720 }, (_, i) => wave(i / 720 * Math.PI * 2, t, one, two)))
  const quiet = Math.PI / 2 / SPEED
  near(peak(1, 1, 0), 2); near(peak(1, 1, quiet), 0)
  near(peak(1, 0, 0), peak(1, 0, quiet), .01); near(peak(0, 1, 0), peak(0, 1, quiet), .01)
})

test('the cord hangs only when nothing is known', () => {
  const lowest = know => Math.max(...cord(0, { gap: 40, know, live: 0 }).slice(1).split('L').map(p => +p.split(' ')[1]))
  assert.ok(lowest(0) > lowest(1) + 50)
})

test('four ends come down to three persons', () => {
  assert.equal(meet('speaks', 'breathes'), 'yes'); assert.equal(meet('breathes', 'spoken'), 'yes')
  assert.equal(meet('spoken', 'speaks'), 'opposed'); assert.equal(meet('breathes', 'breathed'), 'opposed')
  assert.equal(meet('speaks', 'breathed'), 'order'); assert.equal(meet('breathed', 'spoken'), 'order')
})

test('every step quotes a passage that exists', () => {
  const keys = [...readFileSync(new URL('../trinity/steps.js', import.meta.url), 'utf8').matchAll(/\['([^']+)', 'I, q\. (\d+), a\. (\d+)'\]/g)]
  assert.equal(keys.length, 11)
  for (const [, key, q, a] of keys) { assert.ok(passages[key], key); assert.equal(key.split('/')[0], `${1000 + +q}.${a}`) }
})
