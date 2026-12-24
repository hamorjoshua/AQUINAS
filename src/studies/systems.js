import { workshop } from './structure.js'
import {
  svg,
  circle,
  text,
  turn,
  line,
  repeat,
  engraving,
  point,
  gild,
  origin,
  causal,
  star,
  note,
} from './drawing.js'
import { bearers, relationNames } from './chapters.js'
import { speech } from './word.js'

const positions = [
  [162, 196],
  [438, 196],
  [300, 458],
]
const names = ['Father', 'Son', 'Holy Spirit']
const distribution = (index) =>
  names.map((name, i) => bearers[index].includes(i === 2 ? 'Spirit' : name))

// The Word and Love chapters draw the analogy itself. The summary diagram
// that follows has a single shared enclosure and a single stem for spiration.
// Arrows mark origin. Highlighting the opposite endpoint does not reverse one.
export function trinity(id, v, selected, mode = 0) {
  if (id === 'word' || id === 'love') return speech(id, v, mode)
  const one = id === 'one',
    quiz = id === 'three'
  const index = quiz ? (v ? 2 : selected) : v
  const showWord = !one && (quiz || id === 'four' || index === 0)
  const showLove = !one && (quiz || id === 'four' || index === 2)
  const active = one
    ? names.map((_, i) => v === 1 && i === selected)
    : index === null
      ? [false, false, false]
      : distribution(index)
  const emphasis = (yes, shapes) => `<g opacity="${yes ? 1 : 0.36}">${shapes}</g>`
  const lines = one
    ? `<g class="divine" data-essence="whole">
    ${circle(300, 300, 252, 'stroke-width="2" fill="currentColor" fill-opacity="' + (v ? '.17' : '.05') + '"')}
    ${repeat(96, (i) => turn(i * 3.75, line('M300 59V' + (i % 3 ? 70 : 92), 'opacity=".72"')))}
    ${text(300, 296, 'One essence', 31)}${text(300, 336, v ? names[selected ?? 0] + ' is wholly God' : 'Undivided', 24)}</g>`
    : gild(300, 300, 275) +
      circle(300, 300, 240, 'opacity=".3"') +
      repeat(36, (i) => turn(i * 10, line('M300 61Q423 85 511 196', 'opacity=".1"'))) +
      ((showWord
        ? emphasis(
            index === null || index < 2,
            origin('M213 181Q300 118 387 181') +
              line('M373 177L387 181L380 168', 'stroke-width="2"') +
              text(300, 129, 'Generation', 18),
          )
        : '') +
        (showLove
          ? emphasis(
              index === null || index >= 2,
              origin('M162 225 Q163 299 300 299 Q437 299 438 225') +
                origin('M300 299V423') +
                line('M291 409L300 423L309 409', 'stroke-width="2"') +
                star(300, 299) +
                text(300, 336, 'One principle', 18, 'class="dial-label"') +
                text(300, 380, 'Love', 18, 'class="dial-label"'),
            )
          : '')) +
      text(300, 70, 'One essence', 17, 'class="dial-label"')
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
      : relationNames[index] + ' · ' + bearers[index].join(' and ')
  return svg(lines) + buttons + note(label)
}

// Contour in the 600-unit frame, including crown, lip and clapper.
export const bellProfile =
  'M300 99Q284 100 284 118L254 122Q229 137 250 165L250 174Q212 198 210 215C205 281 197 333 150 395Q128 421 122 454Q144 477 287 477Q300 490 313 477Q453 477 475 454Q471 424 448 395C400 334 396 281 389 215Q387 198 349 174L349 165Q371 137 345 122L318 118Q317 100 300 99Z'
function bell(v, cls = '') {
  return (
    engraving('bell-art ' + cls) +
    svg(
      gild(300, 300, 254) +
        (v
          ? line(bellProfile, 'stroke-width="2" class="outline"') +
            line('M300 52 V495 M122 454H475', 'stroke-dasharray="5 6"')
          : ''),
    )
  )
}
export function causes(id, v, mask = 15) {
  if (id === 'bell') return workshop(mask)
  if (id === 'form')
    return v
      ? engraving('bronze') +
          svg(line(bellProfile, 'stroke-dasharray="5 6" stroke-width="3"')) +
          note('The metal remains')
      : bell(true) + note('The profile of the casting')
  const labels = {
    matter: ['Bronze', 'Wax'],
    agent: ['Founder', 'No maker'],
    end: ['Worship', 'Warning'],
  }[id]
  const scene = (j) => {
    if (id === 'matter')
      return (
        bell(true, j ? 'wax' : '') +
        (v === j ? svg(repeat(4, (i) => circle(300, 350, 60 + i * 53, 'class="resonance"'))) : '')
      )
    if (id === 'agent')
      return (
        engraving(j ? 'bronze' : 'forge') +
        (j ? svg(line(bellProfile, 'stroke-dasharray="3 5"')) : '')
      )
    return (
      engraving(j ? 'village' : 'church') +
      `<span class="call"></span>` +
      svg(
        causal('M300 176Q129 220 176 359') +
          causal('M300 176Q471 220 424 359') +
          circle(176, 359, 10) +
          circle(424, 359, 10),
      )
    )
  }
  return (
    svg(
      text(
        300,
        97,
        {
          matter: 'One shape · two materials',
          agent: 'A design needs an agent',
          end: 'One bell · two ends',
        }[id],
        26,
      ),
    ) +
    labels
      .map(
        (label, j) =>
          `<div class="pair p${j} ${v === j ? 'chosen' : ''}">${scene(j)}</div>` +
          point(153 + 294 * j, 412, label, `data-view="${j}"`, v === j),
      )
      .join('') +
    (id === 'matter'
      ? point(300, 515, 'Strike the ' + labels[v].toLowerCase() + ' bell', 'data-strike') +
        '<output class="travel-note" aria-live="polite"></output>'
      : note(
          id === 'agent'
            ? v
              ? 'The design remains possible'
              : 'The founder pours the metal'
            : v
              ? 'A warning to the village'
              : 'A summons to worship',
        ))
  )
}
