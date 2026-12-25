import { cutout } from './art.js'
import { workshop } from './structure.js'
import {
  svg,
  barb,
  circle,
  text,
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
import { paradox, between } from './paradox.js'
import { insight } from './insight.js'

const positions = [
  [162, 196],
  [438, 196],
  [300, 458],
]
const names = ['Father', 'Son', 'Holy Spirit']
const distribution = (index) =>
  names.map((name, i) => bearers[index].includes(i === 2 ? 'Spirit' : name))

const scenes = { one: paradox, insight, between }
// The ring, the insight and the inner word are the pictures. The summary
// diagram that follows them has a single stem for spiration. Arrows mark
// origin. Highlighting the opposite endpoint does not reverse one.
export function trinity(id, v, selected, mode = 0, n = 0) {
  if (scenes[id]) return scenes[id].draw(v, n, mode)
  if (id === 'word' || id === 'love') return speech(id, v, mode)
  const quiz = id === 'three'
  const index = quiz ? (v ? 2 : selected) : v
  const active = index === null ? [false, false, false] : distribution(index)
  const emphasis = (yes, shapes) => `<g opacity="${yes ? 1 : 0.36}">${shapes}</g>`
  const lines =
    circle(300, 300, 275) +
    positions
      .map(([x, y], i) => circle(x, y, 70, active[i] ? 'class="fit"' : 'opacity=".7"'))
      .join('') +
    emphasis(
      index === null || index < 2,
      origin('M225 163Q300 105 375 163') + barb(375, 163, 37) + text(300, 114, 'Generation', 18),
    ) +
    emphasis(
      index === null || index >= 2,
      origin('M162 266 Q175 299 300 299 Q425 299 438 266') +
        origin('M300 299V388') +
        barb(300, 388, 90) +
        star(300, 299) +
        text(300, 328, 'One principle', 18, 'class="dial-label"') +
        text(300, 362, 'Love', 18, 'class="dial-label"'),
    ) +
    text(300, 70, 'One essence', 17, 'class="dial-label"')
  const buttons = positions
    .map(([x, y], i) => point(x, y, names[i], `data-person="${i}"`, active[i], 'person'))
    .join('')
  const label =
    quiz && !v
      ? 'Find the shared relation'
      : relationNames[index] + ' · ' + bearers[index].join(' and ')
  return svg(lines) + buttons + note(label)
}

// Contour in the 600-unit frame, including crown, lip and clapper.
export const bellProfile =
  'M300 99Q284 100 284 118L254 122Q229 137 250 165L250 174Q212 198 210 215C205 281 197 333 150 395Q128 421 122 454Q144 477 287 477Q300 490 313 477Q453 477 475 454Q471 424 448 395C400 334 396 281 389 215Q387 198 349 174L349 165Q371 137 345 122L318 118Q317 100 300 99Z'
const profile = (attrs) =>
  cutout('profile', 299, 291, () => line(bellProfile, attrs), { opacity: 0.85 })
function bell(v, cls = '') {
  return (
    engraving('bell-art ' + cls) +
    svg(
      gild(300, 300, 254) +
        (v
          ? profile('stroke-width="2" class="outline"') +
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
          svg(profile('stroke-dasharray="5 6" stroke-width="3"')) +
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
      return engraving(j ? 'bronze' : 'forge') + (j ? svg(profile('stroke-dasharray="3 5"')) : '')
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
