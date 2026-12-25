import { stamp, path, strand } from './strands.js'
import { cutout, ink } from './art.js'
import {
  svg,
  circle,
  line,
  text,
  sun,
  star,
  repeat,
  causal,
  barb,
  point,
  pulse,
} from './drawing.js'
import { options, switches } from './trial.js'

const f = (x) => Number(x.toFixed(1))
const lines = (x, y, rows, size, attrs = '') =>
  rows.map((row, i) => text(x, y + i * (size + 7), row, size, attrs)).join('')
// Light that thins out instead of ending at an edge.
const glow = (x, y, r, color, strength = 0.5) =>
  `<radialGradient id="glow"><stop stop-color="${color}" stop-opacity="${strength}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>` +
  `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#glow)" stroke="none"/>`
const cross = (x, y, r = 16) =>
  line(
    `M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}`,
    'class="refused"',
  )

/* Being. Take existence away and see whether anything is left. */
const jelly = (name, x) =>
  cutout(
    name,
    x,
    254,
    () =>
      `<g transform="translate(${x} 232)">` +
      line(
        'M-78 0Q-74 -104 0 -106Q74 -104 78 0Q58 -16 39 0Q20 -16 0 0Q-20 -16 -39 0Q-58 -16 -78 0Z',
        'class="skin"',
      ) +
      repeat(5, (i) => {
        const at = -52 + i * 26
        return line(`M${at} 4Q${at - 20} 48 ${at + 4} 86T${at - 4} 156`, 'opacity=".8"')
      }) +
      '</g>',
  )
const lit = (x, y, r) => `<g class="lit">${glow(x, y, r, '#fff5dc', 0.5)}</g>`
export const being = {
  most: [2, 1, 1],
  draw(v, n, mode) {
    if (v === 0) {
      const told = mode > 0
      return svg(
        (told ? lit(152, 232, 152) : '') +
          `<g ${told ? 'class="is"' : ''}>${jelly('jelly-first', 152)}</g>` +
          `<g ${told ? 'class="is-not"' : ''}>${jelly('jelly-second', 448)}</g>` +
          text(152, 82, 'The first', 25) +
          text(448, 82, 'The second', 25) +
          lines(152, 452, ['It can turn back', 'into an infant and', 'grow up again.'], 25) +
          lines(448, 452, ['It rings like a', 'glass bell when it', 'is frightened.'], 25) +
          (told ? text(152, 568, 'It is', 27) + text(448, 568, 'It is not', 27) : ''),
      )
    }
    if (v === 1)
      return svg(
        (mode ? '' : lit(300, 290, 270)) +
          circle(300, 290, 158, mode ? 'stroke-dasharray="3 9"' : 'stroke-width="2"') +
          `<g opacity="${mode ? 0.3 : 1}"><svg x="165" y="150" width="270" height="270" viewBox="0 0 154 154" overflow="hidden">${cutout('angel', 77, 77, () => star(77, 77, 40))}</svg></g>` +
          text(300, 494, 'A mind with no matter', 26) +
          text(300, 552, mode ? 'What it is' : 'What it is, and that it is', 26),
      )
    return svg(
      mode
        ? ''
        : `<g class="divine">${glow(300, 300, 290, '#ffda87', 0.6)}${sun(300, 300, 190)}</g>`,
    )
  },
  controls: (v, mode) =>
    v === 0
      ? options('Which one exists?', ['The first', 'The second'], mode, { size: 3, from: 1 })
      : switches('Take away', ['Existence'], mode),
  result(v, n, mode) {
    if (v === 0)
      return [
        'You can tell what each one is. Can you tell which one is?',
        'It is. This is <i>Turritopsis dohrnii</i>. We made the other one up. If you knew, you did not learn it from the description.',
        'We made that one up. The first is <i>Turritopsis dohrnii</i>. Neither description could have told you.',
      ][mode]
    if (v === 1)
      return mode
        ? 'The idea is still all there. So existing was no part of what it is. Even an angel has to be given that.'
        : 'It has no body to lose. Now take its existence away.'
    return mode
      ? 'Nothing is left, not even an outline. With the others you took one thing and kept another. Here there was only one thing to take.'
      : 'Try the same thing here.'
  },
}

