import { caption, guide } from './instruments.js'
import { roundel, strand } from './strands.js'
import { svg, line, text, repeat } from './drawing.js'
import { options } from './trial.js'

const f = (x) => Number(x.toFixed(2))
export const insightRows = [3, 5, 8]
// Dot j of row k. The rows of odd numbers bend into nested corners, then the
// whole figure turns upright as a square.
export function dot(k, j, rows, fold) {
  const bend = Math.min(1, fold / 0.75)
  const turn = (Math.max(0, (fold - 0.75) / 0.25) * Math.PI) / 4
  const gap = Math.min(490 / (2 * rows - 1), 60) * (1 + 0.35 * bend)
  const arm = (bend * Math.PI) / 4
  const rise = 1 + (Math.SQRT2 - 1) * bend
  const x = j * gap * Math.cos(arm)
  const middle = bend < 1 ? ((rows - 1) * gap * rise) / 2 : (rows - 1) * gap * Math.SQRT1_2
  const y = k * gap * rise - Math.abs(j) * gap * Math.sin(arm) - middle
  return [
    300 + x * Math.cos(turn) - y * Math.sin(turn),
    300 + x * Math.sin(turn) + y * Math.cos(turn),
    Math.min(gap * 0.36, 20),
  ]
}
function odds(rows, fold) {
  let dots = ''
  let hinges = ''
  for (let k = 1; k < rows; k++) {
    const ends = [-k, 0, k].map((j) => dot(k, j, rows, fold).slice(0, 2).map(f).join(' '))
    hinges += strand('wire', 'M' + ends.join('L'), 'class="hinge" stroke-width="3"')
  }
  for (let k = 0; k < rows; k++)
    for (let j = -k; j <= k; j++) {
      const [x, y, r] = dot(k, j, rows, fold).map(f)
      dots += roundel('coin', x, y, r, `class="dot ${k % 2 ? 'odd' : ''}"`)
    }
  const scale = rows === 3 ? 1.38 : 0.9
  return svg(
    `<g transform="translate(300 261) scale(${scale}) translate(-300 -300)" data-fold="${fold}">${hinges}${dots}</g>` +
      caption(300, fold === 1 ? `${rows} × ${rows} = ${rows * rows}` : sum(rows)),
  )
}
function stairs(shown) {
  const gap = 78
  const step = (other) =>
    repeat(4, (r) =>
      repeat(5, (c) =>
        c > r === other
          ? roundel('coin', 144 + c * gap, 150 + r * gap, 25, `class="dot ${other ? 'odd' : ''}"`)
          : '',
      ),
    )
  return svg(
    guide('M103 111H497V423H103Z') +
      step(false) +
      (shown ? `<g class="arrive">${step(true)}</g>` : '') +
      caption(300, shown ? '2 × 10 = 4 × 5' : '1 + 2 + 3 + 4'),
  )
}
const sum = (rows) => Array.from({ length: rows }, (_, i) => 2 * i + 1).join(' + ')

export const insight = {
  most: [2, 3, 1],
  draw(v, n, mode) {
    if (v === 0) return odds(insightRows[mode], Math.min(1, n / 82))
    if (v === 2) return stairs(mode === 1)
    return svg(
      text(300, 186, 'A hundred odd rows', 30) +
        text(300, 271, '1 + 3 + 5 + … + 199', 38) +
        line('M94 304H506') +
        text(300, 378, mode === 3 ? '100 × 100 = 10,000' : '?', 38),
    )
  },
  controls(v, mode) {
    if (v === 0)
      return options(
        'How many rows',
        insightRows.map((r) => r + ' rows'),
        mode,
      )
    if (v === 1)
      return options('What they come to', ['1,000', '5,050', '10,000'], mode, { size: 4, from: 1 })
    return options('The hidden shape', ['Not yet', 'Show me'], mode)
  },
  result(v, n, mode) {
    if (v === 0) {
      const rows = insightRows[mode]
      if (n < 82)
        return `${rows} rows hold ${rows * rows} counters.${n > 4 ? ' Keep folding.' : ''}`
      return `${rows} × ${rows}. The hinges lock at a square. Each new odd row fills two sides and their shared corner.`
    }
    if (v === 1)
      return [
        'What do a hundred rows come to?',
        'Not quite. Each row makes the side one longer. After a hundred rows, how long is the side?',
        'That is 1 + 2 + 3 up to 100. These are the odd numbers. How long is the side of the square?',
        'You never saw ten thousand dots. You formed something that holds for all of them. It came from you and stays in you. Aquinas calls it the inner word.',
      ][mode]
    return mode
      ? 'Twice the stairs make 4 × 5. The pull has turned into rest, and neither one is another picture of the dots.'
      : 'Do you want to see it? Stay with that for a moment.'
  },
}
