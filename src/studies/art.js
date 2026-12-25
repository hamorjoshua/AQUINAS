// Layout and pivot are in the study's 600-unit coordinate system. Masters
// retain their black margins. The exports have those margins trimmed.
const provenance = {
  method: 'OpenAI ImageGen, manually registered and tone-corrected for screen blending',
  date: '2026-12-24',
  licence: 'NOASSERTION (no separate artwork licence specified)',
}
function piece(name, size, pivot = [size / 2, size / 2]) {
  return { file: name + '.avif', width: size, height: size, pivot, ...provenance }
}
export const links = ['cord', 'spark', 'ember', 'barb', 'thread', 'star', 'bead', 'medallion']
function illustration(name, size = 100, pivot) {
  return { ...piece(name, size, pivot), quality: 49, date: '2026-12-25' }
}
export const art = {
  ...Object.fromEntries(links.map((name) => [name, illustration(name)])),
  sky: { ...piece('sky', 325), plate: true, method: 'Original engraved sky plate' },
  chalk: illustration('chalk'),
  wedge: illustration('wedge'),
  wire: illustration('wire'),
  coin: illustration('coin'),
  ring: illustration('ring'),
  'lamp-lit': illustration('lamp-lit', 68, [34, 59]),
  'lamp-out': illustration('lamp-out', 68, [34, 53]),
  'jelly-first': illustration('jelly-first', 258),
  'jelly-second': illustration('jelly-second', 258),
  knife: illustration('knife', 228),
  lute: illustration('lute', 228),
  'screen-wall': illustration('screen-wall', 236),
  complexion: illustration('complexion', 115),
  grandparent: illustration('grandparent', 168),
  parent: illustration('parent', 168),
  child: illustration('child', 133),
  poplar: illustration('poplar', 300, [150, 296]),
  flame: illustration('flame', 213),
  arrow: illustration('arrow', 324),
  // Mounts register to the rail, the centre of the glass, the outlet and
  // the base of the weights so the moving pieces meet the same datum.
  'optical-bench': illustration('optical-bench', 500, [250, 203]),
  'looking-glass': illustration('looking-glass', 350, [175, 105]),
  'tuning-fork': illustration('tuning-fork', 300, [150, 296]),
  reservoir: illustration('reservoir', 350, [292, 285]),
  stopcock: illustration('stopcock', 200, [100, 169]),
  weight: illustration('weight', 96, [48, 95]),
  beam: illustration('beam', 420),
  fulcrum: illustration('fulcrum', 108),
  'inner-word': illustration('inner-word', 62),
  mirror: illustration('mirror', 172),
  wall: illustration('wall', 160),
  ...Object.fromEntries(
    Array.from({ length: 5 }, (_, i) => {
      const key = 'candle-' + (i + 1)
      return [key, illustration(key, 108, [54, 106.5 - i * 8.5])]
    }),
  ),
  wheel: illustration('wheel', 410),
  purpose: illustration('purpose', 144),
  maker: illustration('maker', 144),
  pattern: illustration('pattern', 144),
  ingot: illustration('ingot', 144),
  profile: illustration('profile', 396),
  coast: { ...illustration('coast', 300, [300, 150]), width: 600 },
  heart: illustration('heart', 100),
  gate: illustration('gate', 240),
  refining: illustration('refining', 240),
  sphere: illustration('sphere', 206),
  planet: illustration('planet', 50),
  earth: illustration('earth', 188),
  narcissus: illustration('narcissus', 283),
  voice: illustration('voice', 100),
  hearing: illustration('hearing', 100),
  // Register the acorn tip, the emerging stem and finally the root collar.
  acorn: piece('acorn', 132, [128, 74]),
  'acorn-root': piece('acorn-root', 138, [126, 68]),
  'acorn-shoot': piece('acorn-shoot', 174, [143, 83]),
  'acorn-leaves': piece('acorn-leaves', 250, [151, 120]),
  oak: piece('oak', 386, [194, 280]),
  archer: piece('archer', 390, [172, 114]),
  target: piece('target', 172),
  person: piece('person', 168),
  angel: {
    ...piece('choirs', 462),
    plate: true,
    method: 'Centre portrait from the original generated Choirs plate, re-encoded to AVIF',
  },
  hand: piece('hand', 116, [40, 84]),
  staff: piece('staff', 230),
  stone: piece('stone', 96),
  tool: piece('tool', 230),
  wax: piece('wax', 80),
  friend: piece('friend', 143),
  eye: piece('eye', 134),
  body: piece('body', 134),
  remedy: piece('remedy', 134),
  soul: piece('soul', 292),
  sun: piece('sun', 104),
  frame: piece('frame', 560),
  knower: piece('knower', 82),
  'word-partial': piece('word-partial', 51),
  'word-whole': piece('word-whole', 82),
  pine: piece('pine', 386, [193, 280]),
}
const plateUrl = (name) => './' + name + '.avif'
const url = (entry) => (entry.plate ? './' : './art/') + entry.file
const forced = () => globalThis.matchMedia?.('(forced-colors: active)').matches
const failed = new Set()
const decoded = new Map()
let drawingOriginal = false

// A fallback must be self-contained even if a second resource also fails.
function original(draw) {
  if (drawingOriginal) return draw()
  drawingOriginal = true
  try {
    return draw()
  } finally {
    drawingOriginal = false
  }
}
export function available(name) {
  return !drawingOriginal && art[name] && !forced() && !failed.has(art[name].file)
}

