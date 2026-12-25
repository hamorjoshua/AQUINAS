import { cutout } from './art.js'
import {
  svg,
  circle,
  line,
  text,
  note,
  origin,
  pulse,
  barb,
  star as symbolStar,
} from './drawing.js'

// One act of knowing, turned first on a thing and then on the knower.
// The inner word keeps the same markup whatever is said aloud or looked at.
// Love adds no content. It changes the posture of the one who knows.
export const sayings = ['tree', 'arbre', 'Baum']
export const things = ['An oak', 'A pine']
export const limits = {
  word: ['Partial', 'Passing', 'Only a thought'],
  love: ['Partial', 'Passing', 'Only a state'],
}
const TILT = 12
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
  const mark = portrait ? cutout(portrait, 0, 0, symbol) : symbolStar(0, 0, r * 0.42)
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
function sound(saying) {
  const arc = (r) => {
    const [x1, y1] = [f(351 + r * Math.cos(0.3)), f(417 + r * Math.sin(0.3))]
    const [x2, y2] = [f(351 + r * Math.cos(1.27)), f(417 + r * Math.sin(1.27))]
    return line(`M${x1} ${y1}A${r} ${r} 0 0 1 ${x2} ${y2}`)
  }
  return `<g class="said" data-said="${saying}">${arc(24)}${arc(42)}${arc(60)}${text(462, 508, '“' + saying + '”', 22)}</g>`
}

// Knowing a thing. The likeness runs from the inner word to the thing.
function thingScene({ saying, thing = 0, lean = 0, from = 0, conceived = true, stance = false }) {
  const base = [224, 520]
  const knower = [140, 290],
    word = [308, 290],
    there = [525, 285]
  const now = (p) => turned(p, base, lean)
  const [wx, wy] = now(word),
    [kx, ky] = now(knower)
  // The pine has a narrower crown. Aim the likeness at the visible edge
  // of either tree and keep the label on the midpoint of the same curve.
  const [tx, ty] = thing ? [there[0] - 15, there[1] - 45] : [there[0] - 44, there[1] - 62]
  const bend = [f((wx + there[0]) / 2), wy - 170]
  const peak = [f((wx + 8 + 2 * bend[0] + tx) / 4), f((wy - 44 + 2 * bend[1] + ty) / 4)]
  const inside =
    mind([224, 290], 180) +
    (stance ? line('M224 470V520', 'class="stem"') : '') +
    placed(knower, figure(58)) +
    (conceived
      ? origin('M208 290H260') + head([272, 290]) + placed(word, meaning())
      : circle(word[0], word[1], 34, 'class="absent"'))
  return (
    svg(
      (stance
        ? line('M144 520H304', 'class="ground"') +
          (lean
            ? mind([224, 290], 180, 'class="ghost"') + line('M224 470V520', 'class="ghost"')
            : '')
        : '') +
        leaning(lean, from, base, inside) +
        placed(
          there,
          cutout(
            thing ? 'pine' : 'oak',
            0,
            30,
            () => line(trees[thing], 'stroke-width="3" class="thing"'),
            { scale: 0.37 },
          ),
        ) +
        `<g class="settle">` +
        (conceived
          ? `<g data-like="thing">${pulse(`M${wx + 8} ${wy - 44}Q${bend[0]} ${bend[1]} ${tx} ${ty}`)}</g>` +
            text(peak[0], peak[1] - 14, 'like', 22) +
            text(f((kx + wx) / 2 + 12), f((ky + wy) / 2 - 22), 'from', 22)
          : '') +
        text(kx, ky + 92, 'You', 22) +
        text(wx, wy + 74, conceived ? 'Inner word' : 'Nothing conceived', 22) +
        text(there[0], there[1] + 104, things[thing], 22) +
        `</g>` +
        (saying ? sound(saying) : ''),
    ) +
    note(
      !conceived
        ? 'Nothing in you to lean toward'
        : lean
          ? 'Nothing new inside. You lean toward the tree.'
          : saying
            ? 'From you · like the tree'
            : 'The tree is in you as a likeness',
    )
  )
}

// Knowing oneself. The likeness curves back to its source. Each removed
// limit changes the word alone. With none left the two figures are equal.
function selfScene({ mask = 0, lean = 0, kind = 'word', counted = true }) {
  const whole = !!(mask & 1),
    steady = !!(mask & 2),
    own = !!(mask & 4),
    all = mask === 7
  // The final step names divine persons. End the human analogy for both
  // figures at once, leaving equal symbols distinguished only by origin.
  const speakerArt = all ? null : 'knower'
  const wordArt = all ? null : whole ? 'word-whole' : 'word-partial'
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
  const remaining = limits[kind].filter((_, i) => !(mask & (1 << i))).map((s) => s.toLowerCase())
  const drawing =
    mind([300, 290], 190, all ? 'class="mind one"' : 'class="mind"') +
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
    text(186, 484, all ? 'Father' : 'You', 22) +
    text(414, 484, all ? 'Son' : 'Inner word', 22)
  const caption = all
    ? kind === 'love'
      ? 'Their one leaning is Love · the Holy Spirit'
      : 'Alike in everything. One is from the other.'
    : counted
      ? 'Still ' + remaining.join(' · ')
      : 'From you · like you'
  return svg(all ? `<g class="divine" data-limit="none">${drawing}</g>` : drawing) + note(caption)
}

const mode6 = (mode) => (mode >= 0 && mode < 6 ? mode : 0)
export function speech(id, v, mode = 0) {
  if (id === 'word') {
    if (v === 0)
      return thingScene({ saying: sayings[mode6(mode) % 3], thing: Math.floor(mode6(mode) / 3) })
    return selfScene({ mask: v === 2 ? mode & 7 : 0, counted: v === 2 })
  }
  if (v === 2) return selfScene({ mask: mode & 7, lean: NEAR, kind: 'love' })
  const changed = mode & 1
  return v === 0
    ? thingScene({ lean: changed ? TILT : 0, stance: true })
    : thingScene({
        lean: changed ? 0 : TILT,
        from: TILT,
        conceived: !changed,
        stance: true,
      })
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
export function describeSpeech(id, v, mode = 0) {
  if (v === 2) {
    const result = speechResult(id, mode & 7)
    return id === 'word'
      ? 'The word about yourself comes from you and is like you. ' + result + '.'
      : 'Speaker and word lean toward each other and nothing new is drawn. ' + result + '.'
  }
  if (id === 'word')
    return v
      ? 'The inner word comes from you and its likeness curves back to you.'
      : `You say “${sayings[mode6(mode) % 3]}” while looking at ${things[Math.floor(mode6(mode) / 3)].toLowerCase()}. The inner word is unchanged. It comes from you and is like the tree.`
  const changed = mode & 1
  return v
    ? changed
      ? 'Without the inner word the knower stands upright with nothing to lean toward.'
      : 'With the inner word present the knower leans toward the tree.'
    : changed
      ? 'Nothing new forms inside. The whole knower leans toward the tree.'
      : 'The tree is in you as a likeness and you stand upright.'
}
