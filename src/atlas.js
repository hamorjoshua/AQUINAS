import { preloadStudy } from './studies/art.js'
import { setupRange } from './gestures.js'
import { heaven } from './studies/heaven.js'
import { plates } from './plates.js'
import { figure, sites } from './figures.js'
import { argument, choosePart } from './studies/structure.js'
import { sharedState, plateSummary } from './studies/plates.js'
import { key } from './studies/state.js'
import './atlas.css'

const book = document.createElement('dialog')
// Companion notes distinguish theological claims from experiential inferences.
const lenses = [
  [
    'A soul can already enjoy the vision. No bodily rush of feeling is required.',
    'The joy of the soul can overflow into the body. Bodily delight adds a dimension to happiness already possessed.',
  ],
  [
    'Knowledge can endure when the organs of imagination are gone. Try separating what you learned from the sound of the teacher’s voice.',
    'Senses return. The restoration of an ability to hear tells us little about which past sounds one can recall.',
  ],
  [
    'Another’s happiness can be known and loved without seeing a smile.',
    'Now imagine the delight of also seeing the smile. Aquinas gives us grounds for embodied recognition, while the scene is ours.',
  ],
  [
    'The relationship need not end with the loss of familiar gestures.',
    'An embrace becomes conceivable again. The text on charity leaves its particular expression open.',
  ],
  [
    'A saint can know a petition before recovering ears. The explanation turns on knowledge in God.',
    'The return of hearing does not make intercession depend on sound crossing space.',
  ],
  [
    'There is still something to await. The soul is naturally ordered to its own body.',
    'That particular longing has reached its end. Love can endure when hope for a future possession has ceased.',
  ],
  [
    'Imagine knowing that friends rejoice without hearing a single voice. Sensory acts require bodily organs.',
    'Now introduce a chorus of distinct voices. The Supplement explicitly considers the physical medium through which the blessed hear one another.',
  ],
  [
    'Separation from the body alone cannot explain the absence of pity. The argument concerns the alignment of the will with justice.',
    'The return of bodily sensitivity sharpens the puzzle. A capacity to sense suffering and a wish to reverse a judgment are different questions.',
  ],
  [
    'Would uninterrupted vision grow stale? In Summa contra Gentiles III.62–63, permanence and the fulfillment of desire belong together. Boredom would imply a good still missing.',
    'A stable end leaves room for bodily acts such as moving from place to place. Lasting fulfillment need not imply a frozen landscape.',
  ],
]
function compare(k) {
  return `<details><summary>Before and after resurrection</summary>
    <b>Separated soul</b><p>${lenses[k][0]}</p>
    <b>Reunited with the body</b><p>${lenses[k][1]}</p>
    <em>Interpretive comparison · <a href="https://www.newadvent.org/summa/2004.htm#article5" target="_blank" rel="noopener">I–II, q. 4, a. 5 ↗</a></em></details>`
}
book.id = 'book'
book.setAttribute('aria-label', 'An Atlas of Heaven')
document.body.append(book)
const button = (action, value, text, on = false, disabled = false) =>
  `<button data-${action}="${value}" aria-pressed="${on}" ${disabled ? 'disabled' : ''}>${text}</button>`
const live = document.createElement('div')
live.className = 'plate-state sr-only'
live.setAttribute('role', 'status')
live.setAttribute('aria-atomic', 'true')
let amount = 65,
  previous = ''
function describePlate() {
  const shared = sharedState(i, k, amount)
  if (shared) return shared.description
  return plateSummary[i][k] + (i === 4 ? ' at the ' + sites[site][2].toLowerCase() : '') + '.'
}
function savePlate() {
  if (!previous) previous = location.hash || '#heaven'
  history.replaceState(null, '', '#atlas/' + i + '/' + k + '/' + amount)
}
book.onclose = () => {
  if (book.open) return
  if (previous && location.hash.startsWith('#atlas/')) history.replaceState(null, '', previous)
  previous = ''
}
book.oninput = (e) => {
  if (e.target.type !== 'range') return
  amount = +e.target.value
  const field = book.querySelector('.field')
  field.innerHTML = figure(i, k, site, from, amount)
  field.setAttribute('aria-label', describePlate())
  e.target.setAttribute('aria-valuetext', describePlate())
  live.textContent = describePlate()
  savePlate()
}
let i = 11,
  k = 0,
  site = 0,
  from = 3
