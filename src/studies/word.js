import { atLimit, bench, guide } from './instruments.js'
import { cutout } from './art.js'
import { svg, causal, repeat, circle, line, text, origin, pulse, barb } from './drawing.js'

// One act of knowing, turned first on a thing and then on the knower.
// The inner word keeps the same markup whatever is said aloud or looked at.
// Love adds no content. It changes the posture of the one who knows.
export const sayings = ['tree', 'arbre', 'Baum']
export const things = ['An oak', 'A pine']
export const limits = {
  word: ['Partial', 'Passing', 'Only a thought'],
  love: ['Partial', 'Passing', 'Only a state'],
}
const NEAR = 6
const f = (n) => Math.round(n * 10) / 10
function turned([x, y], [cx, cy], degrees) {
  const a = (degrees * Math.PI) / 180
  const dx = x - cx,
    dy = y - cy
  return [f(cx + dx * Math.cos(a) - dy * Math.sin(a)), f(cy + dx * Math.sin(a) + dy * Math.cos(a))]
}
const star = (r) => {
  const s = f(r * 0.22)
  return `M0 ${-r}L${s} ${-s}L${r} 0L${s} ${s}L0 ${r}L${-s} ${s}L${-r} 0L${-s} ${-s}Z`
}
const sliver = (r) => `M0 ${-r}L${f(r * 0.22)} 0L0 ${r}L${-f(r * 0.22)} 0Z`

// A knower, or a word that is like the knower. A word falls short of its
// source by being partial, passing, or a thought the knower merely has.
function figure(r, { whole = true, steady = true, own = true, portrait = 'knower' } = {}) {
  const symbol = () => line(whole ? star(r / 2) : sliver(r / 2))
  const mark = cutout(portrait, 0, 0, symbol)
  return `<g class="self${own ? '' : ' word'}${steady ? '' : ' passing'}" stroke-width="${own ? 3 : 2}">${circle(0, 0, r, own ? 'fill="currentColor" fill-opacity=".08"' : '')}${mark}</g>`
}
const placed = ([x, y], content) => `<g transform="translate(${x} ${y})">${content}</g>`
const leaning = (degrees, from, [x, y], content) =>
  `<g class="leaning" data-lean="${degrees}" style="--lean:${degrees}deg;--from:${from}deg;transform-origin:${x}px ${y}px">${content}</g>`
const head = ([x, y]) => barb(x, y, 0)
const mind = ([x, y], r, attrs = 'class="mind"') => circle(x, y, r, attrs)

export const meaning = () =>
  `<g class="self word meaning" stroke-width="3">${cutout('inner-word', 0, 0, () => line('M0 38V10') + circle(0, -12, 22))}</g>`
const trees = [
  'M0 66V12M0 12C-52 12-58-38-25-52C-22-88 22-88 25-52C58-38 52 12 0 12Z',
  'M0 66V30M0-86L-28-32H-13L-42 30H42L13-32H28Z',
]
// The shutter intercepts only the reflection. A change of language or
// tree never replaces the token for the concept beneath the bench.
function optics(v, mode, n) {
  const thing = Math.floor(mode6(mode) / 3)
  const saying = sayings[mode6(mode) % 3]
  const object = (x, y, scale) =>
    cutout(
      thing ? 'pine' : 'oak',
      x,
      y,
      () => placed([x, y], line(trees[thing], 'stroke-width="3"')),
      { scale },
    )
  const focus = Math.min(1, n / 80)
  const reflected = v
    ? cutout(focus === 1 ? 'word-whole' : 'word-partial', 426, 200, () => circle(426, 200, 42), {
        scale: focus === 1 ? 1.65 : 1.3 + focus,
      })
    : object(426, 229, 0.35)
  const edge = 530 - (211 * n) / 100
  const shutter = v
    ? ''
    : `<clipPath id="reflection"><rect width="${edge}" height="390"/></clipPath>`
  return svg(
    bench(439) +
      guide('M245 201H303') +
      (v
        ? cutout('knower', 150, 201, () => circle(150, 201, 77), { scale: 2.45 })
        : object(150, 329, 0.73)) +
      cutout('looking-glass', 426, 201, () => circle(426, 201, 102) + line('M426 303V439')) +
      shutter +
      `<g${v ? '' : ' clip-path="url(#reflection)"'}>${reflected}</g>` +
      (!v && n > 0 && n < 100 ? guide(`M${edge} 100V304`) : '') +
      text(150, 65, v ? 'You' : things[thing], 26) +
      text(426, 65, v ? 'Reflection' : n === 100 ? 'Covered' : 'Mirror', 26) +
      (v ? '' : `<g data-said="${saying}">${text(287, 395, '“' + saying + '”', 27)}</g>`) +
      `<g data-like="${v ? 'self' : 'thing'}">${pulse(v ? 'M292 503Q182 427 161 306' : 'M292 503Q205 441 229 343')}</g>` +
      (v
        ? text(170, 536, 'You', 24)
        : cutout('knower', 170, 532, () => circle(170, 532, 30), { scale: 0.78 })) +
      origin('M213 532H264') +
      barb(264, 532, 0) +
      placed([299, 532], meaning()) +
      text(404, 541, 'Inner word', 25),
  )
}

