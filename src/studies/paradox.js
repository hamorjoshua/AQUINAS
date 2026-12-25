import { available, cutout } from './art.js'
import { svg, circle, line, text, star, repeat, origin } from './drawing.js'
import { options, switches } from './trial.js'

// One ring, always drawn as two opposite turnings added together as light:
// (1 + cos(6a - t)) + (1 + cos(6a + t)) = 2 + 2 cos(6a) cos(t).
// The sum turns neither way, yet the eye takes it for whichever turning it follows.
const BANDS = 6
const LAP = 6000
const wave = Array.from({ length: 121 }, (_, i) => {
  const light = (1 + Math.cos((BANDS * 2 * Math.PI * i) / 120)) / 4
  return `rgb(255 212 122 / ${light.toFixed(3)}) ${i * 3}deg`
}).join(',')
const turning = (name, way) =>
  `<div class="turning ${name}${available('ring') ? ' engraved-ring' : ''}"><i data-turn="${way}" style="background:conic-gradient(${wave})"></i></div>`

// The markup of the two turnings never depends on where the reader looks.
function ring({ look = 0, apart = 0, cover = false, alone = false }) {
  return (
    `<div class="rings" style="--apart:${apart}" aria-hidden="true">
    <div class="light-ring" data-essence="whole">${turning('this', 1)}${alone ? '' : turning('that', -1)}</div>
    ${cover ? '<div class="half"></div>' : ''}
    ${look === null ? '' : `<div class="gaze" ${look ? `data-turn="${look}"` : ''}>${svg(circle(300, look ? 86.4 : 300, 16, 'class="fit"'))}</div>`}
  </div>` + svg('')
  )
}
const looks = [1, -1, 0]

export const paradox = {
  most: [2, 1, 3],
  draw(v, n, mode) {
    if (v === 0) return ring({ look: looks[mode] })
    if (v === 1) return ring({ look: null, apart: n / 100, cover: mode === 1 })
    return ring({ look: mode === 3 ? 1 : looks[mode], alone: mode === 3 })
  },
  controls(v, mode) {
    if (v === 0)
      return options('Send the dot', ['Round this way', 'Round that way', 'To the center'], mode)
    if (v === 1) return switches('Hide part of it', ['Cover half'], mode)
    return options('Follow one', ['As Father', 'As Son', 'As Spirit', 'Take one away'], mode)
  },
  result(v, n, mode) {
    if (v === 0)
      return [
        'Follow the dot. Which way is the ring turning?',
        'Follow it again. Only the dot was reversed. The ring did not change.',
        'Rest on the dot. Now the ring turns neither way. It breathes.',
      ][mode]
    if (v === 1)
      return n > 60
        ? 'Two real turnings. Neither is half a ring. They are two only because they are opposed.'
        : n > 5
          ? 'Coming apart. Watch each one start to turn.'
          : mode
            ? 'Half is hidden and nothing is missing. No turning has a side of its own.'
            : 'One ring, going neither way. Pull it apart.'
    return [
      'The whole ring, with nothing left over.',
      'The whole ring again. The same ring, and not the same turning.',
      'The whole ring breathes. It is neither turning, and it comes from both as one.',
      'The breathing is gone and the ring only turns. A Father with no Son would not be a Father.',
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
  3: 'One thing that looks different from different sides. This is the error of Sabellius: one person under three names.',
  4: 'A thinker, a thought and a wish, each less than the last. This is the error of Arius: three beings of unequal rank.',
  5: 'A wish, with no word of what is wished for.',
  6: 'A thought in a mind. It begins, it passes, and it is less than the one who thinks it.',
  7: 'With no picture you still have the words. One essence, three persons.',
}
const petals = (r) =>
  repeat(BANDS, (i) => {
    const a = (i * Math.PI) / 3
    return circle(
      (Math.cos(a) * r).toFixed(1),
      (Math.sin(a) * r).toFixed(1),
      r * 0.27,
      'fill="currentColor" stroke="none"',
    )
  })
export const between = {
  most: [7],
  draw(v, n, mode) {
    const [word, love, whole] = kept(mode)
    const level = mode === 0
    const place = (x, y, art) => `<g transform="translate(${x} ${y})">${art}</g>`
    const beam =
      cutout('beam', 300, 340, () => line('M96 340H504', 'stroke-width="5"')) +
      (word
        ? place(
            140,
            262,
            circle(0, 38, 36, 'stroke-width="3"') +
              origin('M0 2V-30') +
              circle(0, -54, 23, 'class="knowing" stroke-width="3"') +
              star(0, 38, 13) +
              star(0, -54, 9),
          )
        : '') +
      (love
        ? place(
            248,
            262,
            line('M-26 76Q-24 20 -4 -26M26 76Q24 20 4 -26', 'class="relation"') +
              circle(-4, -42, 12, 'class="relation"') +
              circle(8, -42, 12, 'class="relation"'),
          )
        : '') +
      (whole
        ? place(
            412,
            264,
            `<g class="divine">${circle(0, 0, 72)}${petals(54)}${circle(0, 0, 36)}</g>`,
          )
        : '')
    return svg(
      (level
        ? `<g class="divine">${line('M60 340H92M508 340H540', 'stroke-width="3"')}${star(300, 158, 22)}</g>`
        : '') +
        `<g class="leaning" data-tilt="${tilt(mode)}" style="--lean:${tilt(mode)}deg;--from:0deg;transform-origin:300px 340px">${beam}</g>` +
        cutout('fulcrum', 300, 394, () =>
          line('M300 346L262 440H338Z', 'fill="#142337" stroke-width="2"'),
        ) +
        text(118, 502, 'Three beings', 24) +
        text(118, 536, 'Arius', 21, 'opacity=".75"') +
        text(482, 502, 'One person', 24) +
        text(482, 536, 'Sabellius', 21, 'opacity=".75"') +
        (level ? text(300, 118, 'One God, three persons', 26) : ''),
    )
  },
  controls: (v, mode) =>
    switches('Take a picture away', ['The word', 'The love', 'The ring'], mode),
  result: (v, n, mode) => outcomes[mode],
}
