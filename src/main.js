import { createIcons, List, BookOpen, CircleHelp, Minus, Plus, Scan, Maximize2, Minimize2, ArrowLeft, ArrowRight, ChevronRight, X, ArrowUpRight } from 'lucide'
import { subjects, heaven, hierarchies, choirs, details, reference } from './subjects.js'
import { chart, node, image } from './diagram.js'
import { setupGestures } from './gestures.js'
import './style.css'

const icons = { List, BookOpen, CircleHelp, Minus, Plus, Scan, Maximize2, Minimize2, ArrowLeft, ArrowRight, ChevronRight, X, ArrowUpRight }
const $ = selector => document.querySelector(selector)
const map = $('#map')
const dialog = $('dialog')
const content = $('#content')
const steps = $('#steps')
const gestures = setupGestures($('#stage'), map)
let gregory = false
try { gregory = localStorage.getItem('aquinas-order') === 'gregory' } catch {}
let order = choirs(gregory)
let selected = 'seraphim'
let group = order

function draw() {
  map.innerHTML = chart()
  order.forEach((id, rank) => map.append(node(id, rank)))
  for (const id of heaven) map.append(node(id))
  drawSteps()
}

function drawSteps() {
  steps.innerHTML = group.map(id =>
    `<button data-subject="${id}" aria-label="Show ${subjects[id].name}" title="${subjects[id].name}"></button>`
  ).join('')
}

function select(id) {
  selected = id
  const item = details(id, gregory)
  const rank = order.indexOf(id)
  const hierarchy = Math.floor(rank / 3)
  if (!group.includes(id)) {
    group = rank < 0 ? heaven : order
    drawSteps()
  }
  for (const element of document.querySelectorAll('main [data-subject]')) {
    element.setAttribute('aria-pressed', String(element.dataset.subject === id))
  }
  map.querySelectorAll('.band').forEach((band, i) => band.classList.toggle('active', i === hierarchy))
  const target = map.querySelector('[aria-pressed=true]')
  gestures.reveal(target)
  $('.picture').innerHTML = image(id)
  $('#hierarchy').textContent = hierarchies[hierarchy] ?? 'Heaven'
  $('#name').textContent = item.name
  $('#epithet').textContent = item.epithet
  $('#description').textContent = item.text
  $('#cite span').textContent = 'Summa Theologiae ' + reference(item.source).label
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $('.picture').animate([{ opacity: .35, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], 310)
  }
}

function advance(direction) {
  select(group[(group.indexOf(selected) + direction + group.length) % group.length])
}

function focusMode(active) {
  document.body.classList.toggle('focused', active)
  const button = $('#focus')
  button.setAttribute('aria-pressed', active)
  button.title = active ? 'Exit focus mode (F)' : 'Focus mode (F)'
  button.innerHTML = `<i data-icon="${active ? 'Minimize2' : 'Maximize2'}"></i>`
  createIcons({ icons, nameAttr: 'data-icon', root: button })
  gestures.reset()
}

function show(title, html) {
  $('#dialog-title').textContent = title
  content.innerHTML = html
  createIcons({ icons, nameAttr: 'data-icon', root: content })
  if (!dialog.open) dialog.showModal()
  content.scrollTop = 0
}

function index() {
  const row = id => `<button class="row" data-subject="${id}" aria-pressed="${id === selected}">
    ${image(id)} ${subjects[id].name}<i data-icon="ChevronRight"></i></button>`
  show('Index', `
    <div class="switch" role="group" aria-label="Arrangement of choirs">
      <button data-order="dionysius" aria-pressed="${!gregory}">Dionysius</button>
      <button data-order="gregory" aria-pressed="${gregory}">Gregory</button>
    </div>
    <p class="small">Aquinas considers both arrangements. Switch between them to see the Virtues and Principalities exchange places.</p>
    ${hierarchies.map((title, i) => `<h3>${title}</h3>${order.slice(i * 3, i * 3 + 3).map(row).join('')}`).join('')}
    <h3>Heaven</h3>${heaven.map(row).join('')}`)
}

function sourceLink(key) {
  const { url, label, title } = reference(key)
  return `<a class="row" target="_blank" rel="noopener noreferrer" href="${url}">
    <span>${title}<small>Summa Theologiae ${label}</small></span><i data-icon="ArrowUpRight"></i>
  </a>`
}

