const gold = '#f4ce83',
  red = '#a14130'
const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
const ring = (x, y, r, fill = 'none', stroke = gold) =>
  `<circle cx="${x}" cy="${y}" r="${r}" stroke="${stroke}" fill="${fill}"/>`
const path = (d, fill = 'none', stroke = gold) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}"/>`
const label = (x, y, s) =>
  `<text x="${x}" y="${y}" text-anchor="middle" fill="${gold}" font-family="Cinzel" font-size="13" letter-spacing="2">${s}</text>`
const rays = (n, r, l) =>
  seq(
    n,
    (i) =>
      `<g transform="rotate(${(360 * i) / n})">${path('M0 -' + r + 'v-' + (i % 5 ? l : l * 1.7))}</g>`,
  )
function portrait(i, x, y, r) {
  const m = i < 9 ? 3 : 2,
    col = i < 9 ? i % 3 : i - 9,
    row = i < 9 ? Math.floor(i / 3) : 0
  return `<g transform="translate(${x} ${y})">${ring(0, 0, r + 4, '#071328')}${ring(0, 0, r)}
    <clipPath id="crop${r}-${x}-${y}"><circle r="${r}"/></clipPath><g clip-path="url(#crop${r}-${x}-${y})" style="mix-blend-mode:screen">
    <image href="./${m === 3 ? 'choirs' : 'heaven'}.webp" x="${-r * (1 + 2 * col)}" y="${-r * (1 + 2 * row)}" width="${2 * r * m}" height="${2 * r * (m === 3 ? 3 : 1)}"/></g></g>`
}
const seal = (x, y, on) =>
  ring(x, y, on ? 10 : 6, on ? red : '#071328') + ring(x, y, 2, gold)
const revolve = (s, duration) =>
  `<g class="revolve" style="animation-duration:${duration}s">${s}</g>`