const captions = [
  '',
  '',
  'Move the slider. Only the upper two rows change.',
  'The engraved angel symbolizes a spirit.',
  'Choose a place to apply the angel’s power.',
  'One source · two capacities for vision',
  'Compare what the body can do.',
  'These locations stand for conditions.',
  'Choose Stillness to halt the spheres, then explore the renewed world.',
  'A line marks disclosure. A dimmed listener is excluded.',
  'Choose Grace or Pride. Begin again to explore the other path.',
  'Choose another question about the life of the blessed.',
]
function draw({ samePlate = false } = {}) {
  preloadStudy('atlas')
  const p = plates[i - 1],
    e = p.entries[k]
  const [code, a] = e.ref.split('.')
  const part = { 1: 'I', 2: 'I–II', 3: 'II–II', 5: 'Supplement' }[code[0]]
  const info = sharedState(i, k, amount)
  const description = describePlate()
  const drawing = figure(i, k, site, from, amount)
  const slider = info?.range
    ? `<label class="plate-range">${info.range[0]}<input type="range" aria-valuetext="${description}" min="0" max="100" value="${amount}"></label>`
    : ''

  const locked = (j) => i === 10 && (k === 0 ? j === 3 : k === 2 ? j !== 3 : j !== k)
  // Keep a live region mounted when changing readings or locations.
  let pages = book.querySelector('.pages')
  if (!pages) {
    pages = document.createElement('div')
    pages.className = 'pages'
    book.append(live, pages)
  }
  // Mobile has one scrolling page. Wider layouts scroll the directory,
  // picture and reading separately. Let a new reading begin at the top
  // without moving the controls the reader just used.
  const keep = samePlate ? ['.leaves', '.instrument', '.directory'] : ['.directory']
  const offsets = book.open ? keep.map(selector => pages.querySelector(selector).scrollTop) : []
  pages.innerHTML = `
    <div class="mast"><strong>Aquinas</strong><span>An Atlas of Heaven</span><button data-close aria-label="Close atlas">×</button></div>
    <div class="leaves">
    <div class="directory">${plates.map((v, j) => button('plate', j + 1, `<b>${v.number}</b>${v.title}`, i === j + 1)).join('')}</div>
    <div class="instrument">
      <select aria-label="Choose plate">${plates.map((v, j) => `<option value="${j + 1}" ${i === j + 1 ? 'selected' : ''}>${v.number} · ${v.title}</option>`).join('')}</select>
      <small>Plate ${p.number} &nbsp; ✦ &nbsp; ${p.latin}</small>
      <h2>${p.title}</h2>
      <div class="engraving"><div class="field" role="group" aria-label="${description}">${drawing}</div></div>

      ${key(drawing)}${slider}
      <div class="caption">${captions[i]}</div>
      ${i === 4 ? `<div class="picks">${sites.map((s, j) => button('site', j, s[2], site === j)).join('')}</div><div role="status">One angel at the ${sites[site][2].toLowerCase()}${k === 2 ? ' · second angel excluded' : ''}</div>` : ''}
      <div class="picks">${p.entries.map((v, j) => button('entry', j, v.label, j === k, locked(j) && j !== k)).join('')}</div>
      ${i === 10 && k ? button('restart', 0, '↺ Begin again') : ''}
    </div>
    <div class="folio" tabindex="0" aria-label="Reading">
      <small>${k + 1} / ${p.entries.length} &nbsp; ✦ &nbsp; ${e.label}</small>
      <div aria-live="polite"><h3>${e.question}</h3><p>${e.answer}</p></div>
      <a href="https://www.newadvent.org/summa/${code}.htm#article${a}" target="_blank" rel="noopener">Summa · ${part}, q. ${+code.slice(1)}, a. ${a} ↗</a>
      ${i === 11 ? compare(k) : ''}
      ${argument(e.ref)}
      <details><summary>About this reading</summary>
      <p>${part === 'Supplement' ? 'The Supplement was compiled after Thomas’s death from his earlier commentary on the Sentences.' : 'Thomas Aquinas, Summa Theologiae, ' + part + '.'} The question and commentary are modern interpretations. Imagined sensations, diagrams and experiments are analogies. No eyewitness account is implied.</p>
      <p>Further reading in Aquinas · Summa contra Gentiles III, chs. 51–63 on vision, duration and desire, and De malo, q. 16 on demons.</p></details>
      ${button('plate', p.related, 'Explore ' + plates[p.related - 1].title + ' →')}
    </div></div>`
  offsets.forEach((offset, index) => {
    if (offset) pages.querySelector(keep[index]).scrollTop = offset
  })
  live.textContent = description
  if (slider) setupRange(book.querySelector('input[type="range"]'))
  savePlate()
  book.querySelector('select').onchange = (event) => go(+event.target.value)
}
function go(n) {
  if (n === 1) {
    book.close()
    location.hash = 'orders'
    return
  }
  i = n
  k = 0
  draw()
  book.querySelector('select').focus({ preventScroll: true })
  book.querySelector('.directory [aria-pressed=true]').focus()
}
book.onclick = (event) => {
  const el = event.target.closest('button,[data-site],g[data-entry]')
  if (!el || el.disabled) return
  const d = el.dataset
  if ('part' in d) return choosePart(el)
  const field = book.querySelector('.field')
  if ('view' in d) {
    if (i === 6) k = +d.view === 2 ? 4 : 3
    else if (i === 11) {
      field.innerHTML = heaven.friends(+d.view)
      live.textContent = +d.view ? 'One person is alone with God.' : 'Friends share joy.'
      field.setAttribute('aria-label', live.textContent)
      field.querySelector('button')?.focus({ preventScroll: true })
      return
    } else return
    draw({ samePlate: true })
    book.querySelector('[data-entry][aria-pressed=true]').focus({ preventScroll: true })
    return
  }
  if ('cross' in d || 'touch' in d) {
    field.classList.remove('played')
    void field.offsetWidth
    field.classList.add('played')
    const msg =
      'touch' in d
        ? 'Felt without harm'
        : k === 2
          ? 'Stopped at the wall'
          : 'The body crosses every point'
    field.querySelector('.travel-note,.spot[data-touch] span').textContent = msg
    live.textContent = msg
    return
  }
  if ('replay' in d) {
    field.querySelectorAll('.flow,.wave,.lights use').forEach((node) =>
      node.getAnimations().forEach((a) => {
        a.currentTime = 0
        a.play()
      }),
    )
    return
  }
  if ('close' in d) return book.close()
  if (d.plate) return go(+d.plate)
  if (d.site !== undefined && +d.site !== site) {
    from = site
    site = +d.site
  }
  if (d.entry !== undefined) k = +d.entry
  if (d.restart !== undefined) k = 0
  draw({ samePlate: true })
  book
    .querySelector(
      d.site !== undefined ? 'button[data-site="' + site + '"]' : 'button[data-entry="' + k + '"]',
    )
    .focus({ preventScroll: true })
}
document.querySelector('#atlas').onclick = () => {
  draw()
  book.showModal()
}

export function openPlate(number, entry = 0, value = 65) {
  amount = value
  if (location.hash.startsWith('#atlas/')) previous = '#heaven'
  if (number === 1) return go(1)
  i = number
  k = plates[i - 1].entries[entry] ? entry : 0
  draw()
  book.showModal()
}
