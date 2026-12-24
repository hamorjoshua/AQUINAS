import { acts, moments, phase, known } from './heaven.js'
import { triangle } from './mind.js'
import { pathScenes, workshopResult } from './structure.js'
import { actStages, stage, wayState } from './foundations.js'
import { describeSpeech } from './word.js'

const pictures = {
  friends: [
    'Two lines from one source meet in a bond of shared joy',
    'A single friend remains in relation to God',
    'Three arcs mark family, teaching and friendship',
    'One person is absent while the line to God remains',
  ],
  prayer: [
    'The petition follows a path through the Word while sound spreads locally',
    'The petition follows the same path without sound',
    'There is no assured path for this private thought',
  ],
  body: [
    'The soul awaits reunion with the body',
    'A touch reaches the risen body without injury',
    '',
    'The traveler has an open path to the opposite shore',
    'A wall interrupts the route',
    'The same body is restored to life',
    'The organs remain although hunger has ceased',
  ],
  one: [
    'One indivisible field represents the divine essence',
    'One undivided field remains fully lit',
  ],
  four: [
    'The Father begets',
    'The Son is begotten',
    'Father and Son share active spiration',
    'The Spirit proceeds',
  ],
  three: [
    'The diagram shows generation and a common origin for the Spirit',
    'Active spiration highlights both Father and Son',
  ],
  lesson: [
    'Chalk forms one particular triangle on a slate',
    'The board is blank after erasing the triangle',
  ],
  memory: [
    'A triangle on the slate recalls the lesson',
    'The theorem remains without the chalk figure',
    'The teacher remains distinct from the remembered scene',
  ],
  matter: [
    'The bronze bell can sustain a vibration',
    'The wax bell has the same outline with a damped vibration',
  ],
  form: ['The outline follows the bell', 'A bar retains the metal and loses the bell shape'],
  end: ['A bell calls the village to worship', 'The same bell warns the village of danger'],
  agent: ['A founder pours the metal', 'The metal and design await a maker'],
  powers: [
    'Bodily powers use organs while intellect and will have none of their own',
    'Only intellect and will remain as operative powers',
    'The senses operate again while growth is unnecessary',
  ],
}
export function rangeFor(id, v) {
  switch (id) {
    case 'vision':
      return v === 1
        ? ['Clarity in the second mind', 'Less clear', 'More clear']
        : v === 3
          ? ['Things known in God', 'Fewer', 'More']
          : null
    case 'act':
      return ['Follow the change', 'Capacity', 'Realization']
    case 'ways':
      return v < 2 ? ['Add intermediaries', 'One', 'Five'] : null
    case 'time':
      return ['Advance all three panels', 'Dawn', 'Dusk']
    case 'image':
    case 'universal':
      return ['Move the apex', 'Left', 'Right']
    case 'body':
      return v === 2 ? ['Bodily radiance', 'Veiled', 'Bright'] : null
    case 'world':
      return ['Compare the worlds', 'Present', 'Renewed']
  }
}
export function describe(id, v, n = 50, mode = 0, selected = null) {
  if (id === 'vision')
    return [
      'One central light is surrounded by the choirs and the blessed.',
      `Both minds see the entire source with ${n === 50 ? 'equal clarity' : n < 50 ? 'less clarity in the second' : 'greater clarity in the second'} at setting ${n}.`,
      'Six lights are grasped together in one act.',
      `The second mind sees the whole source and knows ${known(n)} of 22 illustrated effects.`,
      'The light of glory strengthens both created minds.',
      'Both minds see the whole source without exhausting its intelligibility.',
    ][v]
  if (id === 'time')
    return `${moments[phase(n)]} at position ${n}, the angel’s act is “${acts[phase(n)]}” while its being and the eternal center remain fixed.`
  if (id === 'world')
    return `The landscape shows ${n} percent renewed and ${100 - n} percent present earth.`
  if (id === 'body' && v === 2)
    return `The body remains while its visible radiance is set to ${n} percent.`
  if (id === 'one' && v === 1)
    return (
      ['The Father begets', 'The Son is begotten', 'The Spirit proceeds'][selected ?? 0] +
      ', with the entire essence illuminated.'
    )
  if (id === 'three' && !v && selected != null)
    return (
      [
        'Paternity belongs to the Father',
        'Filiation belongs to the Son',
        '',
        'Procession belongs to the Spirit',
      ][selected] + ' alone.'
    )
  if (id === 'image')
    return `${v ? 'Several outlines are compared' : 'One outline appears'} with the moving apex at ${n} percent.`
  if (id === 'universal') {
    const { left, right } = triangle(n),
      a = Math.round((left * 180) / Math.PI),
      b = Math.round((right * 180) / Math.PI)
    return `${v ? 'The parallel shows that the' : 'The'} angles ${a}, ${180 - a - b} and ${b} degrees sum to 180 degrees.`
  }
  if (id === 'word' || id === 'love') return describeSpeech(id, v, mode)
  if (id === 'bell') return workshopResult(mode) + '.'
  if (id === 'path') return pathScenes[v] + '.'
  if (id === 'act') return actStages[v][stage(n)] + ', at ' + n + ' percent of the illustration.'
  if (id === 'being')
    return (
      (v === 2
        ? 'One circle shows the identity of essence and existence'
        : mode
          ? 'Existence is received by this creature'
          : 'The definition alone leaves existence open') + '.'
    )
  if (id === 'analogy')
    return (
      (mode === 0
        ? 'The diagram treats both uses as identical'
        : mode === 1
          ? 'The diagram breaks the link between the two uses'
          : [
              'The friend receives goodness while God is good by essence',
              'Knowledge carries over and eyes do not',
              'The body has health and medicine promotes it',
            ][v]) + '.'
    )
  if (id === 'ways') return wayState(v, n, mode) + '.'
  return pictures[id][v] + '.'
}
export function key(drawing) {
  const labels = { origin: 'Origin', knowledge: 'Knowledge', causal: 'Causation', divine: 'Divine' }
  const samples = Object.entries(labels)
    .filter(
      ([name]) =>
        drawing.includes('class="' + name + '"') || drawing.includes('class="trace ' + name + ' '),
    )
    .map(([name, label]) => `<span class="sample ${name}">${label}</span>`)
    .join('')
  return `<div class="drawing-key"><span>${drawing.includes('data-duration="eternity"') ? 'Eternity · Aquinas’s analogy' : 'Illustrative model'}</span>${samples}</div>`
}
