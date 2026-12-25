import { installArt, preloadStudy } from './art.js'
import { setupComparison, setupRange } from '../gestures.js'
import {
  createIcons,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Library,
  CircleHelp,
  X,
  Eye,
  UsersRound,
  Flame,
  PersonStanding,
  Hourglass,
  Sunrise,
  Circle,
  GitFork,
  ArrowLeftRight,
  Triangle,
  Bell,
  Layers,
  Spline,
  Hammer,
  Goal,
  ChevronRight,
  MessageCircle,
  Heart,
} from 'lucide'
import { studies } from './chapters.js'
import { mind } from './mind.js'
import { heaven } from './heaven.js'
import { trinity, causes } from './systems.js'
import { openPlate } from '../atlas.js'
import { plates } from '../plates.js'

import { describe, rangeFor, key, trials } from './state.js'
import { foundation, stage } from './foundations.js'
import { wayLinks } from './experiments.js'
import { runRing, toggleRing, ringRunning, moveMounts, setScale } from './paradox.js'
import { instruments, limitText, plateLabel, questions } from './instruments.js'
import {
  workshopResult,
  argument,
  choosePart,
  excerpt,
  mapLinks,
  related,
  pathLinks,
} from './structure.js'
import './studies.css'
import './language.css'
import './instruments.css'

const icons = {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Library,
  CircleHelp,
  X,
  Eye,
  UsersRound,
  Flame,
  PersonStanding,
  Hourglass,
  Sunrise,
  Circle,
  GitFork,
  ArrowLeftRight,
  Triangle,
  Bell,
  Layers,
  Spline,
  Hammer,
  Goal,
  ChevronRight,
  MessageCircle,
  Heart,
}
const icon = (name) => `<i data-symbol="${name}"></i>`
const paint = (root) => createIcons({ icons, root, nameAttr: 'data-symbol' })
const $ = (s) => document.querySelector(s)
const app = $('#summa')
const modal = document.createElement('dialog')
modal.id = 'study-dialog'
modal.setAttribute('aria-labelledby', 'study-title')
document.body.append(modal)
const keys = Object.keys(studies)
const status = document.createElement('div')
status.className = 'sr-only'
status.setAttribute('role', 'status')
status.setAttribute('aria-atomic', 'true')
document.body.append(status)
function doubleScale() {
  return current.id === 'between' && view === 1
}
function fullRemoval() {
  return (current.id === 'word' || current.id === 'love') && view === 2 && mode === 7
}
function reading() {
  if (stripped && doubleScale())
    return n === 100 && distinction === 100
      ? 'Fully one in essence and really distinct in Person. Neither truth reduces the other.'
      : 'The weights are gone. Move each scale to 100%. The measures describe what you affirm, never degrees of divinity.'
  if (stripped || fullRemoval()) return limitText(current.id, view, n)
  return trials[current.id].result(view, n, mode)
}
function announce() {
  const description = topic === 'trinity' ? reading() : describe(current.id, view, n, mode)
  if (status.textContent !== description) status.textContent = description
  $('.field').setAttribute('aria-label', description)
  for (const input of app.querySelectorAll('input[type=range]')) {
    input.setAttribute(
      'aria-valuetext',
      topic === 'trinity' ? input.value + '% · ' + description : description,
    )
  }
}
function sync() {
  const slider = rangeFor(current.id, view)
  const hasOption = mode !== defaultMode()
  const address = [topic, current.id, view]
  if (slider || hasOption) address.push(slider ? n : 0)
  if (hasOption) address.push(mode)
  if (stripped) {
    address.push('limit')
    if (doubleScale()) address.push(distinction)
  }
  history.replaceState(null, '', '#' + address.join('/'))
}
function defaultMode() {
  return current.id === 'bell' ? 15 : 0
}
const pad = (i) => String(i).padStart(2, '0')
const initial = { universal: 34, image: 40, vision: 76, body: 85, time: 29, world: 0 }
let mode, topic, chapter, view, current, n, resetOrder, stripped, distinction

