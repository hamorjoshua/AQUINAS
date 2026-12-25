import { available, cutout } from './art.js'
import { svg, circle, line, text, gild, turn, repeat } from './drawing.js'
import { options, switches } from './trial.js'
import { caption, weight, guide } from './instruments.js'

// One ring, always drawn as two opposite turnings added together as light:
// (1 + cos(6a - t)) + (1 + cos(6a + t)) = 2 + 2 cos(6a) cos(t).
// The sum turns neither way, yet the eye takes it for whichever turning it follows.
const BANDS = 6
const LAP = 6000
const wave = Array.from({ length: 121 }, (_, i) => {
  const light = (1 + Math.cos((BANDS * 2 * Math.PI * i) / 120)) / 4
  return `rgb(248 239 215 / ${light.toFixed(3)}) ${i * 3}deg`
}).join(',')
const turning = (name, way) =>
  `<div class="turning ${name}${available('ring') ? ' engraved-ring' : ''}"><i data-turn="${way}" style="background:conic-gradient(${wave})"></i></div>`

// Keep the light itself invariant. At the detent the two plates lift off
// the same axis into separate mounts. Never pass through a Venn diagram.
const travel = (n) => Math.min(1, n / 80)
const split = (n) => n >= 32
export function moveMounts(plate, n) {
  plate.style.setProperty('--apart', travel(n))
  plate.dataset.split = split(n)
}
function ring({ look = 0, n = 0, alone = false }) {
  const mount = (side) =>
    `<div class="mount" style="--side:${side}">${svg(gild(300, 300, 294))}</div>`
  return `<div class="optical-plate" style="--apart:${travel(n)}" data-split="${split(n)}" aria-hidden="true">
    <div class="rings">
      ${mount(-1)}${alone ? '' : mount(1)}
      <div class="light-ring">${turning('this', 1)}${alone ? '' : turning('that', -1)}</div>
      ${look === null ? '' : `<div class="gaze" ${look ? `data-turn="${look}"` : ''}>${svg(circle(300, look ? 86.4 : 300, 16, 'class="fit"'))}</div>`}
    </div></div>`
}
const looks = [1, -1, 0]
export const paradox = {
  most: [2, 1, 3],
  draw(v, n, mode) {
    if (v === 0) return ring({ look: looks[mode] })
    if (v === 1) return ring({ look: null, n, alone: mode === 1 })
    return ring({ look: mode === 3 ? 1 : looks[mode], alone: mode === 3 })
  },
  controls(v, mode) {
    if (v === 0) return options('Send the dot', ['Clockwise', 'Counterclockwise', 'Center'], mode)
    if (v === 1) return switches('Block a pattern', ['Block one turning'], mode)
    return options('Follow one', ['Clockwise', 'Counterclockwise', 'Both', 'Take one away'], mode)
  },
  result(v, n, mode) {
    if (v === 0)
      return [
        'Follow the dot. Which way is the ring turning?',
        'Only the dot reversed. Both patterns were there all along.',
        'Rest on the dot. The light pulses in place.',
      ][mode]
    if (v === 1) {
      if (mode) return 'One complete turning remains. Blocking its opposite ends the pulse.'
      if (n >= 80)
        return 'The mounts stop here. Each turning covers a whole ring. There is no third plate for the pulse.'
      if (split(n)) return 'Two complete turnings come apart. Can you isolate the pulsing too?'
      return 'The patterns share one axis. Pull until the mounts separate.'
    }
    return [
      'A whole turning, wherever you look along the rim.',
      'A second whole turning, opposed to the first.',
      'The pulse depends on both patterns. This optical effect has no life of its own.',
      'The pulse vanishes. That is where the analogy fails. The Spirit is a Person, never an optical effect.',
    ][mode]
  },
}

