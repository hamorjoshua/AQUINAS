// Layout and pivot are in the study's 600-unit coordinate system. Masters
// retain their black margins. The exported squares have those margins trimmed.
const provenance = {
  method: 'OpenAI ImageGen, manually registered and tone-corrected for screen blending',
  date: '2026-12-24',
  licence: 'NOASSERTION (no separate artwork licence specified)',
}
function piece(name, size, pivot = [size / 2, size / 2]) {
  return { file: name + '.avif', width: size, height: size, pivot, ...provenance }
}
export const art = {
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
  if (!item || forced() || failed.has(item.file)) return fallback()
  const [px, py] = item.pivot
  const box = `x="${-px}" y="${-py}" width="${item.width}" height="${item.height}"`
  const transform = `translate(${x} ${y}) rotate(${rotate}) scale(${scaleX} ${scale})`
  const image = `<image data-piece="${name}" href="${url(item)}" ${box} transform="${transform}" opacity="${opacity}" style="mix-blend-mode:screen"/>`
  return `<g aria-hidden="true" class="cutout" pointer-events="none">${image}<g class="art-fallback">${fallback()}</g></g>`
}

// SVG image errors do not bubble. Removing the failed image reveals the
// adjacent vector fallback, without resetting the scene or the reader's focus.
export function installArt() {
  document.addEventListener(
    'error',
    (event) => {
      const image = event.target
      if (!image.matches?.('image[data-piece]')) return
      const entry = art[image.dataset.piece]
      if (entry) failed.add(entry.file)
      image.remove()
    },
    true,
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
  heaven: ['sun', 'frame'],
  atlas: ['sun', 'frame'],
  mind: ['frame'],
  orders: ['sun', 'frame'],
  causes: ['frame'],
  trinity: ['knower', 'word-partial', 'word-whole', 'oak', 'pine'],
  foundations: [
    'acorn',
    'acorn-root',
    'acorn-shoot',
    'acorn-leaves',
    'oak',
    'archer',
    'target',
    'person',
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
    'frame',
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
