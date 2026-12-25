import { cutout, ink } from './art.js'
import { stamp } from './strands.js'
import {
  svg,
  circle,
  line,
  text,
  turn,
  star,
  spot,
  point,
  engraving,
  note,
  gild,
  pulse,
  sun,
  repeat,
} from './drawing.js'

function vision(v, n) {
  if (!v)
    return (
      engraving('rose') +
      `<div class="light"></div>` +
      spot(300, 207, 'The vision', 'data-view="1"', 'source') +
      spot(437, 105, 'The choirs', 'data-orders', 'leftward') +
      spot(222, 393, 'The blessed', 'data-chapter="1"', 'leftward')
    )
  if (v === 2)
    return (
      engraving('rose dusk') +
      svg(
        sun(300, 300, 84) +
          gild(300, 300, 223) +
          repeat(6, (i) => turn(i * 60, pulse('M300 285 V120') + star(300, 120, 15))) +
          text(300, 57, 'One act of understanding', 21) +
          text(300, 559, 'What is seen in God is seen together', 19),
      ) +
      point(300, 438, 'Trace all', 'data-replay', false, 'trace-button')
    )
  // Both fields contain the entire symbol. The variable filter acts on
  // the mind's reception. Visible effects are a separate question.
  const mind = (x, value, title) => `<g data-mind="${x}">
    ${cutout('mirror', x, 320, () => circle(x, 320, 115, 'fill="#0b192a" stroke-width="2"'), { scale: 1.37 })}
    <g class="complete" style="filter:blur(${(100 - value) * 0.046}px)">${sun(x, 320, 72)}</g>
    ${text(x, 484, title, 24)}</g>`
  const stars =
    v === 3
      ? repeat(2, (i) =>
          repeat(22, (j) => {
            const angle = (j * Math.PI) / 11
            const x = 155 + 290 * i + 112 * Math.cos(angle),
              y = 320 + 112 * Math.sin(angle)
            return j < known(i ? n : 50) ? star(x, y, 7) : circle(x, y, 5, 'fill="#112137"')
          }),
        )
      : ''
  return (
    engraving('rose dusk') +
    svg(
      text(
        300,
        40,
        v === 4 ? 'Light of glory' : v === 5 ? 'An infinite source' : 'One undivided source',
        24,
      ) +
        sun(300, 120, 56) +
        (v === 4
          ? repeat(2, (j) =>
              repeat(3, (k) =>
                circle(155 + j * 290, 320, 120 + k * 7, 'class="divine" opacity=".65"'),
              ),
            )
          : '') +
        (v === 5
          ? line(
              'M198 120C198 9 402 231 402 120S198 231 198 120Z',
              'class="divine" stroke-width="3"',
            )
          : '') +
        line('M249 138L155 205 M351 138L445 205', 'class="knowledge"') +
        mind(155, 50, 'First mind') +
        mind(445, v === 1 ? n : 50, 'Second mind') +
        stars +
        text(
          300,
          551,
          v === 3
            ? 'Hollow stars remain unknown'
            : v === 5
              ? 'Neither mind exhausts the source'
              : v === 4
                ? 'Both intellects are strengthened'
                : 'Both behold the whole',
          23,
        ),
    )
  )
}
export const known = (value) => 2 + Math.round(value * 0.15)

function friends(v) {
  const solo = v === 1 || v === 3
  return (
    engraving('reunion' + (solo ? ' veiled' : '')) +
    svg(
      sun(300, 53, 41) +
        pulse('M300 55 Q155 51 204 189') +
        star(204, 189, 9) +
        (solo
          ? text(427, 206, v === 1 ? 'Alone with God' : 'A painful absence', 19)
          : pulse('M300 55 Q445 51 396 189') +
            star(396, 189, 9) +
            pulse('M195 276 Q300 416 402 276') +
            star(300, 345, 10)) +
        (v === 2
          ? repeat(3, (i) => line(`M127 310 Q300 ${590 + i * 75} 473 310`, 'opacity=".82"'))
          : ''),
    ) +
    (v === 2
      ? note('Sister · Teacher · Friend')
      : point(
          305,
          453,
          solo ? 'Imagine both blessed' : 'Imagine being alone',
          `data-view="${solo ? 0 : 1}"`,
        ))
  )
}

function prayer(v) {
  return (
    engraving('village') +
    svg(
      sun(298, 115, 49) +
        text(298, 52, 'The Word', 21) +
        (v === 2
          ? line(
              'M467 471 Q509 242 298 115 M298 115 Q140 106 113 241',
              'opacity=".32" stroke-dasharray="4 7"',
            )
          : pulse('M467 471 Q509 242 298 115 Q140 106 113 241')) +
        star(467, 471, 11) +
        circle(113, 250, 50) +
        circle(113, 250, 55) +
        text(113, 335, 'The saint', 21) +
        (v === 0
          ? repeat(4, (i) =>
              line(
                `M${437 - i * 11} 471 a${30 + i * 11} ${30 + i * 11} 0 0 1 ${60 + i * 22} 0`,
                'class="wave"',
              ),
            )
          : '') +
        text(295, 292, ['Spoken prayer', 'Silent prayer', 'No assured disclosure'][v], 17),
    ) +
    `<div class="saint"></div>` +
    spot(
      467,
      471,
      v === 2 ? 'Ask for help' : 'At the window',
      v === 2 ? 'data-view="1"' : 'data-replay',
      'leftward',
    )
  )
}

