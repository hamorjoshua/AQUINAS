import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { art, cutout, links } from '../src/studies/art.js'
import { studies } from '../src/studies/chapters.js'
import { heaven } from '../src/studies/heaven.js'
import { atLimit } from '../src/studies/instruments.js'
import { trinity, causes } from '../src/studies/systems.js'
import { mind } from '../src/studies/mind.js'
import { foundation } from '../src/studies/foundations.js'
import { key, trials } from '../src/studies/state.js'
import { present, emptied, sides } from '../src/studies/experiments.js'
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
    const aspect = name === 'coast' ? 2 : 1
    assert.equal(master.readUInt32BE(16), master.readUInt32BE(20) * aspect, name)
    assert.ok(master.readUInt32BE(20) >= 1024, name)
    const ispe = bytes.indexOf('ispe')
    const size = links.includes(name) ? 128 : 512
    assert.ok(ispe >= 0, name)
    assert.equal(bytes.readUInt32BE(ispe + 8), size, name)
    assert.equal(bytes.readUInt32BE(ispe + 12), size / aspect, name)
  }
})

test('Offline illustrations including the full plates stay below 4 MB', () => {
  const files = readdirSync(assets, { recursive: true }).filter(
    (file) => /\.(avif|webp|jpe?g|png)$/i.test(file) && !file.startsWith('icon-'),
  )
  const bytes = files.reduce((sum, file) => sum + statSync(new URL(file, assets)).size, 0)
  assert.ok(bytes < 4_000_000, bytes + ' illustration bytes')
})

