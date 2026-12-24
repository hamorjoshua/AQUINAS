import {
  svg,
  circle,
  text,
  turn,
  line,
  sun,
  repeat,
  spot,
  engraving,
  point,
  gild,
  pulse,
  star,
  note,
} from './drawing.js'
import { bearers, relationNames } from './chapters.js'

const positions = [
  [162, 196],
  [438, 196],
  [300, 458],
]
const names = ['Father', 'Son', 'Holy Spirit']
const distribution = (index) =>
  names.map((name, i) => bearers[index].includes(i === 2 ? 'Spirit' : name))

// A single shared enclosure and a single stem for spiration. Arrows mark
// origin. Highlighting the opposite endpoint does not reverse an arrow.
export function trinity(id, v, selected) {
  const one = id === 'one',
    quiz = id === 'three'
  const index = quiz ? (v ? 2 : selected) : id === 'two' ? v * 2 : v
  const showWord = !one && (quiz || id === 'four' || index === 0)
  const showLove = !one && (quiz || id === 'four' || index === 2)
  const active = one
    ? names.map((_, i) => v === 1 && i === selected)
    : index === null
      ? [false, false, false]
      : distribution(index)
  const emphasis = (yes, shapes) => `<g opacity="${yes ? 1 : 0.36}">${shapes}</g>`
  const lines =
    gild(300, 300, 275) +
    circle(300, 300, 240, 'opacity=".3"') +
    repeat(36, (i) => turn(i * 10, line('M300 61Q423 85 511 196', 'opacity=".1"'))) +
    (one
      ? sun(300, 305, 74) +
        repeat(3, (i) =>
          turn(180 + i * 120, circle(300, 200, 121, 'stroke="#f4d99c" opacity=".58"')),
        )
      : (showWord
          ? emphasis(
              index === null || index < 2,
              pulse('M213 181Q300 118 387 181') +
                line('M373 177L387 181L380 168', 'stroke-width="2"') +
                text(300, 129, 'Generation', 18),
            )
          : '') +
        (showLove
          ? emphasis(
              index === null || index >= 2,
              pulse('M162 225 Q163 299 300 299 Q437 299 438 225') +
                pulse('M300 299V423') +
                line('M291 409L300 423L309 409', 'stroke-width="2"') +
                star(300, 299) +
                text(300, 336, 'One principle', 18, 'class="dial-label"') +
                text(300, 380, 'Love', 18, 'class="dial-label"'),
            )
          : '')) +
    (one ? '' : text(300, 523, 'One essence', 17))
  let buttons = positions
    .map(([x, y], i) => point(x, y, names[i], `data-person="${i}"`, active[i], 'person'))
    .join('')
  if (one && !v) buttons = point(300, 425, 'Who?', 'data-view="1"')
  const captions = ['The Father begets', 'The Son is begotten', 'The Spirit proceeds']
  let label = one
    ? !v
      ? 'One divine nature'
      : captions[selected ?? 0]
    : quiz && !v
      ? 'Find the shared relation'
      : id === 'two'
        ? ['The Word proceeds', 'The Spirit proceeds'][v]
        : relationNames[index] + ' · ' + bearers[index].join(' and ')
  return svg(lines) + buttons + note(label)
}

const bellProfile =
  'M275 132Q198 140 191 215L168 336L137 393L118 431Q300 477 482 431L463 393L432 336L409 215Q402 140 325 132Z'
function bell(v, cls = '') {
  return (
    engraving('bell-art ' + cls) +
    svg(
      gild(300, 300, 254) +
        (v
          ? line(bellProfile, 'stroke-width="2" class="outline"') +
            line('M300 52 V516 M118 431H482', 'stroke-dasharray="5 6"')
          : ''),
    )
  )
}
export function causes(id, v) {
  if (id === 'bell')
    return (
      bell(false) +
      spot(193, 337, 'Bronze', 'data-chapter="1"', 'leftward') +
      spot(469, 416, 'Shape', 'data-chapter="2"') +
      spot(232, 146, 'Maker', 'data-chapter="3"', 'leftward') +
      spot(376, 190, 'Purpose', 'data-chapter="4"')
    )
  if (id === 'matter')
    return (
      bell(true, v ? 'wax' : '') +
      point(300, 522, 'Strike the bell', 'data-strike') +
      svg(repeat(4, (i) => circle(300, 410, 70 + i * 40, 'class="resonance"'))) +
      '<output class="travel-note" aria-live="polite"></output>'
    )
  if (id === 'form')
    return v
      ? engraving('bronze') +
          svg(line(bellProfile, 'stroke-dasharray="3 5"')) +
          note('The metal remains')
      : bell(true) + note('The profile of the casting')
  if (id === 'agent')
    return (
      engraving(v ? 'bronze' : 'forge') +
      (v ? svg(line(bellProfile, 'stroke-dasharray="3 5"')) : '') +
      note(v ? 'The design remains possible' : 'The founder pours the metal')
    )
  return (
    engraving(v ? 'village' : 'church') +
    `<div class="call"></div>` +
    svg(
      pulse('M300 176Q129 220 176 359') +
        pulse('M300 176Q471 220 424 359') +
        star(176, 359) +
        star(424, 359),
    ) +
    note(v ? 'A warning to the village' : 'A summons to worship')
  )
}