function body(v, n) {
  if (!v)
    return (
      engraving('risen ghost') +
      svg(gild(300, 280, 208) + sun(300, 280, 69) + text(300, 526, 'The soul awaits the body', 21))
    )
  if (v === 5) return engraving('risen') + note('The same body lives again')
  if (v === 6)
    return (
      engraving('risen dusk') +
      svg(
        circle(300, 297, 145) +
          text(300, 268, 'Hunger ceases', 27) +
          line('M222 300H378') +
          text(300, 333, 'The organs remain', 25),
      )
    )
  if (v > 2)
    return (
      engraving('valley dusk') +
      svg(
        line('M89 360 Q300 160 511 360', 'stroke-dasharray="4 6"') +
          circle(89, 360, 16) +
          circle(511, 360, 16) +
          (v === 4
            ? cutout(
                'wall',
                300,
                280,
                () =>
                  repeat(10, (i) =>
                    repeat(
                      3,
                      (j) =>
                        `<rect x="${256 + j * 30 + (i % 2) * 9}" y="${155 + i * 25}" width="28" height="23" fill="#2e3547"/>`,
                    ),
                  ),
                { scale: 1.85, scaleX: 1.06 },
              )
            : ''),
      ) +
      `<div class="traveler ${v === 4 ? 'barrier' : ''}"></div>` +
      point(300, 482, v === 4 ? 'Try the wall' : 'Cross the valley', 'data-cross') +
      `<output class="travel-note" aria-live="polite"></output>`
    )
  return (
    `<div style="--shine:${v === 2 ? n / 100 : 1}">${engraving('risen embodied')}</div>` +
    (v === 1
      ? spot(137, 213, 'Touch', 'data-touch', 'leftward') +
        svg(circle(137, 213, 72, 'class="touch-ring"'))
      : '') +
    spot(369, 86, 'Radiance', 'data-view="2"') +
    spot(311, 519, 'Agility', 'data-view="3"')
  )
}

export const acts = ['Attend', 'Understand', 'Disclose', 'Illuminate', 'Attend again']
export const moments = ['Dawn', 'Morning', 'Noon', 'Evening', 'Dusk']
export const phase = (n) => Math.min(4, Math.floor(n / 20))

// The three strips share a control, but time alone has a changing subject.
// Keeping eternity independent of n makes the contrast testable.
export function eternity() {
  return `<g data-duration="eternity" class="divine">${cutout('wheel', 420, 491, () => circle(420, 491, 86) + repeat(24, (j) => turn(j * 15, line('M420 491V405') + circle(420, 405, 3, 'fill="currentColor"'), 420, 491)), { scale: 0.435 })}
    ${sun(420, 491, 29)}</g>`
}
function time(v, n) {
  const p = phase(n)
  const band = (j) =>
    ink(
      'thread',
      () =>
        `<g color="${v === j ? '#87dccb' : '#36485d'}">${stamp('thread', 300, 9 + j * 193, 580, 5)}${stamp('thread', 300, 192 + j * 193, 580, 5)}</g>`,
      () =>
        `<rect x="4" y="${9 + j * 193}" width="592" height="183" rx="19" fill="#0f2135" fill-opacity="${v === j ? 0.94 : 0.48}" stroke="${v === j ? '#87dccb' : '#36485d'}"/>`,
    )
  const trail = () =>
    repeat(11, (i) => {
      const x = 235 + 30 * i
      return circle(
        x,
        100,
        5,
        i * 10 <= n
          ? `fill="currentColor" opacity="${Math.max(0.1, 1 - (n - i * 10) / 47)}"`
          : 'opacity=".2"',
      )
    })
  return (
    svg(
      band(0) +
        band(1) +
        band(2) +
        text(104, 85, 'Time', 30) +
        text(104, 126, moments[p], 23) +
        cutout(
          'candle-' + (p + 1),
          420,
          172,
          () => line('M235 100H535', 'opacity=".4"') + trail() + star(235 + 3 * n, 100, 18),
          { scale: 1.38 },
        ) +
        text(104, 275, 'Aevum', 30) +
        text(104, 314, acts[p], 23) +
        circle(420, 292, 74) +
        circle(420, 292, 46) +
        repeat(5, (i) =>
          turn(
            72 * i,
            circle(420, 218, 8, i === p ? 'fill="#8de2d0"' : 'fill="#172e43"'),
            420,
            292,
          ),
        ) +
        turn(n * 2.88, star(420, 218, 13), 420, 292) +
        text(104, 476, 'Eternity', 30) +
        text(104, 516, 'All at once', 23) +
        eternity(),
    ) + '<div class="angel-seal stable"></div>'
  )
}
function world(v, n) {
  return (
    engraving('valley') +
    `<div class="reveal" style="clip-path:inset(0 ${100 - n}% 0 0)">${engraving('novum')}</div>
  <div class="divide" style="left:${n}%"></div>` +
    (n > 70
      ? note('Renewed earth · The elements shine')
      : n < 30
        ? note('Present earth · Life and decay')
        : note('Renewed earth   ◂    ▸   Present earth'))
  )
}
export const heaven = { vision, friends, prayer, body, time, world }