function show(title, body) {
  modal.innerHTML = `<div class="dialog-bar"><h2 id="study-title">${title}</h2><button aria-label="Close" data-dismiss>${icon('X')}</button></div><div class="scroll">${body}</div>`
  paint(modal)
  modal.showModal()
}
const nature = {
  13: 'Bronze can take a new shape while remaining the same underlying material. When it acquires a new form, the previous lack of that form disappears.',
  18: 'Something capable of becoming a statue cannot turn itself into one merely by having that capacity. A maker must act, and the maker acts toward an end.',
  26: 'The same statue has several causes. The bronze explains what it is made of. The artist explains who brought it about.',
  28: 'The agent brings about the end in reality. The end, as intended, explains why the agent acts at all.',
}
const fromReply = { 1050.2: 3, 1027.1: 2 }
const further = { memory: 11, vision: 5, friends: 11, prayer: 11, body: 6, time: 2, world: 8 }
function source() {
  const ref = current.views[view][3]
  const [key, a] = ref.split('.')
  const supplemental = key[0] === '5',
    principles = key === 'nature'
  const label = principles
    ? 'The Principles of Nature · §' + a
    : 'Summa Theologiae · ' +
      { 1: 'I', 2: 'I–II', 3: 'II–II', 5: 'Supplement' }[key[0]] +
      ', q. ' +
      Number(key.slice(1)) +
      ', a. ' +
      a
  const url = principles
    ? 'https://isidore.co/aquinas/DePrincNaturae.htm'
    : `https://www.newadvent.org/summa/${key}.htm#article${a}`
  const plate = further[current.id]
  const row = plate
    ? Math.max(
        0,
        plates[plate - 1].entries.findIndex((e) => e.ref === ref),
      )
    : 0
  const limit = {
    heaven:
      'Images of light, sound, distance and human faces are visual analogies. Aquinas describes an intellectual vision. The diagrams cannot tell us what that feels like.',
    trinity:
      'The instruments are modern teaching devices. Aquinas uses the inner word and love as analogies. In us they are passing acts. In God the Word and Love are Persons who subsist. Remove the apparatus to see what survives the comparison. Lilac cords trace origin without a beginning in time or a difference in rank. Blue sparks mark knowledge, coral marks action or inclination, and dashed cream lines guide measurement. These studies explore Aquinas’s Latin account of a revealed doctrine.',
    mind: 'The candlelit lesson and the Euclidean proof are examples devised for this study. Every picture of a triangle has a particular shape. Aquinas distinguishes the image used in thought from the universal grasped by the intellect.',
    foundations:
      'These experiments are modern, apart from the staff, the archer and the healthy body, which are Aquinas’s own. Each one tests a premise of an argument. None of them proves the conclusion, and each of the Five Ways rests on premises that a reader may question.',
    causes:
      'Aquinas uses a bronze statue. The bell is a new example. Each comparison varies one condition in an imagined workshop. The glow and waves are schematic.',
  }[topic]
  show(
    'Read Aquinas',
    `
    <h3>${label}${fromReply[ref] ? ' · Reply to objection ' + fromReply[ref] : ''}</h3>
    ${principles ? '<p>Paraphrase</p>' : ''}
    <blockquote>${principles ? nature[a] : '“' + excerpt(current.views[view][4] || ref, view) + '”'}</blockquote>
    <p class="credit">${supplemental ? 'The Supplement was compiled after Aquinas’s death from his earlier commentary on the Sentences. ' : ''}${principles ? 'Full translation by R. A. Kocourek.' : 'English translation by the Fathers of the English Dominican Province, via New Advent.'}</p>
    <a class="row" href="${url}" target="_blank" rel="noopener">Full text online ${icon('ArrowUpRight')}</a>
    ${current.id === 'time' ? '<p>The image of a center present to the whole circumference comes from <i>Summa contra Gentiles</i> I, ch. 66. The other two rows are teaching examples.</p>' : ''}
    ${argument(ref, view)}
    <h3>Reading the image</h3><p>${limit}</p>
    ${plate ? `<button class="row" data-open="${plate}" data-row="${row}">Explore ${plates[plate - 1].title} ${icon('ChevronRight')}</button>` : ''}`,
  )
}

