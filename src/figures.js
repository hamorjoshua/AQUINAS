import { cutout } from './studies/art.js'
import { pulse, circle, line } from './studies/drawing.js'
import { plateDrawing } from './studies/plates.js'
const ink = '#bcd1e6',
  red = '#279a8b'
const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
const ring = (x, y, r, fill = 'none', stroke = ink) =>
  circle(x, y, r, `stroke="${stroke}" fill="${fill}"`)
const path = (d, fill = 'none', stroke = ink) => line(d, `fill="${fill}" stroke="${stroke}"`)
const label = (x, y, s) =>
  `<text x="${x}" y="${y}" text-anchor="middle" fill="${ink}" font-family="Sans" font-size="18">${s}</text>`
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
    <image href="./${m === 3 ? 'choirs' : 'heaven'}.avif" x="${-r * (1 + 2 * col)}" y="${-r * (1 + 2 * row)}" width="${2 * r * m}" height="${2 * r * (m === 3 ? 3 : 1)}"/></g></g>`
}
const seal = (x, y, on) => ring(x, y, on ? 10 : 6, on ? red : '#071328') + ring(x, y, 2, ink)
const revolve = (s, duration) =>
  `<g class="revolve" style="animation-duration:${duration}s">${s}</g>`
export const sites = [
  [-159, 0, 'City'],
  [-43, -54, 'Peak'],
  [77, 1, 'Abbey'],
  [177, 30, 'Isle'],
]
function landscape(k, site, from) {
  const [x, y] = sites[site],
    [a, b] = sites[from]
  const second = x > 140 ? x - 47 : x + 47
  return (
    cutout(
      'coast',
      0,
      8,
      () =>
        path('M-214 95L-214 22L-160 -18L-109 12L-46 -55L8 17L65 -23L122 42L214 20V95Z', '#1b3851') +
        path('M-214 95V46Q-90 8 0 38T214 50V95Z', '#11283f') +
        seq(5, (i) =>
          path(
            'M-214 ' + (60 + i * 8) + 'q24 -5 48 0t48 0t48 0t48 0t48 0t48 0t48 0t48 0t44 0',
            'none',
            '#638497',
          ),
        ) +
        path(
          'M-174 30v-38h10v14h10v-23l7 -14 7 14v23h10v-14h10v38Z M29 12v-24l18 -12 9 6v-24l7 -14 7 14v30h12v24Z M115 61q36 -34 72 0Z',
          '#572c30',
        ),
      { scale: 0.74 },
    ) +
    sites
      .map(
        ([u, v, name], i) =>
          `<g data-site="${i}" style="cursor:pointer"><circle cx="${u}" cy="${v}" r="28" fill="transparent" stroke="none"/>${seal(u, v, i === site)}${label(u, 119, name)}</g>`,
      )
      .join('') +
    '<g pointer-events="none">' +
    (k === 3 || k === 4
      ? line(
          `M${a} ${b} Q0 -175 ${x} ${y}`,
          `stroke="${ink}" stroke-width="2" stroke-dasharray="5 6" fill="none"`,
        )
      : '') +
    path(`M${x} ${y}v-36`) +
    portrait(k === 5 ? 7 : 8, x, y - 58, 23) +
    (k === 2 ? portrait(3, second, y - 62, 16) + label(second, y - 38, '×') : '') +
    '</g>'
  )
}
function scene(i, k, site, from) {
  switch (i) {
    case 4:
      return landscape(k, site, from)
    case 8:
      return (
        seq(5, (j) => {
          const r = 42 + 19 * j,
            orbit = `<g transform="rotate(${j * 137})">${cutout('sphere', 0, 0, () => ring(0, 0, r, 'none', k >= 2 ? ink : '#7594b2'), { scale: r / 100, opacity: k >= 2 ? 1 : 0.7 })}${cutout('planet', 0, -r, () => ring(0, -r, k >= 2 ? 8 : 5, ink), { scale: k >= 2 ? 0.38 : 0.27 })}</g>`
          return k ? orbit : revolve(orbit, 12 + j * 6)
        }) +
        cutout('earth', 0, 0, () => ring(0, 0, 26, '#265675'), { scale: 0.34, opacity: 0.53 }) +
        (k === 3
          ? ''
          : cutout('poplar', 0, 22, () => path('M0 18V-10M-12 2L0 -18L12 2Z', '#4e815f'), {
              scale: 0.21,
            })) +
        (k >= 2 ? rays(90, 121, 9) : '')
      )
    case 9:
      return (
        (k ? pulse('M-109 67L0 -76') : '') +
        (k === 3 ? pulse('M0 -76L109 67M0 -76V82') + portrait(8, 0, 86, 27) : '') +
        portrait(1, 0, -76, 43) +
        portrait(7, -109, 67, 44) +
        `<g opacity="${k === 2 ? 0.25 : 1}">${portrait(5, 109, 67, 44)}</g>` +
        seal(-54, -5, k > 0)
      )
    case 10:
      return (
        path('M0 -60Q0 0 -115 56', 'none', k > 1 ? '#485368' : ink) +
        path('M0 -60Q0 0 115 56', 'none', k === 1 ? '#485368' : '#ec7f58') +
        portrait(0, 0, -71, 45) +
        portrait(9, -115, 57, 38) +
        cutout('narcissus', 115, 46, () => ring(115, 57, 38, '#571f27'), { scale: 0.34 }) +
        label(115, 94, k === 3 ? 'Fixed' : 'Self') +
        label(-115, 119, 'Grace') +
        label(115, 119, 'Pride') +
        seal(k === 0 ? 0 : k === 1 ? -60 : 60, k ? 24 : -18, k > 0)
      )
  }
}
export function figure(i, k, site, from, n = 75) {
  const shared = plateDrawing(i, k, n)
  if (shared) return shared
  return `<svg color="${ink}" viewBox="-220 -140 440 280" aria-hidden="true">${scene(i, k, site, from)}</svg>`
}