function citation() {
  const item = details(selected, gregory)
  const { label } = reference(item.source)
  show(item.name, `
    <div class="plate">${image(selected)}</div>
    <h3>Thomas Aquinas</h3>
    <blockquote>“${item.quote}”</blockquote>
    <p class="attribution">Summa Theologiae ${label}</p>
    <h3>Read the article</h3>
    ${sourceLink(item.source)}
    <p class="small">English translation by the Fathers of the English Dominican Province. Full articles open at New Advent and require a connection.</p>
    <button id="all-sources" class="row">All sources <i data-icon="ChevronRight"></i></button>`)
  $('#all-sources').onclick = bibliography
}

function bibliography() {
  show('Sources', `
    <p>The diagram draws on Thomas Aquinas’s <em>Summa Theologiae</em>. Each entry summarizes his reasoning. Select the citation beneath an entry to read his words.</p>
    <h3>Heaven and happiness</h3>
    ${['vision', 'glory', 'blessed', 'empyrean'].map(sourceLink).join('')}
    <h3>The angelic orders</h3>
    ${['order', 'names', 'nature', 'knowledge', 'guardians'].map(sourceLink).join('')}
    <p class="small">Quotations follow the Fathers of the English Dominican Province, second revised edition (1920). Links open New Advent online.</p>`)
}

function help() {
  show('The Order of Heaven', `
    <p>Thomas Aquinas asks what makes us perfectly happy. His answer is the direct vision of God, shared by the blessed and every choir of angels.</p>
    <h3>Reading the diagram</h3>
    <p>The inner circle contemplates God’s designs. The middle circle orders the work. The outer circle carries it out. These rings show relationships. They do not measure distance from God.</p>
    <p>Aquinas understands angels as spirits. The wings, faces and symbols here are artistic interpretations.</p>
    <h3>Explore</h3>
    <p>Choose a choir, the central sun, or one of the two scenes above the rings. Use the arrows to move within a group. Open Index to compare the two arrangements Aquinas discusses or to read about humanity in heaven.</p>
    <p>Pinch, use + and −, or hold Ctrl while scrolling to zoom. Drag the enlarged chart to pan. Use R to reset, F for focus mode, and ← or → to browse.</p>
    <h3>Install and read offline</h3>
    <p>From your browser’s menu, choose Install app or Add to Home Screen. On iPhone or iPad, open Share in Safari first. The diagram, readings and excerpts work offline after the first load.</p>`)
}

$('main').addEventListener('click', event => {
  const button = event.target.closest('[data-subject]')
  if (button) select(button.dataset.subject)
})
content.addEventListener('click', event => {
  const button = event.target.closest('button')
  if (!button) return
  if (button.dataset.subject) {
    dialog.close()
    if (document.body.classList.contains('focused')) focusMode(false)
    select(button.dataset.subject)
  }
  if (button.dataset.order) {
    gregory = button.dataset.order === 'gregory'
    try { localStorage.setItem('aquinas-order', button.dataset.order) } catch {}
    order = choirs(gregory)
    if (!heaven.includes(selected)) group = order
    draw()
    select(selected)
    index()
    $('[data-order][aria-pressed=true]').focus()
  }
})
$('#prev').onclick = () => advance(-1)
$('#next').onclick = () => advance(1)
$('#index').onclick = index
$('#sources').onclick = bibliography
$('#cite').onclick = citation
$('#help').onclick = help
$('#close').onclick = () => dialog.close()
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close()
})
$('#focus').onclick = () => focusMode(!document.body.classList.contains('focused'))
window.addEventListener('keydown', event => {
  if ($('main').hidden || document.querySelector('dialog[open]') || event.altKey || event.metaKey || event.ctrlKey) return
  if (event.key.toLowerCase() === 'f') $('#focus').click()
  if (event.key === 'Escape' && document.body.classList.contains('focused')) focusMode(false)
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault()
    advance(event.key === 'ArrowLeft' ? -1 : 1)
  }
})

createIcons({ icons, nameAttr: 'data-icon' })
draw()
select(selected)
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(error => console.error('Offline setup failed', error))
}
import { start } from './studies/app.js'
start(() => { focusMode(false); gestures.reset() })