function library() {
  show(
    'Library',
    `<label>Search the visual studies and atlas<input type="search" placeholder="Try memory, angels or love" id="lookup"></label>${mapLinks()}<div id="matches"></div>`,
  )
  const list = []
  for (const [id, study] of Object.entries(studies)) {
    study.chapters.forEach((c, j) =>
      c.views.forEach(([name, title, body], k) => {
        list.push([
          study.title,
          c.name + ' · ' + name,
          title.replace('<br>', ' ').replace(/<[^>]*>/g, ''),
          `data-link="${id}/${c.id}/${k}"`,
          body,
          !k,
        ])
      }),
    )
  }
  for (const [i, p] of plates.entries()) {
    list.push([
      'Atlas of Heaven',
      p.number,
      p.title,
      `data-open="${i + 1}"`,
      i === 0 ? 'choirs angels hierarchy' : '',
      true,
    ])
    p.entries?.forEach((e, j) =>
      list.push([
        'Atlas of Heaven',
        p.title,
        e.question,
        `data-open="${i + 1}" data-row="${j}"`,
        e.answer + ' ' + e.label,
        false,
      ]),
    )
  }
  function filter() {
    let last = ''
    const value = $('#lookup').value.trim().toLowerCase()
    const rows = list.filter(([group, label, title, action, extra, main]) =>
      value ? [group, label, title, extra].join(' ').toLowerCase().includes(value) : main,
    )
    $('#matches').innerHTML =
      rows
        .map(([group, label, title, action]) => {
          const heading = last === group ? '' : '<h3>' + group + '</h3>'
          last = group
          return (
            heading +
            `<button class="row" ${action}><span><small>${label}</small>${title}</span>${icon('ChevronRight')}</button>`
          )
        })
        .join('') || '<p>No matching readings.</p>'
    paint($('#matches'))
  }
  filter()
  $('#lookup').oninput = filter
}
function explain() {
  show(
    'A Visual Summa',
    `<p>Explore Thomas Aquinas through illustrated questions. Choose a study at the top, then a subject along the bottom. The glowing points, labels and sliders let you change an example.</p>
    <h3>How to read it</h3><p>The short answers are interpretations. Read Aquinas opens the passage behind each example. Library includes a searchable atlas of heaven with 11 plates, objections and replies.</p>
    <h3>Navigation</h3><p>Use the left and right arrows to change chapters. Tab reaches each control. Escape closes a reading. Copy the page address to save a question and slider setting. Teal identifies selections. Gold marks the divine in diagrams. Blue dotted paths convey knowledge, paired lilac lines show origin, and coral lines trace causes. Engravings set the scene. An illustrative model translates a claim into a picture.</p>
    <h3>Offline use</h3><p>After the first full load the artwork and excerpts work offline. Install from your browser menu or choose Add to Home Screen. Full texts open online.</p>
    <button class="row" data-open="1">Explore the angelic orders ${icon('ArrowRight')}</button>`,
  )
}
modal.onclick = (e) => {
  if (e.target === modal || e.target.closest('[data-dismiss]')) return modal.close()
  const el = e.target.closest('button')
  if (!el) return
  const d = el.dataset
  if ('part' in d) return choosePart(el)
  if ('map' in d) {
    $('.concepts').outerHTML = mapLinks(+d.map)
    $('.concepts').open = true
    $('[data-map="' + d.map + '"]').focus({ preventScroll: true })
    return
  }
  if (d.open) {
    modal.close()
    openPlate(+d.open, +d.row || 0)
  }
  if (d.link) {
    modal.close()
    location.hash = d.link
  }
}

