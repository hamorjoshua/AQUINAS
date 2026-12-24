import { subjects } from './subjects.js'

const radii = [153, 251, 347]
const series = (count, make) => Array.from({ length: count }, (_, i) => make(i)).join('')
const polar = (angle, radius) => {
  const a = angle * Math.PI / 180
  return [Math.sin(a) * radius, -Math.cos(a) * radius]
}

// Each band has etched scale marks, a beaded edge and a star every 30°.
function band(radius, index) {
  const ticks = 120 + index * 60
  return `<g class="band" data-band="${index}">
    <circle r="${radius}" stroke-width="1.5"/>
    <circle r="${radius - 7}" stroke-width=".7" opacity=".82"/>
    <circle r="${radius + 7}" stroke-width=".7" opacity=".82"/>
    <circle r="${radius - 15}" stroke-dasharray=".4 5" stroke-width="1.6" stroke-linecap="round"/>
    ${series(ticks, i => {
      const length = i % 5 === 0 ? 10 : 3
      return `<path transform="rotate(${360 * i / ticks})" opacity=".84" d="M0 -${radius + 7}v-${length}"/>`
    })}
    ${series(12, i => `<g transform="rotate(${30 * i}) translate(0 -${radius})">
      <circle r="6" fill="#0b182d"/>
      <use href="#star" transform="scale(${i % 3 === 0 ? 1.28 : .78})" stroke="none" fill="#d0e2f9"/>
    </g>`)}
  </g>`
}

export function chart() {
  // Repeatable pinpricks behind the engraving.
  let seed = 42
  function random() {
    seed = seed * 16807 % 2147483647
    return seed / 2147483647
  }
  return `<svg viewBox="-400 -400 800 800" class="chart" aria-hidden="true">
    <defs>
      <path id="star" d="M0 -13 1.6 -2 9 0 1.6 2 0 13 -1.6 2 -9 0 -1.6 -2Z"/>
      <radialGradient id="blue">
        <stop stop-color="#edbd63" stop-opacity=".4"/>
        <stop offset=".35" stop-color="#365487" stop-opacity=".3"/>
        <stop offset=".85" stop-color="#203965" stop-opacity=".25"/>
        <stop offset="1" stop-color="#152950" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle r="400" fill="url(#blue)"/>
    <g fill="#d0e2f9">${series(570, i => {
      const [x, y] = polar(random() * 360, Math.sqrt(random()) * 392)
      return i % 19 ? `<circle cx="${x}" cy="${y}" r="${random() + 0.4}" opacity="${random() * .8 + .2}"/>` :
        `<use href="#star" transform="translate(${x} ${y}) scale(${random() * .6 + .22})"/>`
    })}</g>
    <g stroke="#a9c7e3" stroke-width=".7" fill="none">
      ${series(12, i => `<path d="M0 -80V-347" transform="rotate(${30 * i})" stroke-dasharray="2 6" opacity=".48"/>`)}
      ${radii.map(band).join('')}
    </g>
  </svg>`
}

export function sun() {
  return `<svg class="radiance" viewBox="-112 -112 224 224" aria-hidden="true">
    <g fill="#ffe099">
      ${series(144, i => {
        const length = i % 6 === 0 ? 110 : i % 2 === 0 ? 86 : 63 + 12 * Math.sin(i * 2)
        return `<path transform="rotate(${2.5 * i})" opacity="${i % 2 ? .55 : .94}" d="M-1 -30 0 -${length} 1 -30Z"/>`
      })}
    </g>
    <circle r="47" fill="none" stroke="#ffe5a2"/>
    <circle r="42" fill="#ffe79f" stroke="#fff9d7" stroke-width="2"/>
    <circle r="38" fill="#fff4c9" stroke="#cd8c32"/>
    <path d="M0 -33 29 17H-29Z" fill="#fffde8" stroke="#a36620" stroke-width="1.6"/>
    <path d="M-1.7 -15H1.7V-7H10V-4H1.7V12H-1.7V-4H-10V-7H-1.7Z" fill="#905011"/>
  </svg>`
}

export function image(id) {
  const sprite = subjects[id].image
  if (id === 'god') return sun()
  if (sprite == null) return `<span class="angel ${id}" aria-hidden="true"></span>`
  const x = (sprite % 3) * 50
  const y = Math.floor(sprite / 3) * 50
  return `<span class="angel" aria-hidden="true" style="background-position:${x}% ${y}%"></span>`
}

export function node(id, rank) {
  const positions = { god: [0, 0], empyrean: [-312, -336], blessed: [312, -336] }
  const hierarchy = Math.floor(rank / 3)
  const angle = rank * 120 + (hierarchy === 1 ? 60 : 0)
  const [x, y] = positions[id] ?? polar(angle, radii[hierarchy])
  const button = document.createElement('button')
  button.className = 'node ' + (id === 'god' ? 'center' : rank == null ? 'vignette' : 'choir')
  button.dataset.subject = id
  button.style.left = (50 + x / 8) + '%'
  button.style.top = (50 + y / 8) + '%'
  button.innerHTML = `${image(id)}<span class="label">${subjects[id].name}</span>`
  return button
}