test('All studies, Atlas readings and the chart render with an empty manifest', () => {
  const saved = { ...art }
  const check = (markup) => {
    assert.match(markup, /print|<svg/)
    assert.doesNotMatch(
      markup,
      /data-piece=|data-ink=|#stamp-|engraved-ring|NaN|undefined|Infinity/,
    )
  }
  try {
    for (const name of Object.keys(art)) delete art[name]
    for (const { id } of studies.trinity.chapters) check(atLimit(id))
    for (const [topic, study] of Object.entries(studies)) {
      for (const { id, views } of study.chapters) {
        views.forEach((_, v) => {
          for (const n of [0, 20, 40, 60, 100]) {
            check(
              {
                heaven: () => heaven[id](v, n),
                trinity: () => trinity(id, v),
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

function pieces(markup) {
  const names = [...markup.matchAll(/(?:data-piece="|data-ink="|href="#stamp-)([^"]+)"/g)].map(
    (m) => m[1],
  )
  if (markup.includes('engraved-ring')) names.push('ring')
  return new Set(names)
}

test('The divine comparisons use only light and shared symbols', () => {
  const permitted = new Set(['sun', 'ring', ...links])
  const check = (markup) => {
    for (const name of pieces(markup)) assert.ok(permitted.has(name), name)
  }
  for (const { id, views } of studies.trinity.chapters) {
    views.forEach((_, v) => {
      const removed = trinity(id, v, 0, 0, true)
      check(removed)
      assert.doesNotMatch(removed, /data-turn|data-piece="(?!sun")|data-ink="(?:ember|spark|coin)"/)
      if (id === 'insight') return
      const count = id === 'word' ? 2 : 3
      // Every Person has the same bare anchor, sharing a baseline. No outer disc.
      const stamps = [...removed.matchAll(/href="#stamp-medallion" transform="([^"]+)"/g)]
      assert.equal(stamps.length, count)
      assert.equal(new Set(stamps.map((m) => m[1])).size, 1)
      assert.equal(
        (removed.match(/data-anchor="\d" transform="translate\(\d+ 318\)"/g) || []).length,
        count,
      )
      assert.equal((removed.match(/data-ink="barb"/g) || []).length, count - 1)
      assert.equal((removed.match(/data-piece="sun"/g) || []).length, 1)
    })
  }
  for (const id of ['word', 'love']) check(trinity(id, 2, 7))
  for (const v of [0, 1]) check(foundation('being', 2, 0, v))
  for (const mode of [3, 7, 11]) check(foundation('analogy', 0, 0, mode))
  check(foundation('analogy', 1, 0, 7))
  for (const id of ['three', 'four']) {
    const drawing = atLimit(id, 0)
    assert.equal((drawing.match(/data-ink="medallion"/g) || []).length, 3)
    assert.match(drawing, /data-ink="cord"/)
  }
})

test('Every scene references known files and fits the placement budget', () => {
  const referenced = new Set()
  const check = (drawing, id) => {
    assert.doesNotMatch(drawing, /NaN|Infinity|undefined/, id)
    for (const name of pieces(drawing)) {
      assert.ok(Object.hasOwn(art, name), id + ' ' + name)
      referenced.add(name)
    }
    const withLegend = drawing + key(drawing)
    const count = (withLegend.match(/<(?:image|use)\b/g) || []).length
    assert.ok(count < 150, id + ' has ' + count + ' placements')
  }
  for (const [topic, study] of Object.entries(studies)) {
    for (const { id, views } of study.chapters)
      views.forEach((_, v) => {
        const max = trials[id]?.most[v] ?? ({ bell: 15, word: 7, love: 7 }[id] || 0)
        for (let mode = 0; mode <= max; mode++) {
          for (const n of [0, 20, 40, 60, 80, 100])
            check(
              {
                heaven: () => heaven[id](v, n),
                trinity: () => trinity(id, v, mode, n),
                mind: () => mind(id, v, n),
                causes: () => causes(id, v, mode),
                foundations: () => foundation(id, v, n, mode),
              }[topic](),
              id + '/' + v,
            )
        }
      })
  }
  plates
    .slice(1)
    .forEach((p, i) =>
      p.entries.forEach((_, k) => check(figure(i + 2, k, 0, 3), 'plate ' + (i + 2))),
    )
  check(chart(), 'chart')
  check(sun(), 'sun')
  // The previous generic person remains in the collection for old studies.
  for (const name of Object.keys(art)) if (name !== 'person') assert.ok(referenced.has(name), name)
})

test('The three lamps track the moving ends of their own bars at every tick', () => {
  for (let t = 0; t <= 100; t++)
    for (const anchored of [0, 1]) {
      const markup = foundation('ways', 2, t, anchored)
      const lamps = [...markup.matchAll(/data-piece="lamp-(lit|out)"/g)].map((m) => m[1])
      assert.deepEqual(
        lamps,
        [0, 1, 2].map((i) => (present(i, t) && (anchored || t < emptied) ? 'lit' : 'out')),
      )
    }
})

test('The wire preserves every side and the proof clips each angle independently', () => {
  for (let n = 0; n <= 100; n++) {
    const polygons = foundation('powers', 0, n)
    const contours = [
      ...polygons.matchAll(/<path d="([^"]+)" stroke-width="3" fill="currentColor"/g),
    ]
    assert.deepEqual(
      contours.map((m) => m[1].split('L').length),
      [sides(n), sides(n) + 1],
    )
    for (const v of [0, 1]) {
      const proof = mind('universal', v, n)
      const clips = [...proof.matchAll(/clipPath id="([^"]+)"/g)].map((m) => m[1])
      assert.equal(new Set(clips).size, v ? 5 : 3)
      assert.equal(proof.match(/#stamp-wedge/g).length, clips.length)
    }
  }
})

test('Every Trinity plate keeps its instrument separate from the symbolic limit', () => {
  const allowed = {
    one: ['frame'],
    insight: [],
    word: ['observer', 'oak', 'pine', 'looking-glass'],
    love: ['reservoir', 'stopcock'],
    four: ['tuning-fork'],
    three: ['gauge', 'pointer'],
    between: ['beam', 'fulcrum', 'weight'],
  }
  for (const { id, views } of studies.trinity.chapters) {
    for (const [v] of views.entries()) {
      for (let mode = 0; mode <= trials[id].most[v]; mode++) {
        const plate = trinity(id, v, mode)
        if (v === 2 && mode === 7 && (id === 'word' || id === 'love')) {
          assert.equal(plate, atLimit(id))
          assert.match(plate, /Father.*Son/)
          continue
        }
        const parts = [...plate.matchAll(/data-piece="([^"]+)"/g)].map((m) => m[1])
        for (const part of parts) assert.ok(allowed[id].includes(part), id + ' ' + part)
        assert.doesNotMatch(plate, /data-anchor|class="origin"|data-piece="sun"/)
        if (id === 'word') {
          const source = v ? 'observer' : mode < 3 ? 'oak' : 'pine'
          assert.deepEqual(parts, [source, 'looking-glass', source])
          assert.equal(plate.match(/Inner word/g).length, 1)
        }
        if (id === 'love') assert.deepEqual(parts, ['reservoir', 'stopcock', 'stopcock'])
      }
    }
  }
})
