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

export const ranges = {
  vision: ['Light received by the second mind', 'Less', 'More'],
  time: ['Move through the day', 'Dawn', 'Dusk'],
  body: ['Bodily radiance', 'Veiled', 'Bright'],
  world: ['Compare the worlds', 'Present', 'Renewed'],
}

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
  const dots = (x, y, r) =>
    repeat(52, (i) => {
      const a = i * 2.4,
        d = 11 + Math.sqrt(i / 52) * 85
      return circle(
        x + d * Math.cos(a),
        y + d * Math.sin(a),
        i % 5 ? 2 : 3,
        d < r ? 'class="spark" fill="currentColor"' : 'opacity=".3"',
      )
    })
  const mind = (x, r, name) => `
    <path d="M300 127L${x - r} 380 Q${x} ${380 + r} ${x + r} 380Z" fill="url(#beam)" stroke-opacity=".55"/>
    ${circle(x, 380, 102, 'stroke-dasharray="2 5"')}${circle(x, 380, r, 'fill="#efd693" fill-opacity=".09"')}
    ${dots(x, 380, r)}${star(x, 380, 9)}${text(x, 522, name, 20)}`
  return (
    engraving('rose dusk') +
    svg(`
    <defs><linearGradient id="beam" x2="0" y2="1"><stop stop-color="#ffe7ae" stop-opacity=".65"/><stop offset="1" stop-color="#eba838" stop-opacity=".08"/></linearGradient></defs>
    ${text(300, 43, 'One undivided source', 22)}${sun(300, 127, 68)}
    ${mind(161, 53, 'First mind')}${mind(439, 22 + 0.65 * n, 'Second mind')}
    ${text(300, 571, v === 3 ? 'Hollow stars remain unknown' : 'Stars represent things known in God', 17)}
  `)
  )
}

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
  if (v > 2)
    return (
      engraving('valley dusk') +
      svg(
        line('M89 360 Q300 160 511 360', 'stroke-dasharray="4 6"') +
          circle(89, 360, 16) +
          circle(511, 360, 16) +
          (v === 4
            ? repeat(10, (i) =>
                repeat(
                  3,
                  (j) =>
                    `<rect x="${256 + j * 30 + (i % 2) * 9}" y="${155 + i * 25}" width="28" height="23" fill="#2e3547"/>`,
                ),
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

function time(v, n) {
  const theta = n * 3.6
  const hours = ['Dawn', 'Morning', 'Noon', 'Evening', 'Dusk']
  const idx = Math.min(4, Math.floor(n / 20))
  const tasks = ['Attend', 'Understand', 'Disclose', 'Illuminate', 'Attend again']
  return (
    engraving('valley dusk') +
    svg(
      gild(300, 300, 247) +
        circle(300, 300, 185) +
        circle(300, 300, 132, 'stroke-dasharray="1 4"') +
        repeat(12, (i) => turn(i * 30, star(300, 115, v === 2 ? 12 : 5))) +
        turn(
          theta,
          (v !== 2 ? line('M300 300V115', 'stroke-width="2"') : '') +
            circle(300, 115, 17, 'stroke-width="2"'),
        ) +
        (v === 2 ? repeat(12, (i) => turn(i * 30, line('M300 115V299', 'opacity=".66"'))) : '') +
        circle(300, 300, 109, 'fill="#0b1526"') +
        (v === 1 ? '' : sun(300, 300, v === 2 ? 93 : 61)) +
        text(
          300,
          482,
          v === 1 ? tasks[idx] : v === 2 ? 'All at once' : hours[idx],
          25,
          'class="dial-label"',
        ),
    ) +
    (v === 1 ? '<div class="angel-seal"></div>' : '')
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