/* Analogy. One word, tried against different measures. */
const goodThings = ['Knife', 'Song', 'Friend', 'God']
const reasons = ['It is sharp', 'It is in tune', 'It is loyal']
const glyphs = [
  () =>
    cutout(
      'knife',
      300,
      290,
      () =>
        line('M196 330L372 214Q392 262 330 300L222 368Z', 'fill="#20364d" stroke-width="3"') +
        line('M196 330L222 368L176 398Q152 392 158 356Z', 'fill="#5a4031" stroke-width="3"'),
    ),
  () =>
    cutout(
      'lute',
      300,
      290,
      () =>
        repeat(5, (i) => line(`M165 ${238 + i * 26}H435`, 'opacity=".45"')) +
        [
          [205, 330],
          [272, 291],
          [338, 304],
          [402, 252],
        ]
          .map(
            ([x, y]) =>
              `<ellipse cx="${x}" cy="${y}" rx="15" ry="11" fill="currentColor"/>` +
              line(`M${x + 14} ${y}V${y - 70}`, 'stroke-width="3"'),
          )
          .join(''),
    ),
  () =>
    cutout('friend', 300, 290, () => star(300, 290, 30), {
      scale: 1.65,
    }),
  () => `<g class="divine">${glow(300, 290, 250, '#ffda87', 0.45)}${sun(300, 290, 200)}</g>`,
]
const sights = [
  [96, 262],
  [170, 168],
  [262, 118],
  [356, 116],
  [448, 164],
  [516, 256],
  [196, 292],
  [308, 232],
  [424, 288],
]
// Three things lie in shadow and three behind a wall. Attention falls on one.
const shaded = [4, 5, 8]
const screened = [1, 2, 7]
export function seen(mask) {
  const reach = sights
    .map((_, i) => i)
    .filter((i) => (mask & 1 || !shaded.includes(i)) && (mask & 2 || !screened.includes(i)))
  return { reach, held: mask & 4 ? reach : [6] }
}
const healthy = [
  ['body', 300, 268, 'Body'],
  ['remedy', 116, 268, 'Medicine'],
  ['cheek', 484, 268, 'Complexion'],
]
export const analogy = {
  most: [11, 7, 3],
  draw(v, n, mode) {
    if (v === 0) {
      const thing = mode % 4
      const fits = thing === Math.floor(mode / 4)
      return svg(
        glyphs[thing]() +
          (thing === 3
            ? circle(300, 290, 112, 'stroke="#081324" stroke-width="16"') +
              circle(300, 290, 112, 'class="measure" style="stroke-width:6px"')
            : circle(300, 290, 190, `class="measure ${fits ? 'fits' : ''}"`)) +
          text(
            300,
            62,
            `A good ${['knife', 'song', 'friend', 'God'][thing]}`.replace(
              'A good God',
              'God is good',
            ),
            32,
          ) +
          text(
            300,
            548,
            `because ${thing === 3 ? 'he' : 'it'} ${reasons[Math.floor(mode / 4)].slice(3)}`.replace(
              'it is loyal',
              thing === 2 ? 'they are loyal' : 'it is loyal',
            ),
            28,
          ) +
          (fits || thing === 3 ? '' : cross(300, 500)),
      )
    }
    if (v === 1) {
      const { reach, held } = seen(mode)
      return svg(
        (mode & 1
          ? ''
          : `<g class="shadow">${cutout('sky', 485, 203, () => line('M380 60H590V340H380Z', 'class="shade"'))}</g>`) +
          (mode & 2
            ? ''
            : cutout(
                'screen-wall',
                240,
                226,
                () => line('M128 214Q240 176 352 268', 'stroke-width="9" class="wall"'),
                { rotate: 10, opacity: 0.75 },
              )) +
          sights
            .map(([x, y], i) => {
              const full = held.includes(i)
              return `<g opacity="${full ? 1 : reach.includes(i) ? 0.5 : 0.13}" ${full ? 'class="found"' : ''}>${circle(x, y, 25, full ? 'fill="currentColor" fill-opacity=".2"' : '')}${star(x, y, full ? 15 : 9)}</g>`
            })
            .join('') +
          (mode & 2 && mode & 1
            ? ''
            : mode & 1
              ? circle(300, 462, 12, 'fill="currentColor"')
              : cutout('eye', 300, 462, () => circle(300, 462, 34, 'stroke-width="3"'))) +
          (mode & 4 ? '' : line('M284 430L208 320', 'stroke-dasharray="4 8"')) +
          text(300, 566, `${held.length} of 9 seen`, 28),
      )
    }
    const alive = (i) => mode !== 3 && (i === 0 || mode !== i)
    return svg(
      (alive(1) ? causal('M178 268H226') + barb(226, 268, 0, 'causal') : '') +
        (alive(2) ? pulse('M374 268H420') : '') +
        healthy
          .map(([name, x, y, label], i) => {
            const taken = i === 0 ? mode === 3 : mode === i
            const cheek = () =>
              circle(x, y, 52, 'stroke-width="2"') +
              circle(x - 22, y + 12, 10, 'class="blush"') +
              circle(x + 22, y + 12, 10, 'class="blush"') +
              line(
                `M${x - 17} ${y + 29}Q${x} ${y + 42} ${x + 17} ${y + 29}M${x - 20} ${y - 14}h8M${x + 12} ${y - 14}h8`,
                'stroke-width="3"',
              )
            return (
              `<g opacity="${taken ? 0 : alive(i) ? 1 : 0.32}">${i === 2 ? cutout('complexion', x, y, cheek) : cutout(name, x, y, () => circle(x, y, 50), { scale: i ? 0.95 : 1.6 })}</g>` +
              text(x, 416, taken ? 'gone' : label, 25, taken ? 'opacity=".5"' : '') +
              (taken
                ? ''
                : text(
                    x,
                    456,
                    alive(i) ? 'healthy' : 'healthy?',
                    24,
                    alive(i) ? 'class="fit"' : 'class="lost"',
                  ))
            )
          })
          .join(''),
    )
  },
  controls(v, mode) {
    if (v === 0)
      return (
        options('Call it good', goodThings, mode) +
        options('Your reason', reasons, mode, { size: 3, step: 4 })
      )
    if (v === 1)
      return switches(
        'Take away',
        ['Eyes that need light', 'One place to stand', 'One thing at a time'],
        mode,
      )
    return options('Take one away', ['Nothing', 'Medicine', 'Complexion', 'Body'], mode)
  },
  result(v, n, mode) {
    if (v === 0) {
      const thing = mode % 4
      const reason = Math.floor(mode / 4)
      if (thing === 3)
        return (
          (reason === 2 ? 'God is faithful, but not good for having met a standard. ' : '') +
          'No measure goes around him. The others are good by reaching something. God is good by being what he is.'
        )
      if (thing === reason)
        return 'That is what good means here. Now give the same reason for something else.'
      return `“Good” still suits a ${goodThings[thing].toLowerCase()}, but not for this reason. The word stays and its measure changes.`
    }
    if (v === 1)
      return mode === 7
        ? 'Nothing is hidden, and there is no eye anywhere. You did not weaken seeing. You took away what held it back.'
        : mode
          ? 'Did seeing get worse? Take away another.'
          : 'This is how we see. Would seeing get worse without these?'
    return [
      'Three healthy things. Which one could the other two not do without?',
      'The body can be healthy without medicine. The word still holds.',
      'A pale body can be healthy. The word still holds.',
      'Now “healthy” means nothing in medicine or a complexion. They were only ever healthy because of the body.',
    ][mode]
  },
}

