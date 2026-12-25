import { svgPathProperties } from 'svg-path-properties'
import { ink } from './art.js'

const round = (n) => +n.toFixed(4)
export function stamp(name, x, y, width, height = width, angle = 0) {
  return `<use href="#stamp-${name}" transform="translate(${round(+x)} ${round(+y)}) rotate(${round(angle)}) scale(${round(width / 100)} ${round(height / 100)}) translate(-50 -50)"/>`
}
const attr = (attrs, key) => attrs.match(new RegExp('(?:^| )' + key + '="([^"]+)"'))?.[1]
function painting(attrs, body, fill = false) {
  const colour = (fill && attr(attrs, 'fill')) || attr(attrs, 'stroke')
  const opacity = attr(attrs, 'opacity') || attr(attrs, 'stroke-opacity')
  const props = ['class', 'transform']
    .map((k) => (attr(attrs, k) ? ` ${k}="${attr(attrs, k)}"` : ''))
    .join('')
  return `<g${props}${colour && !['none', 'currentColor'].includes(colour) ? ` color="${colour}"` : ''}${opacity ? ` opacity="${opacity}"` : ''}>${body}</g>`
}

export const path = (d, attrs = '') => `<path d="${d}" ${attrs}/>`
export const disc = (x, y, r, attrs = '') => `<circle cx="${x}" cy="${y}" r="${r}" ${attrs}/>`
export function roundel(name, x, y, r, attrs = '') {
  const styleClass = attr(attrs, 'class')?.trim()
  const broken =
    attrs.includes('stroke-dasharray') || styleClass === 'absent' || styleClass === 'measure'
  if (name === 'medallion' && broken) {
    const d = `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`
    const style = attrs.includes('stroke-dasharray') ? attrs : attrs + ' stroke-dasharray="5 6"'
    return strand('thread', d, style, () => disc(x, y, r, attrs))
  }
  return ink(
    name,
    () =>
      painting(
        r > 150 && !attr(attrs, 'opacity') ? attrs + ' opacity=".55"' : attrs,
        stamp(name, x, y, 2.06 * r),
        name !== 'medallion',
      ),
    () => disc(x, y, r, attrs),
  )
}

// Sample each subpath separately so a move never joins two unrelated strokes.
// A straight edge is one strip. Curves use short overlapping chords. Leave
// gaps for the dashed guides, and space points of knowledge by arc length.
export function strand(name, d, attrs = '', fallback = () => path(d, attrs)) {
  return ink(
    name,
    () => {
      const width = Number(attr(attrs, 'stroke-width') || 1.6)
      const dashed = !!attr(attrs, 'stroke-dasharray')
      const weight = {
        cord: 6.5,
        ember: 10,
        chalk: Math.max(width, 3.6),
        wire: 3.6,
        thread: Math.max(4, width * 2),
      }
      let marks = ''
      for (const part of new svgPathProperties(d).getParts()) {
        const { start, end, length } = part
        if (!length) continue
        const bend = length - Math.hypot(end.x - start.x, end.y - start.y) > 0.01
        const spacing =
          { spark: 15, cord: 23, ember: 29 }[name] || (dashed ? 17 : bend ? 22 : length)
        const count = Math.min(dashed && !bend ? 10 : 18, Math.ceil(length / spacing))
        const step = length / count
        for (let i = 0; i < count; i++) {
          if (name === 'spark') {
            const p = part.getPointAtLength((i + 0.5) * step)
            marks += stamp(name, p.x, p.y, 18)
            continue
          }
          const a = part.getPointAtLength(i * step)
          const b = part.getPointAtLength((i + (dashed ? 0.59 : 1)) * step)
          const dx = b.x - a.x,
            dy = b.y - a.y
          marks += stamp(
            name,
            (a.x + b.x) / 2,
            (a.y + b.y) / 2,
            Math.hypot(dx, dy) * 1.032 + (count > 1 && !dashed ? 0.65 : 0),
            weight[name],
            (Math.atan2(dy, dx) * 180) / Math.PI,
          )
        }
      }
      return painting(attrs, marks)
    },
    fallback,
  )
}

export function barb(x, y, degrees, cls = 'relation') {
  const angle = (degrees * Math.PI) / 180
  return ink(
    'barb',
    () =>
      painting(
        `class="${cls}"`,
        stamp('barb', x - 9 * Math.cos(angle), y - 9 * Math.sin(angle), 19, 19, degrees),
      ),
    () =>
      path(
        'M-14 -9L0 0L-14 9',
        `transform="translate(${x} ${y}) rotate(${degrees})" class="${cls}" stroke-width="2"`,
      ),
  )
}
