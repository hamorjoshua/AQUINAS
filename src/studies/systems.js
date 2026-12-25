import { cutout } from './art.js'
import { workshop } from './structure.js'
import { svg, circle, text, line, repeat, engraving, point, gild, causal, note } from './drawing.js'
import { relationNames, bearers } from './chapters.js'
import { speechTrial } from './word.js'
import { paradox, between } from './paradox.js'
import { insight } from './insight.js'
import { atLimit, caption, guide } from './instruments.js'
import { options } from './trial.js'

// A mechanical delay can be rewound. Reading the relation from the
// receiving end must never reverse the direction of transmission.
function fork(x, scale, ringing) {
  const body = cutout('tuning-fork', 0, 0, () =>
    line('M-20 -287v135q20 40 40 0V-287 M0 -132V-53 M-95 -53h190V0H-95Z', 'stroke-width="5"'),
  )
  return `<g transform="translate(${x} 436) scale(${scale})"><g data-ringing="${ringing}">${body}</g></g>`
}
const four = {
  most: [0, 0, 0, 0],
  draw(v, n) {
    const common = v >= 2
    const scale = common ? 0.76 : 1.14
    const drivers = common ? [89, 254] : [143]
    const receiver = common ? 489 : 451
    const start = drivers.at(-1) + 41 * scale
    const end = receiver - 42 * scale
    const y = 436 - Math.round(212 * scale)
    const front = Math.round(start + (end - start) * Math.min(1, (100 - n) / 67))
    const travel =
      n === 100
        ? ''
        : causal(`M${start} ${y}H${front}`) + causal(`M${front - 9} ${y - 35}q18 35 0 70`)
    const resonance =
      n < 33
        ? [0, 14]
            .map((delta) =>
              causal(`M${receiver + 36 * scale + delta + (33 - n)} ${y - 35}q18 35 0 70`),
            )
            .join('')
        : ''
    return svg(
      guide(`M${start} ${y}H${end}`) +
        drivers.map((x) => fork(x, scale, n < 100)).join('') +
        fork(receiver, scale, n <= 33) +
        travel +
        resonance +
        caption(
          common ? 172 : 143,
          n === 100 ? 'Silent' : common ? 'Joint strike' : 'Strike',
          v % 2 === 0,
        ) +
        caption(receiver, n <= 33 ? 'Resonance' : 'Silent', v % 2 === 1),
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
    const upper = 300 - gap
    const lower = 300 + gap
    // Opposite faces of a single calibrated rail let the tips coincide
    // without passing one carriage through the other.
    const ruler = cutout(
      'gauge',
      300,
      300,
      () =>
        line('M20 270H580V330H20Z', 'stroke-width="3"') +
        repeat(41, (i) => line(`M${60 + 12 * i} 270v${i % 5 ? 13 : 25} M${60 + 12 * i} 330v-13`)),
    )
    const pointer = (x) =>
      cutout('pointer', x, 300, () =>
        line(
          `M${x - 27} 163h54v25h-54Z M${x} 188v25 M${x - 24} 213h48v46h-48Z M${x - 9} 259l9 41 9-41`,
          'stroke-width="4"',
        ),
      )
    return svg(
      ruler +
        pointer(upper) +
        `<g transform="translate(0 600) scale(1 -1)">${pointer(lower)}</g>` +
        (gap === 0 ? circle(300, 300, 8, 'class="gauge-tip"') : '') +
        text(upper, 113, relationNames[a], 30, 'class="plate-caption"') +
        caption(lower, relationNames[b]),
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
