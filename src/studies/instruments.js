// The instrument and its limit are separate drawings. Never carry a portrait,
// a moving part or a measure of time over into a diagram of divine origin.
import { cutout } from './art.js'
import { svg, text, line, sun, circle, origin, barb } from './drawing.js'
import { bearers, relationNames } from './chapters.js'

export const guide = (path) => line(path, 'class="construction" stroke-dasharray="5 6"')
export const bench = (y, scale = 1) =>
  cutout(
    'optical-bench',
    300,
    y,
    () => line(`M55 ${y}H545 M88 ${y}v62h-24 M512 ${y}v62h24`, 'stroke-width="5"'),
    { scale },
  )
export const weight = (x, y, scale = 1) =>
  cutout(
    'weight',
    x,
    y,
    () => line(`M${x - 24} ${y}v-48h48v48z M${x} ${y - 48}v-10`, 'stroke-width="4"'),
    { scale },
  )

export const instruments = {
  one: [
    'Optical bench',
    'Remove the motion',
    'A pattern can be taken apart. God has no parts. Each Person is wholly the one God, and no Person is either of the others.',
  ],
  insight: [
    'Folding reckoner',
    'Remove the counters',
    'A square with side n grows one row and one column, sharing a corner. The rule holds beyond every counter you can see. The insight arises in you and stays in you as an inner word.',
  ],
  word: [
    'Mirror bench',
    'Remove the glass',
    'A reflection depends on glass and light. The eternal Word is begotten, perfectly expresses the Father and shares the very same divine being.',
  ],
  love: [
    'Hydraulic gate',
    'Remove the water',
    'Water moves out of a vessel. Divine Love remains within God. The Holy Spirit proceeds from the Father and the Son as one principle, without loss or delay.',
  ],
  four: [
    'Resonance boxes',
    'Remove time',
    'Sound takes time to travel. A relation of origin has a direction even when there is no earlier or later.',
  ],
  three: [
    'Sliding gauges',
    'Remove the distance',
    'Positions can coincide. Opposed relations cannot belong to the same Person. Active spiration is common to Father and Son, so it adds no fourth Person.',
  ],
  between: [
    'Beam balance',
    'Remove the weights',
    'The weights work against each other. Divine unity and real distinction each hold without qualification. There is no compromise to measure.',
  ],
}

export const questions = {
  one: 'How can each be <em>wholly God?</em>',
  insight: 'What outlasts <em>the counters?</em>',
  word: 'What makes the Word <em>a Son?</em>',
  love: 'How does <em>Love</em> proceed?',
  four: 'Can origin be <em>eternal?</em>',
  three: 'Why three <em>Persons?</em>',
  between: 'One <em>and</em> three?',
}

export function plateLabel(id, v, removed) {
  if (removed) return 'Limit of the analogy'
  if ((id === 'word' || id === 'love') && v === 2) return 'Human analogy'
  if (id === 'insight' && v === 1) return 'Mental calculation'
  return instruments[id][0]
}

export function limitText(id, v, n = 0) {
  const explanation = instruments[id][2]
  if (id !== 'four') return explanation
  const time =
    n < 50
      ? explanation
      : 'There is no first instant to reach. An eternal origin has no delay to rewind.'
  return relationNames[v] + ' belongs to the ' + bearers[v].join(' and the ') + '. ' + time
}

// All three anchors share one baseline, diameter and ink. There is no
// enclosing fourth disc. The two branches of spiration have one arrow.
export function atLimit(id, v = 0) {
  if (id === 'insight')
    return svg(
      text(300, 115, 'One more odd row', 30) +
        text(300, 222, 'n²', 38) +
        text(300, 292, '+   (2n + 1)', 34) +
        line('M132 330H468') +
        text(300, 398, '(n + 1)²', 38) +
        text(300, 505, 'For any whole number n', 25),
    )
  const pair = id === 'word'
  const xs = pair ? [145, 455] : [96, 300, 504]
  const names = ['Father', 'Son', 'Holy Spirit']
  const marks = xs
    .map(
      (x, i) =>
        `<g data-anchor="${i}" transform="translate(${x} 318)">` +
        circle(0, 0, 77, 'class="anchor"') +
        text(0, 8, names[i], 24) +
        '</g>',
    )
    .join('')
  const generation = origin(`M${xs[0] + 77} 318H${xs[1] - 77}`) + barb(xs[1] - 77, 318, 0)
  const spiration = pair
    ? ''
    : origin('M96 395V415Q96 457 140 457H256Q300 457 300 415V395') +
      origin('M198 457V486Q198 509 225 509H477Q504 509 504 482V395') +
      barb(504, 395, -90) +
      text(350, 557, 'One principle of Love', 26)
  const tracing = id === 'four'
  const read = (active, lines) => (tracing && !active ? `<g opacity=".38">${lines}</g>` : lines)
  return svg(
    sun(300, 94, 64) +
      text(300, 199, 'One undivided God', 30) +
      marks +
      read(v < 2, generation) +
      read(v >= 2, spiration) +
      (pair ? text(300, 458, 'Eternally begotten', 27) : ''),
  )
}
