import { cutout } from './art.js'

// Plates use a 600-unit square. Controls are HTML siblings of the artwork
// so the same point can be explored with a pointer or a keyboard.
export const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
export const svg = (content) =>
  `<svg class="lines" aria-hidden="true" viewBox="0 0 600 600" fill="none" stroke="currentColor">${content}</svg>`
export const at = (x, y) => `left:${x / 6}%;top:${y / 6}%`
export const circle = (x, y, r, attrs = '') => `<circle cx="${x}" cy="${y}" r="${r}" ${attrs}/>`
export const line = (d, attrs = '') => `<path d="${d}" ${attrs}/>`
export const text = (x, y, s, size = 16, attrs = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" stroke="none" text-anchor="middle" fill="currentColor" ${attrs}>${s}</text>`
export const turn = (angle, content, x = 300, y = 300) =>
  `<g transform="rotate(${angle} ${x} ${y})">${content}</g>`
export const star = (x, y, r = 10) =>
  `<g transform="translate(${x} ${y}) scale(${r / 10})" class="spark"><path d="M0 -14 Q1 -1 10 0 Q1 1 0 14 Q-1 1 -10 0 Q-1 -1 0 -14" fill="currentColor" stroke="none"/></g>`
export const spot = (x, y, label, action, side = '') =>
  `<button class="spot ${side}" style="${at(x, y)}" ${action}><i aria-hidden="true"></i><span>${label}</span></button>`
export const point = (x, y, label, action, on = false, cls = '') =>
  `<button class="point ${cls}" style="${at(x, y)}" ${action} aria-pressed="${on}">${label}</button>`
export const engraving = (name, cls = '') =>
  `<div class="print ${name} ${cls}" aria-hidden="true"></div>`
export const note = (s) => `<div class="legend">${s}</div>`
const etched = (x, y, r) => `<g transform="translate(${x} ${y})">
  ${circle(0, 0, r)}${circle(0, 0, r - 6, 'opacity=".52"')}
  ${repeat(120, (j) => turn(j * 3, line(`M0 ${-r + 10}v${j % 5 ? 4 : 12}`, `opacity="${j % 5 ? 0.42 : 0.9}"`), 0, 0))}
  ${repeat(8, (j) => turn(j * 45, star(0, -r, 6), 0, 0))}
</g>`
export const gild = (x, y, r) =>
  cutout('frame', x, y, () => etched(x, y, r), { scale: r / 270, opacity: 0.42 })
export const pulse = (d, cls = '') =>
  line(d, `class="trace knowledge ${cls}"`) +
  line(d, `class="flow knowledge ${cls}" pathLength="100"`)
const rays = () =>
  repeat(90, (j) => turn(j * 4, line(`M0 -19L0 -${j % 2 ? 34 : 48 + (j % 7)}`), 0, 0)) +
  circle(0, 0, 17, 'fill="#fffce1" class="spark"') +
  circle(0, 0, 21)
export function sun(x, y, r, illustrate = true) {
  return `<g class="divine" transform="translate(${x} ${y}) scale(${r / 50})">
    ${illustrate ? cutout('sun', 0, 0, rays) : rays()}</g>`
}

export const origin = (d) => line(d, 'class="origin"') + line(d, 'class="origin-gap"')
export const causal = (d) => line(d, 'class="causal"')