function header() {
  return `<div class="masthead">
    <a class="wordmark" href="#heaven"><img src="./sun.svg" alt="">Aquinas</a>
    <div class="subjects" role="navigation" aria-label="Studies">${keys.map((k) => `<a href="#${k}" ${topic === k ? 'aria-current="page"' : ''}>${studies[k].title}</a>`).join('')}</div>
    <div class="reference"><button data-library aria-label="Library" aria-haspopup="dialog">${icon('Library')}Library</button><button aria-label="About and help" data-about>${icon('CircleHelp')}</button></div>
  </div>`
}
function steps() {
  const chapters = studies[topic].chapters
  return `<div class="chapters" role="navigation" aria-label="Chapters">
    <button class="step" data-step="-1" aria-label="Previous chapter">${icon('ArrowLeft')}</button>
    <div class="rail">${chapters.map((c, j) => `<button data-chapter="${j}" ${chapter === j ? 'aria-current="step"' : ''}>${icon(c.icon)}<span>${c.name}</span></button>`).join('')}</div>
    <button class="step" data-step="1" aria-label="Next chapter">${icon('ArrowRight')}</button>
  </div>`
}
function picture() {
  const id = current.id

  if (topic === 'foundations') return foundation(id, view, n, mode)
  if (topic === 'mind') return mind(id, view, n)
  return topic === 'heaven'
    ? heaven[id](view, n)
    : topic === 'trinity'
      ? trinity(id, view, mode, n, stripped)
      : causes(id, view, mode)
}
function controls() {
  const id = current.id
  const next = (what, action) =>
    `<button class="begin" ${action}>${what} ${icon('ArrowRight')}</button>`
  if (id === 'vision' && !view) return next('Explore the vision', 'data-view="1"')
  if (id === 'bell')
    return (
      '<p class="result">' + workshopResult(mode) + '</p>' + next('Restore all four', 'data-reset')
    )

  if (id === 'body' && !view) return next('Restore the body', 'data-view="1"')
  const range =
    stripped && id === 'four' ? ['Seek an earlier instant', 'Now', 'Earlier'] : rangeFor(id, view)
  const trial = trials[id]
  const options = stripped ? '' : (trial?.controls(view, mode, n) ?? '')
  const result = trial ? `<p class="result found">${reading()}</p>` : ''
  let remove = ''
  if (topic === 'trinity') {
    const [, action] = instruments[id]
    const label = stripped
      ? 'Restore the model'
      : fullRemoval()
        ? 'Restore the limits'
        : view === 2 && (id === 'word' || id === 'love')
          ? 'Remove all limits'
          : id === 'insight' && view === 1
            ? 'Show the rule'
            : action
    remove = `<button class="strip" data-strip aria-pressed="${stripped || fullRemoval()}">${icon('Layers')}${label}</button>`
  }
  const path =
    id === 'path'
      ? `<button class="enter" data-link="${pathLinks[view]}">Open this stage ${icon('ArrowRight')}</button>`
      : ''
  const measure = ([label, a, b], value, second = false) =>
    `<label class="measure"><span>${label}${doubleScale() ? '<output>' + value + '%</output>' : ''}</span><input type="range" aria-label="${label}" min="0" max="100" value="${value}" ${second ? 'data-distinction' : ''}><small>${a}</small><small>${b}</small></label>`
  let slider = range && (!stripped || doubleScale() || id === 'four') ? measure(range, n) : ''
  if (doubleScale()) slider += measure(['Distinction', '0%', '100%'], distinction, true)
  const views =
    current.views.length > 1
      ? `<div class="choices views">${current.views.map(([name], i) => `<button data-view="${i}" aria-pressed="${view === i}">${name}</button>`).join('')}</div>`
      : ''
  const choices =
    id === 'word' && view === 0 && !stripped
      ? '<div class="sayings">' + options + '</div>'
      : options
  return views + choices + slider + remove + result + path
}
function paintStudy(focus) {
  // Moving pictures need a way to stop them.
  const motion =
    current.id === 'one' && !stripped
      ? `<button class="read" data-play>${ringRunning() ? 'Pause' : 'Play'} the ring</button>`
      : ''
  const [, heading, description] = current.views[view]
  const model = topic === 'trinity' ? plateLabel(current.id, view, stripped || fullRemoval()) : ''
  app.classList.toggle('apparatus', topic === 'trinity')
  preloadStudy(topic)
  const drawing = picture()
  const cover = current.id === 'vision' && !view
  app.dataset.scene = current.id
  app.innerHTML =
    header() +
    `
  <div class="study ${cover ? 'cover' : ''} ${trials[current.id] ? 'trial' : ''}" role="main" aria-labelledby="question">
    <div class="art"><div class="field" role="group">${drawing}</div>${key(drawing, model)}</div>
    <div class="essay">
      <div class="rubric">${pad(chapter + 1)} <b></b> ${current.rubric}</div>
      <div class="words" aria-live="polite" aria-atomic="true"><h1 id="question" tabindex="-1">${stripped || fullRemoval() ? questions[current.id] : heading}</h1><p${stripped || fullRemoval() ? ' hidden' : ''}>${description}</p></div>
      <div class="interact">${controls()}</div>
      <div class="extras"><button class="read" data-source aria-haspopup="dialog">${icon('BookOpen')} Read Aquinas</button>${motion}${related(current.id)}</div>
    </div>
  </div>` +
    steps()
  paint(app)
  announce()
  if (current.id === 'one') runRing($('.field'))
  const sliders = app.querySelectorAll('input[type="range"]')
  const control = sliders[0]
  if (control) {
    const field = $('.field')
    field.classList.add('draggable')
    field.title = topic === 'trinity' ? control.getAttribute('aria-label') : 'Drag to compare'
    // Writing history can invalidate every relative resource on a slow phone.
    // Commit the link once per gesture. Native change also fires on keyboard steps.
    const commit = topic === 'foundations' || trials[current.id] ? sync : null
    for (const input of sliders) {
      setupRange(input)
      input.onchange = commit
    }
    const movePointer = (event) => {
      const rect = field.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width

      let value = x
      if (current.id === 'three') {
        // Either carriage can be pushed inward to the central registration mark.
        value = 1 - Math.abs(x * 600 - 300) / 162
      } else if (current.id === 'one') {
        value = 2 * Math.abs(x - 0.5)
      } else if (topic === 'mind') {
        value = (x * 600 - 130) / 340
      }
      control.value = String(Math.round(100 * value))
      if (Number(control.value) !== n) control.dispatchEvent(new Event('input', { bubbles: true }))
    }
    setupComparison(field, movePointer, commit)
  }
  document.title = 'Aquinas · ' + studies[topic].title + ' · ' + current.name
  const active = $('.rail [aria-current]')
  const rail = $('.rail')
  rail.scrollLeft = active.offsetLeft - (rail.clientWidth - active.clientWidth) / 2
  if (focus) ($(focus) || $('#question')).focus({ preventScroll: true })
}
function route() {
  const segments = location.hash.slice(1).split('/')
  const [part, id, state, amount, option] = segments
  const order = part === 'orders'
  document.querySelectorAll('dialog[open]').forEach((dialog) => dialog.close())
  app.hidden = order
  $('main').hidden = $('#order-bar').hidden = !order
  if (order) {
    document.title = 'Aquinas · The Order of Heaven'
    preloadStudy('orders')
    resetOrder()
    return
  }
  topic = keys.includes(part) ? part : 'heaven'
  const chapters = studies[topic].chapters
  chapter = Math.max(
    0,
    chapters.findIndex((c) => c.id === id),
  )
  current = chapters[chapter]
  view = Number.isInteger(+state) && current.views[+state] ? +state : 0
  n = startingPoint()
  if (rangeFor(current.id, view) && /^\d{1,3}$/.test(amount)) n = Math.min(100, +amount)
  const maxOption = trials[current.id]?.most[view] ?? (current.id === 'bell' ? 15 : 0)
  mode = /^\d{1,2}$/.test(option) && +option <= maxOption ? +option : defaultMode()
  const cut = segments.indexOf('limit', 3)
  stripped = topic === 'trinity' && cut >= 3 && !fullRemoval()
  distinction =
    doubleScale() && stripped && /^\d{1,3}$/.test(segments[cut + 1])
      ? Math.min(100, +segments[cut + 1])
      : 100 - n
  paintStudy()
  if (part === 'atlas' && Number.isInteger(+id) && +id >= 2 && +id <= plates.length)
    openPlate(+id, +state, /^\d{1,3}$/.test(amount) ? Math.min(100, +amount) : 65)
}
function startingPoint() {
  if (doubleScale()) return 50
  return current.id === 'world' && view ? 100 : (initial[current.id] ?? 0)
}
function move(i) {
  const list = studies[topic].chapters
  const next = topic + '/' + list[(i + list.length) % list.length].id
  if (location.hash.slice(1) === next) return change(0)
  location.hash = next
}
function change(v) {
  view = v
  stripped = stripped && current.id === 'four'
  if (current.id === 'world' || (trials[current.id] && !['four', 'three'].includes(current.id)))
    n = startingPoint()
  mode = defaultMode()
  distinction = 100 - n
  sync()
  paintStudy('.choices [data-view="' + view + '"]')
}
function act(el) {
  const d = el.dataset
  if (d.link) {
    location.hash = d.link
    return
  }
  if (d.open) return openPlate(+d.open, +d.row || 0)
  if ('reset' in d) {
    mode = 15
    sync()
    return paintStudy('[data-reset]')
  }
  if ('cause' in d) {
    mode ^= 1 << Number(d.cause)
    sync()
    return paintStudy('[data-cause="' + d.cause + '"]')
  }
  if ('say' in d || 'thing' in d) {
    const m = mode < 6 ? mode : 0
    mode = 'say' in d ? +d.say + 3 * Math.floor(m / 3) : (m % 3) + 3 * +d.thing
    sync()
    return paintStudy('say' in d ? '[data-say="' + d.say + '"]' : '[data-thing="' + d.thing + '"]')
  }
  if ('strip' in d) {
    if (fullRemoval()) mode = 0
    else stripped = !stripped
    if (!stripped) distinction = 100 - n
    sync()
    return paintStudy('[data-strip]')
  }
  if ('limit' in d) {
    mode ^= 1 << Number(d.limit)
    sync()
    return paintStudy('[data-limit="' + d.limit + '"]')
  }
  if ('mode' in d) {
    mode = +d.mode
    sync()
    return paintStudy(d.pick ? `[data-pick="${d.pick}"]` : '[data-mode="' + d.mode + '"]')
  }
  if ('play' in d) {
    toggleRing($('.field'))
    el.textContent = (ringRunning() ? 'Pause' : 'Play') + ' the ring'
    return
  }
  if ('friendship' in d) {
    location.hash = 'heaven/friends'
    return
  }
  if ('source' in d) return source()
  if ('library' in d) return library()
  if ('about' in d) return explain()
  if ('orders' in d) {
    location.hash = 'orders'
    return
  }
  if ('step' in d) return move(chapter + Number(d.step))
  if ('chapter' in d) return move(+d.chapter)
  if ('view' in d) return change(+d.view)
  const field = $('.field')
  if ('replay' in d) {
    field.querySelectorAll('.flow,.wave,.lights use').forEach((node) =>
      node.getAnimations().forEach((a) => {
        a.currentTime = 0
        a.play()
      }),
    )
  }
  if ('cross' in d || 'strike' in d || 'touch' in d) {
    field.classList.remove('played')
    void field.offsetWidth
    field.classList.add('played')
    if ('touch' in d) {
      status.textContent = 'Touch is felt without harm.'
      el.querySelector('span').textContent = 'Felt without harm'
      return
    }
    const msg =
      'cross' in d
        ? view === 4
          ? 'Stopped at the wall'
          : 'The body crosses every point'
        : view
          ? 'Wax dampens the vibration'
          : 'Bronze sustains the vibration'
    field.querySelector('.travel-note').textContent = msg
    field.classList.toggle('muted', current.id === 'matter' && view === 1)
  }
}

