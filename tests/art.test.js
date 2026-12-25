import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { art, cutout } from '../src/studies/art.js'
import { studies } from '../src/studies/chapters.js'
import { heaven } from '../src/studies/heaven.js'
import { trinity, causes } from '../src/studies/systems.js'
import { mind } from '../src/studies/mind.js'
import { foundation } from '../src/studies/foundations.js'
import { figure } from '../src/figures.js'
import { plates } from '../src/plates.js'
import { chart, sun } from '../src/diagram.js'

const assets = new URL('../public/', import.meta.url)
test('Every piece has a file, provenance and a pivot inside its canvas', () => {
  for (const [name, item] of Object.entries(art)) {
    const {
      file,
      width,
      height,
      pivot: [x, y],
      plate,
      method,
      date,
      licence,
    } = item
    assert.ok(method && date && licence, name)
    assert.ok(x >= 0 && x <= width && y >= 0 && y <= height, name)
    const bytes = readFileSync(new URL((plate ? '' : 'art/') + file, assets))
    assert.equal(bytes.toString('ascii', 4, 12), 'ftypavif', name)
    if (plate) continue
    const master = readFileSync(new URL('../art/' + name + '.png', import.meta.url))
    assert.equal(master.toString('ascii', 1, 4), 'PNG', name)
    assert.equal(master.readUInt32BE(16), master.readUInt32BE(20), name)
    assert.ok(master.readUInt32BE(16) >= 1024, name)
  }
})

test('Offline illustrations including the full plates stay below 3 MB', () => {
  const files = readdirSync(assets, { recursive: true }).filter(
    (file) => /\.(avif|webp|jpe?g|png)$/i.test(file) && !file.startsWith('icon-'),
  )
  const bytes = files.reduce((sum, file) => sum + statSync(new URL(file, assets)).size, 0)
  assert.ok(bytes < 3_000_000, bytes + ' illustration bytes')
})

test('All studies, Atlas readings and the chart render with an empty manifest', () => {
  const saved = { ...art }
  const check = (markup) => {
    assert.match(markup, /print|<svg/)
    assert.doesNotMatch(markup, /data-piece=|NaN|undefined|Infinity/)
  }
  try {
    for (const name of Object.keys(art)) delete art[name]
    for (const [topic, study] of Object.entries(studies)) {
      for (const { id, views } of study.chapters) {
        views.forEach((_, v) => {
          for (const n of [0, 20, 40, 60, 100]) {
            check(
              {
                heaven: () => heaven[id](v, n),
                trinity: () => trinity(id, v, null),
                mind: () => mind(id, v, n),
                causes: () => causes(id, v),
                foundations: () => foundation(id, v, n, Number(n > 0)),
              }[topic](),
            )
          }
        })
      }
    }
    plates
      .slice(1)
      .forEach((plate, i) => plate.entries.forEach((_, k) => check(figure(i + 2, k, 0, 3))))
    check(chart())
    check(sun())
    assert.match(foundation('act', 1, 0), /<ellipse/)
    assert.match(foundation('ways', 4, 0), /class="causal"/)
  } finally {
    Object.assign(art, saved)
  }
})

test('Switching growth stages preserves the anchor, while the archer’s arrow stays live', () => {
  const stages = ['acorn', 'acorn-root', 'acorn-shoot', 'acorn-leaves', 'oak']
  stages.forEach((key, step) => {
    const scene = foundation('act', 1, step * 20)
    assert.ok(scene.includes(`data-piece="${key}"`))
    assert.match(scene, /translate\(300 328\)/)
  })
  const scene = foundation('ways', 4, 0)
  assert.match(scene, /data-piece="archer".*data-piece="target".*class="causal"/s)
  assert.equal(
    cutout('missing', 0, 0, () => 'original'),
    'original',
  )
})

test('The unpictured analogies and mathematical diagrams stay vector', () => {
  for (const id of ['one', 'four', 'three']) assert.doesNotMatch(trinity(id, 0, null), /<image/)
  for (const v of [0, 1]) {
    assert.doesNotMatch(mind('universal', v, 30), /<image/)
    assert.doesNotMatch(foundation('ways', 2, 0, v), /<image/)
    assert.doesNotMatch(foundation('ways', 3, 0, v), /<image/)
    assert.doesNotMatch(foundation('being', 2, 0, v), /<image/)
  }
  // Nothing that stands for God is illustrated.
  assert.doesNotMatch(foundation('analogy', 0, 0, 3), /<image/)
  assert.doesNotMatch(foundation('analogy', 1, 0, 7), /<image/)
  for (const id of ['insight', 'between']) assert.doesNotMatch(trinity(id, 0, null), /<image/)
  assert.doesNotMatch(mind('memory', 1), /<image/)
})

test('The Word and Love illustrate only the human stages, regardless of limit order', () => {
  for (const id of ['word', 'love']) {
    for (const view of [0, 1]) {
      for (const mode of [0, 1]) {
        assert.match(trinity(id, view, null, mode), /data-piece="knower"/)
      }
    }
    for (let mask = 0; mask < 8; mask++) {
      const scene = trinity(id, 2, null, mask)
      assert.match(scene, /class="origin"/)
      assert.match(scene, /data-like="self"/)
      if (mask === 7) {
        assert.doesNotMatch(scene, /<image|data-piece/)
        assert.match(scene, /Father.*Son/)
      } else {
        const marks = [...scene.matchAll(/data-piece="([^"]+)"/g)].map((match) => match[1])
        assert.deepEqual(marks, ['knower', mask & 1 ? 'word-whole' : 'word-partial'])
        assert.doesNotMatch(scene, /Father|Holy Spirit/)
      }
    }
  }
  for (let mode = 0; mode < 6; mode++) {
    const scene = trinity('word', 0, null, mode)
    assert.ok(scene.includes(mode < 3 ? 'data-piece="oak"' : 'data-piece="pine"'))
  }
})