export const sites = [
  [-147, 30, 'City'],
  [-46, -55, 'Peak'],
  [56, 12, 'Abbey'],
  [151, 61, 'Isle'],
]
function landscape(k, site, from) {
  const [x, y] = sites[site],
    [a, b] = sites[from]
  return (
    path(
      'M-214 95L-214 22L-160 -18L-109 12L-46 -55L8 17L65 -23L122 42L214 20V95Z',
      '#1b3851',
    ) +
    path('M-214 95V46Q-90 8 0 38T214 50V95Z', '#11283f') +
    seq(5, (i) =>
      path(
        'M-214 ' +
          (60 + i * 8) +
          'q24 -5 48 0t48 0t48 0t48 0t48 0t48 0t48 0t48 0t44 0',
        'none',
        '#638497',
      ),
    ) +
    path(
      'M-174 30v-38h10v14h10v-23l7 -14 7 14v23h10v-14h10v38Z M29 12v-24l18 -12 9 6v-24l7 -14 7 14v30h12v24Z M115 61q36 -34 72 0Z',
      '#572c30',
    ) +
    sites
      .map(
        ([u, v, name], i) =>
          `<g data-site="${i}" style="cursor:pointer">${ring(u, v, 22, 'transparent', 'none')}${seal(u, v, i === site)}${label(u, 119, name)}</g>`,
      )
      .join('') +
    (k === 3 || k === 4
      ? `<path stroke="${gold}" stroke-width="2" stroke-dasharray="5 6" fill="none" d="M${a} ${b} Q0 -175 ${x} ${y}"/>`
      : '') +
    path(`M${x} ${y}v-42`) +
    portrait(k === 5 ? 7 : 8, x, y - 65, 23) +
    (k === 2
      ? portrait(3, x + 47, y - 75, 16) + label(x + 47, y - 48, '×')
      : '')
  )
}
function scene(i, k, site, from) {
  switch (i) {
    case 2:
      return (
        ring(0, 0, 122) +
        revolve(rays(60, 110, 7) + path('M0 0L-78 -81'), 45) +
        ring(0, 0, 83) +
        revolve(
          seq(
            6,
            (j) =>
              `<g transform="rotate(${60 * j})">${seal(0, -83, false)}</g>`,
          ),
          24,
        ) +
        portrait(0, 0, -83, 21) +
        portrait(9, 0, 0, 42) +
        ring(0, 0, [126, 88, 51][k], 'none', '#ff7957')
      )
    case 3:
      return (
        rays(60, 101, 9) +
        portrait(k === 3 ? 7 : 0, 0, 0, 91) +
        seq(4, (j) => {
          const x = j % 2 ? 137 : -137,
            y = j < 2 ? -73 : 83
          return (
            path(
              `M${x} ${y}H${x * 0.69}L0 ${[-44, -15, 19, 62][j]}`,
              'none',
              j === k ? '#ff7957' : '#ba9b61',
            ) +
            seal(x, y, j === k) +
            label(x, y - 20, ['Forma', 'Mens', 'Voluntas', 'Corpus'][j])
          )
        })
      )
    case 4:
      return landscape(k, site, from)
    case 5:
      return (
        path(
          'M0 -67L-142 61H-62ZM0 -67L86 61H118Z',
          k === 1 ? '#b56b4144' : '#efbd5d33',
        ) +
        portrait(9, 0, -67, 53) +
        portrait(10, -102, 71, 46) +
        portrait(4, 102, 71, 46) +
        ring(-102, 12, 22) +
        ring(102, 12, 10) +
        seq(k + 1, (j) => ring(0, -67, 61 + 6 * j, 'none', '#ecc16e77'))
      )
    case 6:
      return (
        ring(0, 0, 124) +
        path('M-91 -90H91V90H-91Z') +
        rays(60, 112, 6) +
        path(
          'M-11 -54L-33 -45L-88 -24L-85 -16L-27 -27L-18 8L-29 94L-14 94L0 28L14 94H29L18 8L27 -27L85 -16L88 -24L33 -45L11 -54Z',
          '#97653f',
        ) +
        ring(0, -70, 16, '#c28b53') +
        seq(7, (j) => path(`M-22 ${-36 + j * 5}q22 9 44 0`)) +
        seal(
          ...[
            [0, 6],
            [-84, -21],
            [0, -27],
            [24, 88],
            [0, -93],
            [0, -61],
          ][k],
          true,
        ) +
        label(-153, 4, 'Anima') +
        label(153, 4, 'Corpus')
      )
    case 7:
      return seq(5, (j) => {
        const w = 180 - j * 17,
          y = j * 46 - 84
        return (
          path(
            `M-${w} ${y}q${w} -54 ${2 * w} 0q-${w} 25 -${2 * w} 0Z`,
            j === k ? red : '#182c46',
          ) +
          label(
            0,
            y - 3,
            ['Caelum', 'Purgatorium', 'Patres', 'Pueri', 'Infernum'][j],
          )
        )
      })
    case 8:
      return (
        seq(5, (j) => {
          const r = 42 + 19 * j,
            orbit = `<g transform="rotate(${j * 137})">${ring(0, 0, r, 'none', k >= 2 ? gold : '#a88858')}${ring(0, -r, k >= 2 ? 8 : 5, gold)}</g>`
          return k ? orbit : revolve(orbit, 12 + j * 6)
        }) +
        ring(0, 0, 26, '#265675') +
        (k === 3 ? '' : path('M0 18V-10M-12 2L0 -18L12 2Z', '#4e815f')) +
        (k >= 2 ? rays(90, 121, 9) : '')
      )
    case 9:
      return (
        (k ? path('M-109 67L0 -76L-4 -52L-19 -65L0 -76', gold) : '') +
        (k === 3
          ? path('M0 -76L109 67M0 -76V82') + portrait(8, 0, 86, 27)
          : '') +
        portrait(1, 0, -76, 43) +
        portrait(7, -109, 67, 44) +
        `<g opacity="${k === 2 ? 0.25 : 1}">${portrait(5, 109, 67, 44)}</g>` +
        seal(-54, -5, k > 0)
      )
    case 10:
      return (
        path('M0 -60Q0 0 -115 56', 'none', k > 1 ? '#485368' : gold) +
        path('M0 -60Q0 0 115 56', 'none', k === 1 ? '#485368' : '#ec7f58') +
        portrait(0, 0, -71, 45) +
        portrait(9, -115, 57, 38) +
        ring(115, 57, 38, '#571f27') +
        label(115, 62, k === 3 ? 'Fixed' : 'Self') +
        label(-115, 119, 'Grace') +
        label(115, 119, 'Pride') +
        seal(k === 0 ? 0 : k === 1 ? -60 : 60, k ? 24 : -18, k > 0)
      )
    case 11:
      return (
        rays(90, 111, 8) +
        ring(0, 0, 103) +
        portrait(10, 0, 0, 72) +
        seq(
          9,
          (j) =>
            `<g data-entry="${j}" style="cursor:pointer" transform="rotate(${40 * j})">${seal(0, -103, j === k)}</g>`,
        ) +
        [-1, 1]
          .map((d) =>
            portrait([9, 1, 10, 10, 7, 2, 5, 3, 4][k], d * 163, 0, 32),
          )
          .join('')
      )
  }
}
export function figure(i, k, site, from) {
  return `<svg viewBox="-220 -140 440 280" aria-hidden="true">${scene(i, k, site, from)}</svg>`
}