export function start(reset) {
  installArt()
  resetOrder = reset
  route()
  window.addEventListener('hashchange', () => {
    route()
    window.scrollTo(0, 0)
    if (!app.hidden && !$('dialog[open]')) $('#question').focus({ preventScroll: true })
  })
  app.onclick = (event) => {
    const el = event.target.closest('button')
    if (el) act(el)
  }
  app.oninput = (event) => {
    if (event.target.type !== 'range') return
    const previous = n
    const value = Number(event.target.value)
    if (doubleScale()) {
      ;[n, distinction] = setScale(
        n,
        distinction,
        'distinction' in event.target.dataset,
        value,
        stripped,
      )
      app.querySelector('input[type=range]').value = n
      app.querySelector('[data-distinction]').value = distinction
      app
        .querySelectorAll('.measure output')
        .forEach((output, i) => (output.textContent = (i ? distinction : n) + '%'))
    } else n = value
    if (current.id === 'world' && view !== Number(n >= 50)) {
      view = Number(n >= 50)
      const [, heading, desc] = current.views[view]
      $('#question').innerHTML = heading
      $('.words p').textContent = desc
      for (const b of app.querySelectorAll('.choices button'))
        b.setAttribute('aria-pressed', +b.dataset.view === view)
    }
    if (current.id === 'world') {
      $('.reveal').style.clipPath = 'inset(0 ' + (100 - n) + '% 0 0)'
      $('.divide').style.left = n + '%'
      $('.legend').textContent =
        n > 70
          ? 'Renewed earth · The elements shine'
          : n < 30
            ? 'Present earth · Life and decay'
            : 'Renewed earth   ◂    ▸   Present earth'
    } else if (current.id === 'body') {
      $('.embodied').style.setProperty('--shine', n / 100)
    } else if (current.id === 'one') {
      moveMounts($('.optical-plate'), n)
    } else if (!stripped) {
      // These two sliders have discrete pictures but continuous read-outs.
      const step = current.id === 'act' ? stage : current.id === 'ways' && !view ? wayLinks : null
      if (!step || step(previous) !== step(n)) {
        const drawing = picture()
        $('.field').innerHTML = drawing
        if (topic === 'trinity' && ['love', 'four'].includes(current.id)) {
          const legend = key(drawing, plateLabel(current.id, view, false))
          if ($('.art .drawing-key').outerHTML !== legend) $('.art .drawing-key').outerHTML = legend
        }
      }
    }
    const trial = trials[current.id]
    if (trial) {
      const result = reading()
      if ($('.result').innerHTML !== result) $('.result').innerHTML = result
    }
    if (topic !== 'foundations' && !trial) sync()
    announce()
  }
  window.addEventListener('keydown', (event) => {
    if (
      app.hidden ||
      $('dialog[open]') ||
      event.target.matches('input') ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    )
      return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      move(chapter + (event.key === 'ArrowLeft' ? -1 : 1))
    }
  })
}