/* The Five Ways. */
export const wayLinks = (n) => 1 + Math.round(n / 25)
// Three things that come and go, each at its own pace.
const lives = [
  { pace: 19, gap: 7, start: 12 },
  { pace: 27, gap: 10, start: 20 },
  { pace: 37, gap: 12, start: 12 },
]
export const present = (i, t) => (t + lives[i].start) % lives[i].pace >= lives[i].gap
export const emptied = Array.from({ length: 101 }, (_, t) => t).find((t) =>
  lives.every((_, i) => !present(i, t)),
)
function staffs(n, held) {
  const count = wayLinks(n)
  const step = 250 / count
  const scale = (step - 9) / 230
  const hand = () => circle(260, 115, 30, held ? 'fill="#fcab86"' : 'stroke-dasharray="4 4"')
  return svg(
    `<g ${held ? 'class="pushed"' : ''}>` +
      (held ? cutout('hand', 260, 115, hand) : hand()) +
      cutout('stone', 260, 455, () => circle(260, 455, 29, held ? 'fill="#9cded3"' : ''), {
        opacity: held ? 1 : 0.36,
      }) +
      repeat(count, (j) => {
        const y = 153 + j * step
        return cutout(
          'staff',
          260,
          y + step / 2,
          () =>
            `<rect x="242" y="${f(y + 4)}" width="36" height="${f(step - 8)}" rx="9" fill="${held ? '#a55f46' : '#344053'}"/>`,
          { scale, scaleX: Math.max(scale, 0.8), opacity: held ? 1 : 0.48 },
        )
      }) +
      '</g>' +
      repeat(count, (j) => {
        const y = f(153 + j * step)
        const stop = f(y + step - 4)
        return (
          (held
            ? causal(`M177 ${y}V${stop}`) + barb(177, stop, 90, 'causal')
            : line(`M177 ${y}V${stop}`, 'stroke-dasharray="5 7"')) +
          text(392, f(y + step / 2 + 8), 'Staff ' + (j + 1), 23)
        )
      }) +
      text(412, 119, held ? 'A hand' : 'No hand', 28) +
      text(300, 550, held ? 'The stone moves' : 'The stone is still', 26),
  )
}
function series(mask) {
  const [hand, elder] = [!(mask & 1), !(mask & 2)]
  const arrow = (x, y, on) =>
    on
      ? causal(`M${x} ${y}h44`) + barb(x + 44, y, 0, 'causal')
      : line(`M${x} ${y}h44`, 'stroke-dasharray="4 7" opacity=".5"')
  const person = (x, on, label) =>
    (on
      ? cutout(
          label.toLowerCase(),
          x,
          label === 'Child' ? 420 : 404,
          () => circle(x, 404, 40, 'stroke-width="3"'),
          { scale: 0.95 },
        )
      : circle(x, 404, 40, 'stroke-dasharray="3 8" opacity=".5"')) +
    text(x, 520, label, 23, on ? '' : 'opacity=".5"')
  return svg(
    text(300, 46, 'Pressing a seal', 26) +
      (hand
        ? cutout('hand', 130, 150, () => circle(116, 140, 36))
        : circle(116, 140, 36, 'stroke-dasharray="3 8" opacity=".5"')) +
      `<g opacity="${hand ? 1 : 0.4}">${cutout('tool', 300, 140, () => line('M300 90V190', 'stroke-width="9"'), { scale: 0.52, scaleX: 0.7 })}</g>` +
      (hand
        ? cutout('wax', 484, 140, () => star(484, 140, 34), { scale: 1.1 })
        : circle(484, 140, 42, 'stroke-width="2"')) +
      arrow(188, 140, hand) +
      arrow(364, 140, hand) +
      text(116, 228, 'Hand', 23, hand ? '' : 'opacity=".5"') +
      text(300, 228, 'Tool', 23) +
      text(484, 228, hand ? 'A mark' : 'No mark', 23) +
      line('M60 268H540', 'opacity=".25"') +
      text(300, 304, 'Having children', 26) +
      person(116, elder, 'Grandparent') +
      person(300, true, 'Parent') +
      person(484, true, 'Child') +
      arrow(188, 404, elder) +
      arrow(364, 404, true),
  )
}
function gaps(t, anchored) {
  const x = (u) => f(70 + u * 4.6)
  const colors = ['#99e5d3', '#9dd9ff', '#ffa988']
  const bar = (x, y, width, color) =>
    ink(
      'chalk',
      () => `<g color="${color}">${stamp('chalk', x + width / 2, y + 21, width, 42)}</g>`,
      () =>
        `<rect x="${x}" y="${y}" width="${width}" height="42" rx="5" fill="${color}" stroke="none"/>`,
    )
  const visible = (i, u) => present(i, u) && (anchored || u < emptied)
  const run = (i) => {
    let bars = ''
    let from = null
    for (let u = 0; u <= t + 1; u++) {
      const on = u <= t && visible(i, u)
      if (on && from === null) from = u
      if (!on && from !== null) {
        bars += bar(
          x(from),
          118 + i * 84,
          f(Math.max(3, x(u) - x(from) - (u > t ? 4.6 : 0))),
          colors[i],
        )
        from = null
      }
    }
    const lit = visible(i, t)
    return (
      cutout(lit ? 'lamp-lit' : 'lamp-out', 34, 165 + i * 84, () => '', {
        opacity: lit ? 1 : 0.57,
      }) +
      line(`M70 ${139 + i * 84}H530`, 'opacity=".25" stroke-dasharray="2 8"') +
      bars
    )
  }
  return svg(
    text(300, 66, 'Three things that come and go', 26) +
      repeat(3, run) +
      (anchored
        ? `<g class="divine">${bar(70, 370, f(Math.max(4, t * 4.6)), 'currentColor')}</g>` +
          text(300, 446, 'One that cannot fail to be', 24)
        : t >= emptied
          ? text(300, 416, 'Nothing', 34)
          : '') +
      (t >= emptied
        ? line(
            `M${x(emptied)} 94V${anchored ? 418 : 352}`,
            'stroke-width="2" stroke-dasharray="5 6"',
          )
        : '') +
      line(`M${x(t)} 94V492`, 'stroke-width="3" class="fit"') +
      text(Math.min(500, Math.max(100, x(t))), 526, 'Now', 23),
  )
}
const heights = [150, 215, 285]
function degrees(mode) {
  const warm = mode & 2
  const removed = mode & 1
  const trunk = (x, h) =>
    cutout(
      'poplar',
      x,
      470,
      () =>
        line(`M${x} 470V${470 - h}`, 'stroke-width="7" stroke="#b48a63"') +
        `<ellipse cx="${x}" cy="${470 - h}" rx="${f(34 + h / 9)}" ry="${f(h / 2.6)}" fill="#1c5d50" stroke="#9ee1c0" stroke-width="2"/>`,
      { scale: h / 226 },
    )
  if (!warm)
    return svg(
      line('M40 470H560', 'stroke-width="2"') +
        trunk(110, heights[0]) +
        trunk(272, heights[1]) +
        (removed
          ? line('M414 470H484', 'stroke-width="7" stroke="#b48a63"')
          : trunk(440, heights[2])) +
        text(300, 548, removed ? 'As tall as they were' : 'Tall, taller, tallest', 28),
    )
  const flame = cutout('flame', 489, 323, () =>
    line(
      'M470 420Q404 388 440 316Q448 344 466 338Q452 262 502 214Q500 280 532 312Q574 380 512 420Z',
      'fill="#ffa988" fill-opacity=".85" stroke="#ffd9a8" stroke-width="3"',
    ),
  )
  return svg(
    (removed ? '' : glow(410, 340, 190, '#ff9c70', 0.45)) +
      line('M40 432H560', 'stroke-width="2"') +
      [0.25, 0.55, 0.92]
        .map((heat, i) =>
          ink(
            'stone',
            () =>
              `<g color="${removed ? '#a9bfda' : '#ff8d63'}" opacity="${removed ? 0.62 : heat}">${stamp('stone', 92 + i * 128, 398, 113)}</g>`,
            () =>
              `<ellipse cx="${92 + i * 128}" cy="398" rx="46" ry="32" fill="${removed ? '#27364a' : '#ff8d63'}" fill-opacity="${removed ? 1 : heat}" stroke-width="2"/>`,
          ),
        )
        .join('') +
      (removed ? '' : flame) +
      text(300, 548, removed ? 'All cold' : 'Warm, warmer, hottest', 28),
  )
}
function aim(mode) {
  const board = () => repeat(4, (j) => circle(475, 197, 18 + j * 20))
  const target = cutout('target', 475, 197, board)
  const path = 'M160 197H475l-23 -12M475 197l-23 12'
  const outlined = () => line(path, 'stroke="#081324" stroke-width="8"') + causal(path)
  if (mode === 0)
    return svg(
      cutout('archer', 160, 197, () => line('M160 78Q326 195 160 316Z', 'stroke-width="4"')) +
        target +
        cutout('arrow', 317.5, 197, outlined) +
        text(300, 520, 'It hits, time after time', 27),
    )
  if (mode === 1)
    return svg(
      target +
        [
          [70, 150, 24],
          [180, 330, -48],
          [250, 110, 160],
          [330, 400, 80],
          [110, 420, 200],
          [400, 330, -12],
          [300, 250, 118],
        ]
          .map(
            ([x, y, a]) =>
              `<g transform="translate(${x} ${y}) rotate(${a})">${cutout('arrow', 0, 0, () => line('M-46 0H46l-14 -9m14 9l-14 9M-46 0l-11 -9m11 9l-11 9M-34 0l-11 -9m11 9l-11 9', 'stroke-width="3" class="causal"'), { scale: 0.36 })}</g>`,
          )
          .join('') +
        text(300, 520, 'Arrows with no one to aim them', 27),
    )
  return svg(
    [
      [62, 150],
      [96, 262],
      [66, 372],
    ]
      .map(
        ([x, y]) =>
          cutout('acorn', x + 34, y, () => circle(x, y, 17, 'fill="#8d5f48"'), { scale: 0.62 }) +
          causal(`M${x + 42} ${y}Q${220} ${y} 318 ${f(262 + (y - 262) * 0.3)}`) +
          barb(
            318,
            f(262 + (y - 262) * 0.3),
            (Math.atan2((262 - y) * 0.7, 98) * 180) / Math.PI,
            'causal',
          ),
      )
      .join('') +
      cutout(
        'oak',
        446,
        330,
        () =>
          line(
            'M449 348V157Q523 148 457 217M448 184Q377 159 440 228',
            'stroke="#90dcc6" stroke-width="6"',
          ),
        { scale: 0.72 },
      ) +
      text(300, 520, 'Acorn after acorn, an oak', 27),
  )
}
export const ways = {
  most: [1, 3, 1, 3, 2],
  draw: (v, n, mode) =>
    [
      () => staffs(n, mode),
      () => series(mode),
      () => gaps(n, mode),
      () => degrees(mode),
      () => aim(mode),
    ][v](),
  controls: (v, mode) =>
    [
      () => options('The hand', ['Let go', 'Take hold'], mode),
      () => switches('Take the first away', ['The hand', 'The grandparent'], mode),
      () => options('What there is', ['Only these three', 'Add one that cannot fail'], mode),
      () =>
        options('Compare', ['Height', 'Warmth'], mode, { size: 2, step: 2 }) +
        options('The greatest', ['Keep it', 'Take it away'], mode, { size: 2 }),
      () => options('What is aimed', ['Archer', 'No archer', 'Acorns'], mode),
    ][v](),
  result(v, n, mode) {
    if (v === 0) {
      const count = wayLinks(n)
      if (mode)
        return `${count === 1 ? 'One staff passes' : count + ' staffs pass'} on what the hand gives, for as long as it gives it. Let go again.`
      return count === 1
        ? 'One staff and a stone. Nothing moves.'
        : `${count} staffs and still nothing moves. Would a hundred be enough?`
    }
    if (v === 1)
      return [
        'Two chains. Guess what happens to each when its first member goes.',
        'The mark stops at once. A tool only presses while it is being pressed.',
        'The child is still here. The grandparent is not needed now.',
        'The same gap, and opposite results. Aquinas allows that the lower kind might run back for ever. His argument is about the upper kind.',
      ][mode]
    if (v === 2) {
      if (n < emptied)
        return 'Each one is sometimes missing. So far there has always been something.'
      return mode
        ? 'All three were missing at once, but something remained for them to come from again.'
        : 'All three were missing at once. With nothing left to begin from, there would be nothing now.'
    }
    if (v === 3)
      return [
        'Take away the tallest. Do the others shrink?',
        'No. The tallest tree was not making the others tall.',
        'Now take away the hottest. Do the others stay warm?',
        'No. Their warmth was borrowed. Is goodness like height, or like warmth? The argument depends on your answer.',
      ][mode]
    return [
      'An arrow knows nothing about targets, yet it keeps arriving.',
      'Without someone who knows the target, a hit is luck. It will not happen every time.',
      'They keep arriving too, and an acorn knows nothing of oaks. Either no one needs to know, or someone does whom you have not seen.',
    ][mode]
  },
}

