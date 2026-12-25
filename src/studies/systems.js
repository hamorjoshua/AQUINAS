import { cutout } from './art.js'
import { workshop } from './structure.js'
import { svg, circle, text, line, repeat, engraving, point, gild, causal, note } from './drawing.js'
import { relationNames, bearers } from './chapters.js'
import { speechTrial } from './word.js'
import { paradox, between } from './paradox.js'
import { insight } from './insight.js'
import { atLimit, bench, guide, weight } from './instruments.js'
import { options } from './trial.js'

// A mechanical delay can be rewound. Reading the relation from the
// receiving end must never reverse the direction of transmission.
function fork(x, scale, ringing) {
  const body = cutout(
    'tuning-fork',
    x,
    423,
    () => line(`M${x - 20} 136v135q20 40 40 0V136 M${x} 291V423`, 'stroke-width="5"'),
    { scale },
  )
  return `<g data-ringing="${ringing}">${body}</g>`
}
const four = {
  most: [0, 0, 0, 0],
  draw(v, n) {
    const common = v >= 2
    const start = common ? 237 : 186
    const end = common ? 430 : 418
    const front = Math.round(start + (end - start) * Math.min(1, (100 - n) / 67))
    const sounding = n < 100
    const driver = common
      ? fork(94, 0.65, sounding) + fork(221, 0.65, sounding)
      : fork(146, 0.97, sounding)
    const travel = sounding
      ? causal(`M${start} 272H${front}`) + causal(`M${front - 10} 237q20 35 0 70`)
      : ''
    const resonance =
      n < 33
        ? [0, 14].map((delta) => causal(`M${503 + delta + (33 - n)} 238q20 34 0 68`)).join('')
        : ''
    return svg(
      text(300, 65, common ? 'One joint impulse' : 'One impulse', 30) +
        guide(`M${start} 272H${end}`) +
        driver +
        fork(454, common ? 0.65 : 0.97, n <= 33) +
        travel +
        resonance +
        text(152, 474, common ? 'Drive together' : 'Strike', 26) +
        text(454, 474, n <= 33 ? 'Resonance' : 'Silent', 26) +
        text(v % 2 ? 454 : 152, 522, '↑ Read this end', 24),
    )
  },
  controls: () => '',
  result(v, n) {
    const delay =
      n === 100
        ? 'Before the strike, both ends are silent.'
        : n > 33
          ? 'The impulse is still crossing the gap.'
          : 'The receiving fork sounds in response.'
    return (
      delay +
      ' ' +
      [
        'Read from the source.',
        'Read the same event from the other end.',
        'Two drivers give one impulse.',
        'The receiver responds to one joint impulse.',
      ][v]
    )
  },
}

// Compare relations, not bodies. A shared bearer allows the two pointers to
// register at the same coordinate. Opposition imposes a mechanical stop.
const pairs = [
  [
    [0, 1],
    [2, 3],
  ],
  [
    [0, 2],
    [1, 2],
  ],
]
export function gauge(v, mode, n) {
  const [a, b] = pairs[v][mode]
  const shared = bearers[a].find((name) => bearers[b].includes(name))
  const gap = Math.max(shared ? 0 : 62, n >= 95 ? 0 : 162 * (1 - n / 100))
  return { a, b, shared, gap }
}
const three = {
  most: [1, 1],
  draw(v, n, mode) {
    const { a, b, gap } = gauge(v, mode, n)
    const x = 300 - gap,
      y = 300 + gap
    return svg(
      text(300, 57, relationNames[a], 28) +
        text(300, 563, relationNames[b], 28) +
        bench(185, 0.9) +
        bench(466, 0.9) +
        weight(x, 181, 0.88) +
        weight(y, 462, 0.88) +
        guide(`M${x} 199V335 M${y} 373V304`) +
        circle(x, 335, 9, 'class="gauge-tip"') +
        circle(y, 304, 9, 'class="gauge-tip"') +
        (gap === 0 ? line('M300 304V335', 'stroke-width="4"') : ''),
    )
  },
  controls: (v, mode) =>
    options(
      'Compare two relations',
      v ? ['With paternity', 'With filiation'] : ['Generation', 'Spiration'],
      mode,
    ),
  result(v, n, mode) {
    const { a, b, gap, shared } = gauge(v, mode, n)
    if (gap === 0)
      return `Both belong to the ${shared}. Active spiration can belong to two Persons without being a fourth.`
    if (!shared && gap === 62)
      return `The pointers stop short. ${relationNames[a]} and ${relationNames[b].toLowerCase()} are opposite ends of the same origin.`
    return `Slide ${relationNames[a].toLowerCase()} toward ${relationNames[b].toLowerCase()}. Can one Person bear both?`
  },
}