// The open cylinder and the valve share an outlet axis. The wheel turns
// without rotating the pipe. Pressure upstream survives a closed gate.
function hydraulics(v, mode, n) {
  const known = !(v && mode === 1)
  const inclined = known && (v || mode === 1)
  const opening = 1 - Math.min(1, n / 90)
  const valve = cutout(
    'stopcock',
    353,
    376,
    () => circle(353, 260, 44) + line('M353 304V376 M267 376H440', 'stroke-width="5"'),
  )
  const reservoir = cutout('reservoir', 273, 376, () =>
    line('M50 105V425H208V105M208 376H273', 'stroke-width="4"'),
  )
  const water = inclined
    ? repeat(22, (i) => line(`M58 ${208 + 9 * i}h142`, 'class="liquid" stroke-width="3"'))
    : ''
  const stream =
    inclined && opening > 0
      ? causal(`M365 376H429q${Math.round(80 * opening)} 0 ${Math.round(80 * opening)} 75`)
      : ''
  return svg(
    `<defs><clipPath id="rotor"><circle cx="353" cy="260" r="51"/></clipPath>
    <clipPath id="housing"><rect x="250" y="311" width="210" height="125"/></clipPath></defs>` +
      water +
      reservoir +
      `<g clip-path="url(#housing)">${valve}</g>
    <g clip-path="url(#rotor)" transform="rotate(${Math.round(n * 3.6)} 353 260)">${valve}</g>` +
      (known
        ? placed([129, 153], meaning()) +
          `<g data-like="thing">${pulse('M160 143Q314 30 475 141')}</g>`
        : guide('M79 149H179')) +
      cutout('oak', 512, 163, () => placed([512, 163], line(trees[0])), { scale: 0.34 }) +
      (inclined ? causal('M129 230V376H342') + barb(342, 376, 0, 'causal') : '') +
      stream +
      (opening === 0 ? guide('M353 326V429') : '') +
      text(129, 62, known ? 'Inner word' : 'Unknown', 26) +
      text(511, 62, 'Shade', 26) +
      text(129, 488, inclined ? 'Pressure' : 'At rest', 26) +
      text(354, 488, opening === 0 ? 'Shut' : n ? 'Closing' : 'Open', 26) +
      text(
        300,
        553,
        !known
          ? 'No object of desire'
          : !inclined
            ? 'A likeness alone'
            : opening
              ? 'Desire moves toward the good'
              : 'The pressure remains',
        26,
      ),
  )
}

// Knowing oneself. The likeness curves back to its source. Each removed
// limit changes the word alone. With none left the two figures are equal.
function selfScene({ mask, lean, kind }) {
  if (mask === 7) return atLimit(kind)
  const whole = !!(mask & 1),
    steady = !!(mask & 2),
    own = !!(mask & 4)
  const speakerArt = 'knower'
  const wordArt = whole ? 'word-whole' : 'word-partial'
  const r = whole ? 58 : 30
  const speaker = [186, 290],
    spoken = [414, 290]
  const feet = [
    [186, 440],
    [414, 440],
  ]
  const [kx, ky] = turned(speaker, feet[0], lean),
    [wx, wy] = turned(spoken, feet[1], -lean)
  const stem = ([x, y], top) => (lean ? line(`M${x} ${top}V${y}`, 'class="stem"') : '')
  const drawing =
    mind([300, 290], 190) +
    (lean ? line('M120 440H480', 'class="ground"') : '') +
    leaning(
      lean,
      lean,
      feet[0],
      stem(feet[0], 348) + placed(speaker, figure(58, { portrait: speakerArt })),
    ) +
    leaning(
      -lean,
      -lean,
      feet[1],
      stem(feet[1], 290 + r) + placed(spoken, figure(r, { whole, steady, own, portrait: wordArt })),
    ) +
    origin(`M${kx + 66} ${ky}H${wx - r - 20}`) +
    head([wx - r - 8, wy]) +
    `<g data-like="self">${pulse(`M${wx} ${wy - r - 10}C${wx} ${wy - 190} ${kx} ${ky - 190} ${kx} ${ky - 68}`)}</g>` +
    text(300, 128, 'like', 22) +
    text(f((kx + 58 + wx - r) / 2), ky - 18, 'from', 22) +
    text(186, 484, 'You', 22) +
    text(414, 484, 'Inner word', 22)
  return svg(drawing)
}

