import { ink } from './art.js'
import { stamp, path } from './strands.js'
import { knowledgePath } from './structure.js'
import { svg, circle, text, chalk, engraving, gild, note, point, star } from './drawing.js'

// The bases are fixed at (105,408) and (495,408). At the top the
// corresponding angles are marked on the parallel in the same colors.
export function triangle(n) {
  const x = 130 + 3.4 * n
  const left = Math.atan2(224, x - 105)
  const right = Math.atan2(224, 495 - x)
  return { x, left, right, apex: Math.PI - left - right }
}
const lesson = () =>
  chalk('M190 511L267 427L408 511Z', 'stroke="#fff5d9" stroke-width="3" class="chalk"')
function angle(x, y, a, b, color) {
  const coord = (t) => [x + 44 * Math.cos(t), y + 44 * Math.sin(t)].join(' ')
  const d = `M${x} ${y} L${coord(a)} A44 44 0 0 1 ${coord(b)} Z`
  const id = 'angle-' + x + '-' + y + '-' + color.slice(1)
  // None of these angles exceeds a quarter turn. Register the square
  // corner on the vertex and clip the hatching at the two exact rays.
  return ink(
    'wedge',
    () =>
      `<clipPath id="${id}">${path(d)}</clipPath><g clip-path="url(#${id})" color="${color}">
    <g transform="translate(${x} ${y}) rotate(${(b * 180) / Math.PI})">${stamp('wedge', 21.8, -21.8, 46)}</g></g>`,
    () => path(d, `stroke="${color}" fill="${color}" fill-opacity=".45"`),
  )
}
function proof(n, parallel) {
  const { x, left, right } = triangle(n)
  const pi = Math.PI,
    blue = '#88d8ff',
    pink = '#ffa695'
  const a = Math.round((left * 180) / pi),
    b = Math.round((right * 180) / pi)
  return svg(
    circle(300, 300, 281) +
      chalk(`M105 408L${x} 184L495 408Z`, 'stroke-width="2"') +
      angle(105, 408, -left, 0, blue) +
      angle(495, 408, pi, pi + right, pink) +
      angle(x, 184, right, pi - left, '#c6affe') +
      (parallel
        ? chalk('M80 184H520', 'stroke-width="2"') +
          angle(x, 184, pi - left, pi, blue) +
          angle(x, 184, 0, right, pink)
        : '') +
      circle(x, 184, 11, 'fill="#9ce4d5" stroke-width="2"') +
      text(300, 109, parallel ? 'Parallel to the base' : 'Move the apex', 21) +
      text(300, 477, `${a}°  +  ${180 - a - b}°  +  ${b}°  =  180°`, 25),
  )
}
export function mind(id, v, n) {
  if (id === 'path') return knowledgePath(v)
  if (id === 'lesson')
    return (
      engraving('lesson') +
      (v ? point(300, 470, 'Recall the drawing', 'data-chapter="2"') : svg(lesson()))
    )
  if (id === 'image')
    return (
      engraving('lesson dusk') +
      svg(
        gild(300, 300, 238) +
          (v
            ? [130, 240, 355, 450]
                .map((x) => chalk(`M143 404L${x} 214L457 404Z`, 'stroke-opacity=".55"'))
                .join('')
            : '') +
          chalk(`M143 404L${130 + n * 3.4} 214L457 404Z`, 'stroke-width="3"') +
          star(130 + n * 3.4, 214, 12),
      ) +
      (v ? point(300, 468, 'Test a theorem', 'data-chapter="3"') : note('The remembered figure'))
    )
  if (id === 'universal') return proof(n, v)
  if (v === 1)
    return svg(
      circle(300, 300, 223) +
        star(300, 197, 16) +
        text(300, 281, 'The interior angles of a', 24) +
        text(300, 316, 'plane triangle add up to', 24) +
        text(300, 373, 'two right angles.', 30),
    )
  return (
    engraving('lesson' + (v === 2 ? ' teacher' : '')) +
    (v === 2 ? point(300, 440, 'Return to friendship', 'data-friendship') : svg(lesson()))
  )
}
