// The whole app is one drawing. A figure is a stack of lines, its image is the
// same lines reflected, and the ring is those lines again, set in a circle.
export const LINES = 90
export const BANDS = 6
export const SPEED = 2.2
export const RING = { inner: 112, outer: 182 }

const TALL = 118
const front = [[0, 50], [2, 61], [6, 70], [12, 77], [20, 82], [28, 84], [34, 84.5], [38, 83], [41, 82.5], [45, 86], [50, 91.5], [53.5, 95.5], [55.5, 95], [57.5, 90], [59.5, 86.5], [62, 87], [64.5, 89.5], [66.5, 88.5], [68, 86], [70, 88], [72, 87], [74.5, 83.5], [78, 84.5], [81.5, 85], [85, 81.5], [88, 74], [91, 65], [95, 60.5], [102, 59], [110, 61], [118, 68]]
const back = [[0, 49], [2, 37], [6, 25], [12, 15], [20, 8], [30, 4], [40, 3.5], [50, 6], [60, 11], [70, 18], [80, 24], [90, 27], [100, 26], [110, 21], [118, 10]]

function along(points, y) {
  let i = 1
  while (i < points.length - 1 && points[i][0] < y) i++
  const [y0, x0] = points[i - 1], [y1, x1] = points[i]
  const t = Math.min(1, Math.max(0, (y - y0) / (y1 - y0)))
  return x0 + (x1 - x0) * t * t * (3 - 2 * t) * .35 + (x1 - x0) * t * .65
}

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const ease = t => { t = clamp(t); return t * t * (3 - 2 * t) }
export const mix = (a, b, t) => a + (b - a) * t

// Distances run back from the glass, so the image needs only a change of sign.
export const PROFILE = Array.from({ length: LINES }, (_, i) => {
  const y = (i + .5) / LINES * TALL
  return { y, front: along(front, y), back: along(back, y) }
})
export const SCALE = 2.15
export const place = y => (y - TALL / 2) * SCALE
export const reach = (x, gap) => gap + (96 - x) * SCALE

// Two equal patterns turning opposite ways. Each alone turns. Together they pulse.
export const wave = (angle, t, one = 1, two = 1) =>
  one * Math.cos(BANDS * angle - SPEED * t) + two * Math.cos(BANDS * angle + SPEED * t)

// One line of a figure as [x1, y1, x2, y2, width1, width2].
// side is -1 for the one who looks and 1 for the image.
export function line(i, side, { gap, whole = 1, weight = 1, join = 0, t = 0, one = 1, two = 1 }) {
  // First each figure curls into a ring of its own. Then the two rings meet.
  // They curl in mirror image, and still make the same ring.
  const row = PROFILE[i], angle = -side * i / LINES * Math.PI * 2 - Math.PI / 2
  const k = ease(join * 3.2 - i / LINES * .6), met = meeting(join)
  const far = mix(mix(row.front, row.back, .36), row.back, whole)
  const figure = [side * reach(row.front, gap), place(row.y), side * reach(far, gap), place(row.y), .75 * weight, mix(1, 2.15, whole) * weight]
  if (!k) return figure
  // Apart, each turns one way. Only together do they pulse.
  const size = mix(.7, 1, met), at = side * 140 * (1 - met)
  const pattern = side < 0 ? wave(angle, t, one, two * met) : wave(angle, t, one * met, two)
  const thick = 4.3 * size * (1 + .44 * pattern)
  const inner = RING.inner * size, outer = RING.outer * size, c = Math.cos(angle), s = Math.sin(angle)
  const ring = [at + inner * c, inner * s, at + outer * c, outer * s, thick * .74, thick * 1.16]
  return figure.map((v, n) => mix(v, ring[n], k))
}

export const meeting = join => ease(join * 2 - 1)

export function strokes(side, state) {
  let d = ''
  for (let i = 0; i < LINES; i++) {
    const [x1, y1, x2, y2, a, b] = line(i, side, state)
    const l = Math.hypot(x2 - x1, y2 - y1) || 1, nx = (y1 - y2) / l / 2, ny = (x2 - x1) / l / 2
    d += `M${(x1 + nx * a).toFixed(1)} ${(y1 + ny * a).toFixed(1)}L${(x2 + nx * b).toFixed(1)} ${(y2 + ny * b).toFixed(1)}L${(x2 - nx * b).toFixed(1)} ${(y2 - ny * b).toFixed(1)}L${(x1 - nx * a).toFixed(1)} ${(y1 - ny * a).toFixed(1)}Z`
  }
  return d
}

// A thing outside the mind, made of lines like everything else.
const half = [[0, 2.5], [13, 3.5], [15, 9], [22, 15], [32, 18], [42, 22], [52, 29], [63, 36], [74, 39], [84, 36], [92, 28], [98, 15], [100, 8]]
export const PEAR = Array.from({ length: 44 }, (_, i) => {
  const y = (i + .5) / 44 * 100, w = along(half, y), bend = y < 15 ? (15 - y) * .5 : 0
  return `M${(bend - w).toFixed(1)} ${(y - 50).toFixed(1)}v1.7L${(bend + w).toFixed(1)} ${(y - 49.5).toFixed(1)}v-.7Z`
}).join('')

// Things that are there because they are loved. Each is one loose line.
export const THINGS = Array.from({ length: 34 }, (_, i) => {
  const a = i * 2.399963, far = 176 + (i * 37 % 34) / 34 * 104, tilt = i * 1.7
  const x = Math.cos(a) * far * 1.02, y = Math.sin(a) * far * .84, l = 9 + i % 4 * 2
  return { far: Math.hypot(x, y), d: `M${(x - Math.cos(tilt) * l).toFixed(1)} ${(y - Math.sin(tilt) * l).toFixed(1)}L${(x + Math.cos(tilt) * l).toFixed(1)} ${(y + Math.sin(tilt) * l).toFixed(1)}` }
})

// The pull. A cord between the two, slack when nothing is known. On the ring
// its ends have met, so it closes and moves with the pulse of both turnings.
export function cord(n, { gap, lag = gap, know = 1, join = 0, t = 0, one = 1, two = 1, live = 1 }) {
  const k = meeting(join), points = []
  const c = ease(join * 3)
  const a = mix(-reach(61, gap), -13, c), b = mix(reach(61, lag), 13, c), y0 = mix(place(109), 0, c)
  const both = Math.min(one, two)
  for (let i = 0; i <= 120; i++) {
    const s = i / 120, bow = Math.sin(s * Math.PI)
    const shake = live * know * Math.sin(s * Math.PI * 4) * Math.cos(SPEED * 2 * t) * (2 + n * 1.7)
    const x = mix(a, b, s), y = y0 + bow * (1 - know) * (62 + n * 9) + shake
    const angle = -Math.PI / 2 - s * Math.PI * 2
    const r = RING.outer + 26 + n * 3 + both * live * 11 * Math.cos(BANDS * angle) * Math.cos(SPEED * t)
    points.push(`${mix(x, r * Math.cos(angle), k).toFixed(1)} ${mix(y, r * Math.sin(angle), k).toFixed(1)}`)
  }
  return 'M' + points.join('L')
}

// Which ends of the two relations can belong to one person, and why not.
export const ENDS = ['speaks', 'spoken', 'breathes', 'breathed']
export function meet(a, b) {
  const has = (...x) => x.includes(a) && x.includes(b) && a !== b
  if (has('speaks', 'breathes') || has('spoken', 'breathes')) return 'yes'
  if (has('speaks', 'spoken') || has('breathes', 'breathed')) return 'opposed'
  return 'order'
}
