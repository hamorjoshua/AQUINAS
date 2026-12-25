import { atLimit, guide, caption } from './instruments.js'
import { cutout } from './art.js'
import { svg, causal, repeat, circle, line, barb } from './drawing.js'

export const sayings = ['tree', 'arbre', 'Baum']
export const things = ['An oak', 'A pine']
export const limits = {
  word: ['Partial', 'Passing', 'Only a thought'],
  love: ['Partial', 'Passing', 'Only a state'],
}
const mode6 = (mode) => (mode >= 0 && mode < 6 ? mode : 0)

// One specimen, seen directly and in the glass. Use the very same engraving
// for both, reflected about its own centre. The fallback shares that transform.
function specimen(name, x, y, size, reflected = false) {
  const outline = {
    observer: 'M-41 60Q-30 45 -17 43V23Q-48-47 0-55Q27-57 29-29L40-9H30Q31 12 10 12V39L38 60',
    oak: 'M0 56V4M0 4C-52 12-58-30-25-38C-21-62 22-62 25-38C58-30 52 12 0 4Z',
    pine: 'M0 56V30M0-56L-28-20H-13L-42 30H42L13-20H28Z',
  }
  const scale = size / 120
  // The shared tree engravings pivot at the trunk, below the centre.
  const drawing = cutout(
    name,
    0,
    name === 'observer' ? 0 : 27,
    () => line(outline[name], 'stroke-width="2"'),
    {
      scale: name === 'observer' ? 1 : 120 / 386,
    },
  )
  return `<g transform="translate(${x} ${y}) scale(${reflected ? -scale : scale} ${scale})">${drawing}</g>`
}

// The shutter crosses the exterior object only. The impossible persistence
// of the reflected image is the point at which the instrument fails.
function shutter(name, n) {
  const x = 19 + 2.58 * n
  const louvres = n
    ? line('M19 136V402') +
      repeat(24, (i) => line(`M19 ${137 + i * 11.5}H${x}`, 'class="slat" stroke-width="4"')) +
      line(`M${x} 134V405`, 'stroke-width="5"') +
      circle(x, 269, 7)
    : ''
  return (
    `<clipPath id="sight"><rect x="${x}" y="130" width="${277 - x}" height="280"/></clipPath>` +
    `<g clip-path="url(#sight)">${specimen(name, 148, 269, 253)}</g>` +
    louvres
  )
}

// The image in the glass IS the likeness. Clearing, steadying and trying
// to free it from the glass never introduce a second token for the word.
function optics(v, mode, n) {
  const tree = Math.floor(mode6(mode) / 3)
  const name = v ? 'observer' : ['oak', 'pine'][tree]
  const focus = v === 0 ? 1 : v === 1 ? Math.min(1, n / 80) : Number(Boolean(mode & 1))
  const passing = v === 2 && !(mode & 2)
  const independent = v === 2 && !!(mode & 4)
  const mirror = cutout(
    'looking-glass',
    432,
    192,
    () => circle(432, 192, 108) + line('M432 300V462 M364 462H500', 'stroke-width="4"'),
    { scale: 1.14 },
  )
  const blur = (1 - focus) * 6
  const subject = v ? specimen(name, 144, 229, 314) : shutter(name, n)
  const reflection = specimen(name, 432, 192, v ? 188 : 161, true)
  return svg(
    subject +
      `<g opacity="${independent ? 0.22 : 1}">${mirror}</g>` +
      `<defs><clipPath id="glass"><circle cx="432" cy="192" r="96"/></clipPath>
    </defs>` +
      `<g clip-path="url(#glass)" data-reflection="${name}" class="${passing ? 'passing' : ''}">
    <g style="filter:blur(${blur}px)" opacity="${0.74 + 0.26 * focus}">${reflection}</g></g>` +
      caption(148, v ? 'You' : n === 100 ? 'Hidden' : things[tree]) +
      caption(432, 'Inner word'),
  )
}

// Pressure and the moving stream carry the whole analogy. The wheel turns
// about its own axis independently of the stationary valve body.
function hydraulics(v, mode, n) {
  const removing = v === 2
  const known = v !== 1 || mode === 0
  const inclined = known && (v !== 0 || mode === 1)
  const passing = removing && !(mode & 2)
  const independent = removing && !!(mode & 4)
  const opening = 1 - Math.min(1, n / 90)
  const valve = cutout(
    'stopcock',
    353,
    376,
    () => circle(353, 260, 45) + line('M353 304V376 M267 376H440', 'stroke-width="5"'),
  )
  const reservoir = cutout('reservoir', 273, 376, () =>
    line('M50 105V425H208V105M208 376H273', 'stroke-width="4"'),
  )
  const level = !known ? 0 : !inclined ? 4 : removing && !(mode & 1) ? 16 : 29
  const water = repeat(level, (i) =>
    line(`M58 ${398 - i * 9}h142`, 'class="liquid" stroke-width="3"'),
  )
  const stream =
    inclined && opening > 0
      ? causal(`M365 376H429q${Math.round(80 * opening)} 0 ${Math.round(80 * opening)} 75`)
      : ''
  const pressure = inclined
    ? causal(`M129 ${Math.max(230, 413 - level * 9)}V376H342`) + barb(342, 376, 0, 'causal')
    : ''
  return svg(
    `<g transform="translate(0 -36) scale(1.09)">
    <defs><clipPath id="rotor"><circle cx="353" cy="260" r="51"/></clipPath>
    <clipPath id="housing"><rect x="250" y="311" width="210" height="125"/></clipPath></defs>
    <g opacity="${independent ? 0.22 : 1}">${reservoir}
    <g clip-path="url(#housing)">${valve}</g>
    <g clip-path="url(#rotor)" transform="rotate(${Math.round(n * 3.6)} 353 260)">${valve}</g></g>
    <g data-level="${level}" class="${passing ? 'passing' : ''}">${water}${pressure}${stream}</g>
    ${opening === 0 ? guide('M353 326V429') : ''}</g>` +
      caption(141, !known ? 'Empty' : inclined ? 'Desire' : 'At rest') +
      caption(404, !opening ? 'Gate shut' : !inclined ? 'No flow' : 'Action'),
  )
}

export function speech(id, v, mode = 0, n = 0) {
  if (v === 2 && mode === 7) return atLimit(id)
  return id === 'word' ? optics(v, mode, n) : hydraulics(v, mode, n)
}

export function speechResult(id, mode = 0) {
  const left = limits[id].filter((_, i) => !(mode & (1 << i))).map((s) => s.toLowerCase())
  if (left.length && mode & 4) {
    const limit =
      id === 'word'
        ? 'Even without the glass, a likeness cannot think.'
        : 'Even without the vessel, pressure cannot love.'
    return limit + ' Still ' + left.join(' and ')
  }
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
    const tree = mode6(mode) < 3 ? 'oak' : 'pine'
    const word = sayings[mode6(mode) % 3]
    if (n === 100)
      return `A real mirror would lose the image. With the ${tree} hidden, you still understand “${word}”.`
    if (n) return 'The shutter hides the tree. Watch what happens to its likeness in the glass.'
    return `You say “${word}”. The reflection stands for the concept you form. Try covering the ${tree}.`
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