/* The soul. The first scene uses the reader's own eye and mind. */
export const sides = (n) => Math.round(3 * 333 ** (n / 100))
function polygon(x, y, r, count) {
  const points = Array.from({ length: count }, (_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / count
    return `${(x + r * Math.cos(a)).toFixed(2)} ${(y + r * Math.sin(a)).toFixed(2)}`
  })
  const d = 'M' + points.join('L') + 'Z'
  const attrs = 'stroke-width="3" fill="currentColor" fill-opacity=".06"'
  if (count <= 48) return strand('wire', d, attrs)
  // At high counts print the wire texture through the exact perimeter.
  // Even 999 and 1000 retain every vertex, with only one tile per polygon.
  const id = 'wire-' + x
  return ink(
    'wire',
    () =>
      `<pattern patternUnits="userSpaceOnUse" id="${id}" width="600" height="600">${stamp('wire', 300, 280, 680, 1650)}</pattern>` +
      path(d, `stroke="url(#${id})" stroke-width="3" fill="none"`),
    () => path(d, attrs),
  )
}
export const powerList = ['Growth', 'Sensation', 'Movement', 'Sense desire', 'Will', 'Intellect']
export function powerStatus(v, i) {
  if (i >= 4) return 'No organ of its own'
  if (v === 1) return 'In root only'
  if (v === 2 && i === 0) return 'No need to grow'
  return 'Uses organs'
}
const seats = [
  [300, 372, 118, 420],
  [300, 142, 116, 136],
  [388, 282, 490, 336],
  [300, 262, 108, 276],
  [0, 0, 482, 200],
  [0, 0, 478, 84],
]
const trials = [
  'There is no body to feed. The power is kept only in its root, the soul.',
  'Seeing takes an eye, and there is none. The power is kept only in its root.',
  'There are no limbs to move. The power is kept only in its root.',
  'Hunger and fear are felt with a body. The power is kept only in its root.',
  'It still wills. Willing never had an organ to lose.',
  'It still understands. That never had an organ to lose, though now there are no sense images to turn to.',
]
const returns = [
  'The organs are back, but there is nothing left to grow. The body is already whole.',
  'It sees again. The eye is back.',
  'It moves again. The limbs are back.',
  'It feels again. The body is back.',
  'It wills, as it did all along.',
  'It understands, as it did all along.',
]
function figure(v, mode) {
  const works = (i) => i >= 4 || (v === 2 && i > 0)
  const picked = mode - 1
  return (
    svg(
      cutout('soul', 300, 300, () => circle(300, 300, 150, 'stroke-dasharray="3 9"'), {
        scale: 1.72,
        opacity: v === 1 ? 0.2 : 0.9,
      }) +
        seats
          .map(([x, y, bx, by], i) =>
            i > 3
              ? ''
              : line(
                  `M${bx} ${by}L${x} ${y}`,
                  picked === i && !works(i)
                    ? 'stroke-dasharray="5 8" class="lost"'
                    : 'opacity=".6"',
                ) + circle(x, y, 6, 'fill="currentColor"'),
          )
          .join('') +
        text(300, 572, v === 1 ? 'The soul without its body' : 'Soul and body again', 26),
    ) +
    seats
      .map(([, , x, y], i) =>
        point(
          x,
          y,
          powerList[i],
          `data-mode="${i + 1}" data-pick="power:${i}"`,
          picked === i,
          'power ' + (picked === i ? (works(i) ? 'works' : 'idle') : ''),
        ),
      )
      .join('')
  )
}
export const powers = {
  most: [0, 6, 6],
  draw(v, n, mode) {
    if (v) return figure(v, mode)
    const k = sides(n)
    const label = (c) => c.toLocaleString('en-US') + ' sides'
    return svg(
      polygon(156, 280, 134, k) +
        polygon(444, 280, 134, k + 1) +
        text(156, 470, label(k), 28) +
        text(444, 470, label(k + 1), 28),
    )
  },
  controls: () => '',
  result(v, n, mode) {
    if (v) {
      if (mode) return (v === 1 ? trials : returns)[mode - 1]
      return v === 1
        ? 'Which of these can still work? Guess, then try each one.'
        : 'The body is back. Try each one again.'
    }
    const k = sides(n)
    if (k < 9) return 'One has a corner more than the other. You can see it.'
    if (k < 40) return 'Can you still see which has more? You would have to count.'
    const even = k % 2 ? k + 1 : k
    return `Your eye sees two circles. You know that only the ${even.toLocaleString('en-US')} has a corner exactly opposite every corner. Which part of you knows it?`
  },
}