const mode6 = (mode) => (mode >= 0 && mode < 6 ? mode : 0)
export function speech(id, v, mode = 0, n = 0) {
  if (v === 2) return selfScene({ mask: mode & 7, lean: id === 'love' ? NEAR : 0, kind: id })
  return id === 'word' ? optics(v, mode, n) : hydraulics(v, mode, n)
}

export function speechResult(id, mode = 0) {
  const left = limits[id].filter((_, i) => !(mode & (1 << i))).map((s) => s.toLowerCase())
  if (left.length)
    return (id === 'word' ? 'Your word is still ' : 'Your love is still ') + left.join(' · ')
  return id === 'word'
    ? 'Speaker and spoken differ only as origin and offspring'
    : 'Love proceeds from speaker and word together'
}
export function speechControls(id, v, mode = 0) {
  const group = (label, items) =>
    `<div class="choices alternatives" role="group" aria-label="${label}">${items.join('')}</div>`
  if (id === 'word' && v === 0) {
    const m = mode6(mode)
    return (
      group(
        'Say it in another language',
        sayings.map(
          (s, i) => `<button data-say="${i}" aria-pressed="${m % 3 === i}">“${s}”</button>`,
        ),
      ) +
      group(
        'Look at another tree',
        things.map(
          (s, i) =>
            `<button data-thing="${i}" aria-pressed="${Math.floor(m / 3) === i}">${s}</button>`,
        ),
      )
    )
  }
  if (v === 2)
    return group(
      'Remove a limit',
      limits[id].map(
        (s, i) =>
          `<button role="switch" class="limit" data-limit="${i}" aria-checked="${!!(mode & (1 << i))}" aria-label="Remove the limit: ${s.toLowerCase()}">${s}</button>`,
      ),
    )
  if (id === 'love')
    return group(
      v ? 'Keep or remove the inner word' : 'Know or want the tree',
      (v ? ['With the word', 'Without the word'] : ['Know it', 'Want it']).map(
        (s, i) => `<button data-mode="${i}" aria-pressed="${(mode & 1) === i}">${s}</button>`,
      ),
    )
  return ''
}
export function describeSpeech(id, v, mode = 0, n = 0) {
  if (v === 2) return speechResult(id, mode & 7) + '.'
  if (id === 'word') {
    if (v)
      return n >= 80
        ? 'The reflection is sharp. No further adjustment can make it a knower in its own right.'
        : 'Bring your reflection into focus. Can a perfectly clear image know you in return?'
    const image =
      n === 100
        ? 'The reflection is gone.'
        : n
          ? 'The reflection shrinks behind the shutter.'
          : 'Close the shutter on the reflection.'
    return `You name ${things[Math.floor(mode6(mode) / 3)].toLowerCase()} “${sayings[mode6(mode) % 3]}”. ${image} Your inner word is unchanged.`
  }
  if (v && mode)
    return 'The tree is still there. Even with the gate wide open, you cannot desire its shade if you know nothing of it.'
  if (!v && !mode)
    return 'You know the tree. Turning the valve alone cannot produce desire. Try wanting its shade.'
  return n >= 90
    ? 'The gate stops the stream. The pressure behind it remains, just as an obstacle can block action while desire persists.'
    : 'You want the shade. Close the gate. Can you stop the inclination by blocking its outward effect?'
}
export function speechTrial(id) {
  return {
    most: [id === 'word' ? 5 : 1, id === 'word' ? 0 : 1, 7],
    draw: (v, n, mode) => speech(id, v, mode, n),
    result: (v, n, mode) => describeSpeech(id, v, mode, n),
    controls: (v, mode) => speechControls(id, v, mode),
  }
}