// The two turnings and the dot run on one clock, so nothing jumps when the
// scene is drawn again. Reduced motion starts paused with the control visible.
let running = !globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches
let held = 0
let began = 0
const now = () => document.timeline.currentTime ?? 0
const clock = () => (running ? now() - began : held)
export const ringRunning = () => running
// Setting a start time, or a time on a paused motion, takes effect at once.
// Without it the browser waits for the next frame and the ring slips.
function keepTime(motion, time) {
  if (running) motion.startTime = now() - time
  else {
    motion.pause()
    motion.currentTime = time
  }
}
export function runRing(field) {
  const time = clock()
  for (const node of field.querySelectorAll('[data-turn]'))
    keepTime(
      node.animate([{ rotate: '0deg' }, { rotate: 360 * node.dataset.turn + 'deg' }], {
        duration: LAP,
        iterations: Infinity,
      }),
      time,
    )
}
export function toggleRing(field) {
  const time = clock()
  running = !running
  if (running) began = now() - time
  else held = time
  for (const node of field.querySelectorAll('[data-turn]'))
    for (const motion of node.getAnimations()) keepTime(motion, time)
}

// Every picture misleads when it stands alone. The word and love rest on the
// side of three, the ring on the side of one.
const kept = (removed) => [0, 1, 2].map((i) => !(removed & (1 << i)))
export function tilt(removed) {
  const [word, love, whole] = kept(removed)
  return (whole ? 18 : 0) - (word ? 12 : 0) - (love ? 6 : 0)
}
const outcomes = {
  0: 'Three who are truly distinct, and one God. No single picture showed you both.',
  1: 'Love remains, but nothing has been conceived for it to love. No one is begotten.',
  2: 'Speaker and word are opposed, but no one proceeds from both. That makes two.',
  3: 'The ring alone suggests one Person under three names. Aquinas associates that error with Sabellius.',
  4: 'Without the ring, the pictures suggest three unequal beings. Aquinas warns against the error of Arius.',
  5: 'A wish, with no word of what is wished for.',
  6: 'A thought in a mind. It begins, it passes, and it is less than the one who thinks it.',
  7: 'With no picture you still have the words. One essence, three persons.',
}
// Equal masses at arms 160 and 80 counter a mass and a half at 160.
// The loads stand for the pictures, never for the Persons.
function balance(lean, loads, unity) {
  // The index moves with the beam against a fixed, graduated arc. Keep
  // type level in page space so the loads remain legible at either stop.
  const graduations = repeat(21, (i) =>
    turn(2 * i - 20, line(`M300 90v${i % 5 ? 10 : 21}`, 'stroke-width="3"'), 300, 340),
  )
  const weights = loads.map(([x, , scale]) => weight(x, 335, scale)).join('')
  const labels = loads
    .map(([x, name, scale = 1]) => {
      const y = 313 - 96 * scale
      return name ? turn(-lean, text(x, y, name, 26), x, y) : ''
    })
    .join('')
  return svg(
    guide('M38 340H562') +
      graduations +
      cutout('fulcrum', 300, 394, () => line('M300 346L262 440H338Z', 'stroke-width="2"')) +
      turn(
        lean,
        `<g data-tilt="${lean}">` +
          line('M300 340V115', 'stroke-width="4"') +
          circle(300, 115, 7, 'class="gauge-tip"') +
          cutout('beam', 300, 340, () => line('M96 340H504', 'stroke-width="5"')) +
          weights +
          labels +
          '</g>',
        300,
        340,
      ) +
      (unity === undefined
        ? caption(122, 'Three beings', lean < 0) + caption(478, 'One person', lean > 0)
        : caption(140, `Distinction ${100 - unity}%`) + caption(460, `Unity ${unity}%`)),
  )
}
// On the physical balance both slider handles are linked. Removing the
// instrument releases that coupling without changing either initial value.
export function setScale(unity, distinction, second, value, removed) {
  if (second) return [removed ? unity : 100 - value, value]
  return [value, removed ? distinction : 100 - value]
}

export const between = {
  most: [7, 0],
  draw(v, n, mode) {
    if (v)
      return balance((n - 50) * 0.38, [[300 - 50 - 1.25 * (100 - n)], [300 + 50 + 1.25 * n]], n)
    const loads = [
      [140, 'Word'],
      [220, 'Love'],
      [460, 'Ring', 1.145],
    ]
    const present = kept(mode)
    return balance(
      tilt(mode),
      loads.filter((_, i) => present[i]),
    )
  },
  controls: (v, mode) =>
    v ? '' : switches('Take a picture away', ['The word', 'The love', 'The ring'], mode),
  result: (v, n, mode) =>
    v
      ? `Unity ${n}%, distinction ${100 - n}%. One rises only as the other falls. Try to reach 100% on both scales.`
      : outcomes[mode],
}