export const trinityTrials = {
  one: paradox,
  insight,
  word: speechTrial('word'),
  love: speechTrial('love'),
  four,
  three,
  between,
}
export function trinity(id, v, mode = 0, n = 0, stripped = false) {
  return stripped ? atLimit(id, v) : trinityTrials[id].draw(v, n, mode)
}

// Contour in the 600-unit frame, including crown, lip and clapper.
export const bellProfile =
  'M300 99Q284 100 284 118L254 122Q229 137 250 165L250 174Q212 198 210 215C205 281 197 333 150 395Q128 421 122 454Q144 477 287 477Q300 490 313 477Q453 477 475 454Q471 424 448 395C400 334 396 281 389 215Q387 198 349 174L349 165Q371 137 345 122L318 118Q317 100 300 99Z'
const profile = (attrs) =>
  cutout('profile', 299, 291, () => line(bellProfile, attrs), { opacity: 0.85 })
function bell(v, cls = '') {
  return (
    engraving('bell-art ' + cls) +
    svg(
      gild(300, 300, 254) +
        (v
          ? profile('stroke-width="2" class="outline"') +
            line('M300 52 V495 M122 454H475', 'stroke-dasharray="5 6"')
          : ''),
    )
  )
}
export function causes(id, v, mask = 15) {
  if (id === 'bell') return workshop(mask)
  if (id === 'form')
    return v
      ? engraving('bronze') +
          svg(profile('stroke-dasharray="5 6" stroke-width="3"')) +
          note('The metal remains')
      : bell(true) + note('The profile of the casting')
  const labels = {
    matter: ['Bronze', 'Wax'],
    agent: ['Founder', 'No maker'],
    end: ['Worship', 'Warning'],
  }[id]
  const scene = (j) => {
    if (id === 'matter')
      return (
        bell(true, j ? 'wax' : '') +
        (v === j ? svg(repeat(4, (i) => circle(300, 350, 60 + i * 53, 'class="resonance"'))) : '')
      )
    if (id === 'agent')
      return engraving(j ? 'bronze' : 'forge') + (j ? svg(profile('stroke-dasharray="3 5"')) : '')
    return (
      engraving(j ? 'village' : 'church') +
      `<span class="call"></span>` +
      svg(
        causal('M300 176Q129 220 176 359') +
          causal('M300 176Q471 220 424 359') +
          circle(176, 359, 10) +
          circle(424, 359, 10),
      )
    )
  }
  return (
    svg(
      text(
        300,
        97,
        {
          matter: 'One shape · two materials',
          agent: 'A design needs an agent',
          end: 'One bell · two ends',
        }[id],
        26,
      ),
    ) +
    labels
      .map(
        (label, j) =>
          `<div class="pair p${j} ${v === j ? 'chosen' : ''}">${scene(j)}</div>` +
          point(153 + 294 * j, 412, label, `data-view="${j}"`, v === j),
      )
      .join('') +
    (id === 'matter'
      ? point(300, 515, 'Strike the ' + labels[v].toLowerCase() + ' bell', 'data-strike') +
        '<output class="travel-note" aria-live="polite"></output>'
      : note(
          id === 'agent'
            ? v
              ? 'The design remains possible'
              : 'The founder pours the metal'
            : v
              ? 'A warning to the village'
              : 'A summons to worship',
        ))
  )
}