export function ink(name, draw, fallback) {
  if (!available(name)) return original(fallback)
  return `<g data-ink="${name}" pointer-events="none"><g class="stamps">${draw()}</g><g class="art-fallback">${original(fallback)}</g></g>`
}

// Define each sheet of ink once. <use> inherits the colour of its placement.
// The ring also masks HTML elements, so its coordinates are box fractions.
const inks = [...links, 'stone', 'wire', 'chalk', 'wedge', 'coin', 'ring']
function mask(name) {
  return `<mask id="ink-${name}" maskContentUnits="objectBoundingBox" mask-type="luminance" x="0" y="0" width="1" height="1">
  <image data-source="${name}" href="${url(art[name])}" width="1" height="1" preserveAspectRatio="none"/></mask>
  <rect id="stamp-${name}" width="100" height="100" stroke="none" fill="currentColor" mask="url(#ink-${name})"/>`
}

// The fallback lives in the same coordinate space as the surrounding drawing,
// not inside the transform applied to the illustration.
export function cutout(
  name,
  x,
  y,
  fallback,
  { scale = 1, scaleX = scale, opacity = 1, rotate = 0 } = {},
) {
  const item = art[name]
  if (!available(name)) return original(fallback)
  const [px, py] = item.pivot
  const box = `x="${-px}" y="${-py}" width="${item.width}" height="${item.height}"`
  const transform = `translate(${x} ${y}) rotate(${rotate}) scale(${scaleX} ${scale})`
  const image = `<image data-piece="${name}" href="${url(item)}" ${box} transform="${transform}" opacity="${opacity}" style="mix-blend-mode:screen"/>`
  return `<g aria-hidden="true" class="cutout" pointer-events="none">${image}<g class="art-fallback">${original(fallback)}</g></g>`
}

// SVG image errors do not bubble. Removing the failed image reveals the
// adjacent vector fallback, without resetting the scene or the reader's focus.
export function installArt() {
  document.addEventListener(
    'error',
    (event) => {
      const image = event.target
      if (!image.matches?.('image[data-piece], image[data-source]')) return
      const name = image.dataset.piece || image.dataset.source
      if (image.dataset.source) {
        document.querySelectorAll(`[data-ink="${name}"] > .stamps`).forEach((g) => g.remove())
        if (name === 'ring')
          document
            .querySelectorAll('.engraved-ring')
            .forEach((g) => g.classList.remove('engraved-ring'))
      }
      const entry = art[name]
      if (entry) failed.add(entry.file)
      image.remove()
    },
    true,
  )
  document.querySelector('#paper').parentNode.insertAdjacentHTML(
    'beforeend',
    inks
      .filter((name) => art[name])
      .map(mask)
      .join(''),
  )
}

const plates = {
  heaven: ['rose', 'vita', 'choirs', 'heaven', 'novum'],
  mind: ['lesson'],
  causes: ['campana', 'vita'],
  foundations: ['campana', 'lesson'],
  atlas: ['choirs', 'heaven', 'vita', 'rose', 'novum', 'lesson'],
  orders: ['choirs', 'heaven'],
}
const pieces = {
  heaven: [
    'sun',
    'frame',
    'wheel',
    'mirror',
    'wall',
    ...Array.from({ length: 5 }, (_, i) => 'candle-' + (i + 1)),
  ],
  atlas: [
    'sun',
    'frame',
    'coast',
    'heart',
    'gate',
    'refining',
    'sphere',
    'planet',
    'earth',
    'poplar',
    'narcissus',
    'voice',
    'hearing',
  ],
  mind: ['frame'],
  orders: ['sun', 'frame', 'sphere'],
  causes: ['frame', 'purpose', 'maker', 'pattern', 'ingot', 'profile'],
  trinity: [
    'optical-bench',
    'looking-glass',
    'tuning-fork',
    'reservoir',
    'stopcock',
    'weight',
    'sun',
    'beam',
    'fulcrum',
    'inner-word',
    'knower',
    'word-partial',
    'word-whole',
    'oak',
    'pine',
  ],
  foundations: [
    'lamp-lit',
    'lamp-out',
    'jelly-first',
    'jelly-second',
    'knife',
    'lute',
    'screen-wall',
    'complexion',
    'grandparent',
    'parent',
    'child',
    'poplar',
    'flame',
    'arrow',
    'sun',
    'acorn',
    'acorn-root',
    'acorn-shoot',
    'acorn-leaves',
    'oak',
    'archer',
    'target',
    'angel',
    'hand',
    'staff',
    'stone',
    'tool',
    'wax',
    'friend',
    'eye',
    'body',
    'remedy',
    'soul',
  ],
}

export function preloadStudy(topic) {
  if (typeof Image === 'undefined' || forced()) return
  const sources = (plates[topic] || []).map(plateUrl)
  for (const name of pieces[topic] || []) if (art[name]) sources.push(url(art[name]))
  // Don't pin the decoded bitmaps from every study in memory.
  for (const src of decoded.keys()) if (!sources.includes(src)) decoded.delete(src)
  for (const src of sources) {
    if (decoded.has(src)) continue
    const image = new Image()
    decoded.set(src, image)
    image.src = src
    image.decode().catch(() => {
      if (decoded.get(src) === image) decoded.delete(src)
    })
  }
}
