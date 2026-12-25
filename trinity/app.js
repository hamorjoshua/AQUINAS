import { clamp, cord, ease, ENDS, meet, meeting, mix, PEAR, place, reach, RING, SCALE, SPEED, BANDS, strokes, THINGS } from './geometry.js'
import { LIMITS, PERSONS, steps } from './steps.js'

const $ = id => document.getElementById(id)
const START = { near: 50, nudged: false, closed: false, know: 100, object: 'pear', gone: [], join: 0, follow: '', alone: false, picks: [], merged: [], tried: '', world: false, tookBack: false, person: '' }
const state = { step: 0, ...structuredClone(START) }
const at = id => steps[state.step].id === id, past = id => state.step >= steps.findIndex(s => s.id === id)
const still = matchMedia('(prefers-reduced-motion: reduce)')
const now = {}, trail = []
let time = 0, last = 0, bump = 0, nudge = 0

const node = (id, kind, attrs = '') => `<${kind} id="${id}" ${attrs}></${kind}>`
const word = (id, text = '') => `<text id="${id}">${text}</text>`
const hash = Array.from({ length: 21 }, (_, i) => `M0 ${-150 + i * 15}l9 -9`).join('')
const small = () => { let d = ''; for (let i = 0; i < 36; i++) { const a = i / 18 * Math.PI, c = Math.cos(a), s = Math.sin(a); d += `M${(15 * c).toFixed(1)} ${(15 * s).toFixed(1)}L${(27 * c).toFixed(1)} ${(27 * s).toFixed(1)}` } return d }
const NAMES = { speaks: 'Speaks', spoken: 'Is spoken', breathes: 'Breathes', breathed: 'Is breathed' }
const SPOT = { speaks: [-170, -120], spoken: [170, -120], breathes: [0, 14], breathed: [0, 176] }

const MIND = 84
const cords = id => [0, 1, 2].map(n => `<path id="${id}${n}" class="cord"/>`).join('')

function draw() {
  $('stage').innerHTML = `
  <defs>
    <marker id="tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 10 5 0 10z" class="blue"/></marker>
    <marker id="tip-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 10 5 0 10z" class="red"/></marker>
    <clipPath id="in"><circle id="in-edge"/></clipPath>
  </defs>
  <g id="scene">
    ${node('like', 'g')}
    <g id="glass"><rect x="-4" y="-150" width="8" height="300"/><path d="${hash}" transform="translate(5)"/></g>
    <g id="sight">${[0, 1, 2].map(n => `<path id="ray${n}"/>`).join('')}</g>
    <g id="you">${node('self', 'path', 'class="self"')}</g>
    <circle id="mind"/>
    <g id="thing"><path class="self" d="${PEAR}"/></g>
    <g id="haloes">${cords('under')}</g>${cords('red')}
    <g id="idea"><path class="image" d="${PEAR}"/></g>
    <g id="word">${node('image', 'path', 'class="image"')}</g>
    <path id="from" class="from" marker-end="url(#tip)"/>
    <path id="made-under" class="under"/><path id="made" class="from" marker-end="url(#tip)"/>
    <g id="riders">${node('tail', 'path', 'class="tail"')}<circle id="dot" r="11"/></g>
  </g>
  <g id="world">${[0, 1, 2].map(n => `<circle id="go${n}" class="cord"/>`).join('')}${THINGS.map((x, i) => `<path id="x${i}" class="made" d="${x.d}"/>`).join('')}</g>
  <g id="twin">${node('ring2', 'path', 'class="self"')}${node('pulse2', 'path', 'class="cord"')}<circle id="dot2" r="16"/></g>
  <g id="ends">
    <path id="speak" class="from" marker-end="url(#tip)"/><path id="fork1" class="breath"/><path id="fork2" class="breath"/><path id="breath" class="breath" marker-end="url(#tip-red)"/>
    ${ENDS.map(e => `<g id="e-${e}" class="end" data-end="${e}"><circle r="44" class="hit"/><circle r="34" class="picked"/><path d="${small()}"/></g>`).join('')}
    ${ENDS.map(e => word('n-' + e)).join('')}
  </g>
  ${word('t-self')}${word('t-image')}${word('t-from', 'from')}${word('t-like', 'like')}${word('t-pull', 'pull')}${word('t-ring')}${word('t-mind', 'in your mind')}${word('t-thing', 'outside you')}`
}

// Where the drawing is heading for the current step.
function aim() {
  const free = past('one'), gone = k => +(free || (at('limits') && state.gone.includes(k)))
  const mind = at('word') || at('pull') || at('self') || (at('limits') && !gone('sketch'))
  const outside = at('word') || at('pull') || (at('self') && state.object === 'pear')
  const know = at('pull') ? state.know / 100 : past('pull') ? 1 : 0
  return {
    gap: at('image') ? mix(76, 12, state.near / 100) : 36,
    mind: +mind, outside: +outside, know, clear: at('pull') ? .08 + .92 * know : 1,
    sight: +(outside && !(at('word') && state.closed)), cord: +past('pull'), loop: +(past('self') && !outside && mind),
    whole: gone('side'), late: 1 - gone('after'), real: gone('sketch'), glass: +at('image'),
    join: at('one') ? state.join / 100 : at('three') || at('four') || at('out') ? 1 : 0,
    turn: +free, one: 1, two: at('three') && state.alone ? 0 : 1,
    cw: +(at('three') && state.follow === 'speaks'), ccw: +(at('three') && state.follow === 'spoken'),
    breath: at('three') ? +(state.follow === 'breath') : at('one') ? 1 - .75 * ease(state.join / 60) : 1,
    pair: +!at('four'), half: +at('both'), ends: +at('four'), shrink: +at('out'), world: +(at('out') && state.world),
    m1: +state.merged.includes('speaks'), m2: +state.merged.includes('spoken'),
    on1: !state.person || state.person === 'father' ? 1 : .13, on2: !state.person || state.person === 'son' ? 1 : .13, on3: !state.person || state.person === 'spirit' ? 1 : .13
  }
}

const set = (id, attrs) => { const e = $(id); for (const k in attrs) e.setAttribute(k, attrs[k]) }
const label = (id, x, y, o, text) => { set(id, { x: x.toFixed(1), y: y.toFixed(1), opacity: o.toFixed(2) }); if (text !== undefined && $(id).textContent !== text) $(id).textContent = text }
const arc = (r, a, b) => `M${r * Math.cos(a)} ${r * Math.sin(a)}A${r} ${r} 0 0 ${b > a ? 1 : 0} ${r * Math.cos(b)} ${r * Math.sin(b)}`

// Points along the pull: out to the thing itself, or round and back to you.
const reachOut = (s, heart, pear, know, n) => [mix(heart[0], pear[0], s), mix(heart[1], pear[1], s) + Math.sin(s * Math.PI) * (1 - know) * (66 + n * 9)]
const comeBack = (s, [x, y]) => {
  const a = Math.PI / 2 - s * Math.PI * 2, off = Math.min(s, 1 - s) * Math.PI * 2, r = MIND + 15 + 74 * Math.exp(-off * off / .16)
  return [x + r * Math.cos(a), y + r * Math.sin(a)]
}

function paint() {
  const v = now, narrow = innerWidth < 640, tag = narrow ? 25 : 19, t = time, live = still.matches ? 0 : 1
  const sway = at('limits') ? Math.sin(time * 1.5) * 13 * live : 0
  const gap = v.gap + sway
  trail.push([time, gap]); while (trail.length > 2 && trail[1][0] < time - .55) trail.shift()
  const gap2 = mix(gap, trail[0][1], v.late) - nudge
  const j = meeting(v.join), M = ease(v.mind), O = ease(v.outside), L = ease(v.loop)

  const s = mix(mix(1, .56, v.half), .5, v.shrink), ox = -148 * v.half, oy = -20 * v.half
  set('scene', { transform: `translate(${ox} ${oy}) scale(${s})`, opacity: v.pair })

  // You are the whole head. The mind is an opening in it, and moves with you.
  const lean = O * v.know * 34 * v.cord, big = mix(1, 1.62, M), centre = gap + 48 * SCALE
  const youX = mix(-centre, -122 + lean - sway, M), youY = 14 * M, P = SCALE * big
  const on = (x, y) => [youX + (x - 48) * P, youY + (y - 59) * P]
  const mind = on(43, 32), r = MIND * M
  set('you', { transform: `translate(${youX + centre * big} ${youY}) scale(${big})`, opacity: v.on1 })
  set('self', { d: strokes(-1, { gap, join: v.join, t, one: v.one * v.turn, two: v.two * v.turn }) })
  set('mind', { cx: mind[0], cy: mind[1], r, opacity: M }); set('in-edge', { cx: mind[0], cy: mind[1], r: Math.max(.1, r) })

  // The word of yourself: on the glass, then in the mind, then as real as you.
  const wordAt = gap2 + 48 * SCALE, w = mix(1, .41, M), late = (gap - gap2) * M
  const wx = mix(wordAt, mind[0] + late, M), wy = mix(0, mind[1] - 16, M)
  set('word', { transform: `translate(${wx - wordAt * w} ${wy}) scale(${w})`, opacity: 1 - O })
  set('image', { d: strokes(1, { gap: gap2, whole: v.whole, weight: mix(mix(.62, 1, M), 1, v.real), join: v.join, t, one: v.one * v.turn, two: v.two * v.turn }), opacity: v.on2 * (1 - ease((v.join - .9) * 10)) * mix(.85, 1, v.real) })
  $('image').style.fill = `color-mix(in srgb, var(--ink) ${Math.round(j * 100)}%, var(--blue))`

  // A thing outside, and the word of it.
  const pear = [mix(330, 205, O), 34], eye = on(80, 42)
  set('thing', { transform: `translate(${pear}) scale(1.25)`, opacity: O })
  set('idea', { transform: `translate(${mind[0]} ${mind[1] - 16}) scale(.8)`, opacity: O * v.clear })
  set('sight', { opacity: O * v.sight }); [-56, 0, 56].forEach((y, n) => set('ray' + n, { d: `M${eye}L${pear[0] - (y > 0 ? 40 : 14)} ${pear[1] + y}` }))

  // The mirror: point for point alike, and one from the other.
  const G = v.glass * (1 - M)
  set('glass', { opacity: G }); set('like', { opacity: G })
  $('like').innerHTML = [[36, 84], [54.5, 95], [64.5, 89.5], [80, 85]].map(([y, x]) => `<path d="M${-reach(x, gap)} ${place(y)}H0"/><path class="dots" d="M0 ${place(y)}H${reach(x, gap2)}"/>`).join('')
  const top = place(0) - 12, x1 = -reach(52, gap), x2 = reach(52, gap2), arrow = (1 - M) * (1 - ease(v.join * 2.4))
  set('from', { d: `M${x1} ${top}C${x1 * .7} ${top - 62} ${x2 * .7} ${top - 62} ${x2} ${top}`, opacity: arrow * v.on2, 'stroke-dasharray': v.late > .5 ? '10 8' : 'none', 'stroke-dashoffset': -time * 34 * live })
  // In the mind, the word still comes from you.
  const a0 = [mind[0] - 92, mind[1] + 134], a1 = [mind[0] - 50, mind[1] + 58], up = `M${a0}L${a1}`
  set('made', { d: up, opacity: M * v.clear, 'stroke-dasharray': v.late > .5 ? '10 8' : 'none', 'stroke-dashoffset': -time * 34 * live }); set('made-under', { d: up, opacity: M * v.clear })

  // The pull runs from you to what you love, wherever that is.
  const heart = on(62, 109), end = [pear[0] - 42, pear[1] + 44]
  for (let n = 0; n < 3; n++) {
    const shake = (q, k) => live * v.know * Math.sin(q * Math.PI * k) * Math.cos(SPEED * 2 * t) * (1 + n * 1.5)
    let d = ''
    if (M > .001) {
      const pts = cord(n - 1, { gap, lag: gap2, know: 1, t, live }).slice(1).split('L')
      for (let i = 0; i <= 120; i++) {
        const q = i / 120, A = reachOut(q, heart, end, v.know, n), B = comeBack(q, mind), C = pts[i].split(' ').map(Number)
        A[1] += shake(q, 4); B[0] += shake(q, 8) * Math.cos(q * 6.28); B[1] += shake(q, 8) * Math.sin(q * 6.28)
        const m = i2 => mix(C[i2], mix(A[i2], B[i2], L), M)
        d += `${i ? 'L' : 'M'}${m(0).toFixed(1)} ${m(1).toFixed(1)}`
      }
    } else d = cord(n - 1, { gap, lag: gap2, know: 1, join: v.join, t, one: v.one, two: v.two, live })
    set('red' + n, { d, opacity: v.cord * v.on3 * mix(1, v.breath, clamp(v.join * 1.4)) }); set('under' + n, { d })
  }
  set('haloes', { opacity: M * v.cord })

  // Going outward, the breath arrives and a thing is there.
  set('world', { opacity: v.shrink })
  for (let n = 0; n < 3; n++) { const far = 118 + ((time * .28 + n / 3) % 1) * 190; set('go' + n, { r: far.toFixed(1), opacity: (live * v.world * Math.min(1, (308 - far) / 120)).toFixed(2) }) }
  THINGS.forEach((x, i) => $('x' + i).setAttribute('opacity', clamp((v.world * 330 - x.far) / 26).toFixed(2)))

  // Riders on the ring. Each follows one of the two turnings all the way round.
  const way = v.cw >= v.ccw ? 1 : -1, ride = Math.max(v.cw, v.ccw), R = RING.outer + 24
  const crest = way * SPEED * t / BANDS - Math.PI * 2 / BANDS * 2
  set('riders', { opacity: ride, class: way > 0 ? 'ink' : 'blue' })
  set('dot', { cx: R * Math.cos(crest), cy: R * Math.sin(crest) }); set('tail', { d: arc(R, crest - way * .95, crest) })

  // The two pictures side by side.
  set('twin', { opacity: v.half, transform: 'translate(158 -20) scale(.56)' })
  if (v.half > .01) {
    const who = state.person, w = who === 'son' ? -1 : 1, c2 = w * SPEED * t / BANDS - Math.PI * 2 / BANDS * 2
    set('ring2', { d: strokes(-1, { gap: 0, join: 1, t }) }); set('pulse2', { d: cord(0, { gap: 0, join: 1, t, live }), opacity: v.on3 })
    set('dot2', { cx: R * Math.cos(c2), cy: R * Math.sin(c2), opacity: who === 'father' || who === 'son' ? 1 : 0, class: who === 'son' ? 'blue' : 'ink' })
  }

  // Four ends, and the ones that turn out to belong together.
  set('ends', { opacity: v.ends }); $('ends').style.pointerEvents = v.ends > .5 ? '' : 'none'
  if (v.ends > .01) {
    const pos = { ...SPOT }, pull = Math.sin(Math.PI * bump) * .27, [p, q] = state.picks
    if (bump && p && q) for (const [e, f] of [[p, q], [q, p]]) pos[e] = SPOT[e].map((c, i) => mix(c, SPOT[f][i], pull))
    const m = Math.max(v.m1, v.m2), first = v.m1 >= v.m2 ? 'speaks' : 'spoken'
    const home = pos.breathes, src = home.map((c, i) => mix(c, pos[first][i], ease(m)))
    const cut = (A, B, r = 36, r2 = 42) => { const l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; return `M${A[0] + (B[0] - A[0]) * r / l} ${A[1] + (B[1] - A[1]) * r / l}L${B[0] - (B[0] - A[0]) * r2 / l} ${B[1] - (B[1] - A[1]) * r2 / l}` }
    set('speak', { d: cut(pos.speaks, pos.spoken) })
    set('breath', { d: cut(home, pos.breathed, mix(36, 0, m)) })
    for (const [id, e, o] of [['fork1', 'speaks', v.m1], ['fork2', 'spoken', v.m2]]) set(id, { d: cut(pos[e], home, 36, 0), opacity: o })
    const names = { speaks: ['Speaks'], spoken: ['Is spoken'], breathes: ['Breathes'], breathed: ['Is breathed'] }
    if (state.merged.includes('speaks')) names.speaks.push('breathes'); if (state.merged.includes('spoken')) names.spoken.push('breathes')
    for (const e of ENDS) {
      const [x, y] = e === 'breathes' ? src : pos[e], o = e === 'breathes' ? 1 - ease(m * 1.2) : 1
      set('e-' + e, { transform: `translate(${x} ${y})`, opacity: o, class: 'end' + (state.picks.includes(e) ? ' on' : '') })
      const side = e === 'breathes' || e === 'breathed'
      label('n-' + e, side ? x + 46 : x, side ? y + 7 : y - 46, o, names[e].join(', '))
      $('n-' + e).style.textAnchor = side ? 'start' : 'middle'
    }
  }

  // Names go directly on the drawing.
  const alone = v.pair * (1 - ease(v.join * 3)) * (1 - v.half), low = place(118) + tag + 7
  label('t-self', mix(-reach(40, gap), on(46, 0)[0], M), mix(low, Math.min(on(0, 118)[1] + tag + 5, 240), M), alone, v.real > .5 && M < .5 ? 'the one who knows' : 'you')
  label('t-image', reach(40, gap2), low, alone * (1 - M), v.real > .5 ? 'the Word' : 'your image')
  label('t-from', mix((x1 + x2) / 2, a0[0], M), mix(top - 55, a0[1] + tag, M), alone * v.clear * (M > .5 ? M : 1 - M))
  label('t-like', 0, place(30) - 9, alone * G)
  label('t-mind', mind[0], mind[1] + r - (narrow ? 24 : 21), alone * M)
  label('t-thing', Math.min(pear[0], narrow ? 205 : 210), pear[1] + 68 + tag, alone * O)
  const mid = M > .5 ? L > .5 ? [mind[0] + r + 14, mind[1] + r + 18] : [(heart[0] + end[0]) / 2 + 26, (heart[1] + end[1]) / 2 + (1 - v.know) * 66 + tag + 12] : [(gap2 - gap) / 2, place(109) + tag + 6]
  label('t-pull', ...mid, alone * v.cord)
  const said = at('three') ? { speaks: 'speaks', spoken: 'is spoken', breath: 'is breathed' }[state.follow] || '' : at('one') && state.join === 100 ? 'one' : ''
  label('t-ring', 0, 8, v.pair * ease(v.join * 4 - 3) * (1 - v.half), said)
  $('t-ring').setAttribute('class', state.follow === 'spoken' ? 'blue' : state.follow === 'breath' ? 'red' : '')
}

function frame(ms) {
  const dt = Math.min(.05, (ms - last) / 1000 || 0); last = ms
  if (!still.matches) time += dt
  const to = aim(), snap = still.matches
  for (const k in to) { const d = to[k] - (now[k] ?? to[k]); now[k] = snap || Math.abs(d) < .001 ? to[k] : now[k] + d * Math.min(1, dt * (k === 'join' ? 7 : k === 'mind' || k === 'half' || k === 'outside' || k === 'loop' ? 3 : k === 'world' ? 1.3 : 5)) }
  if (bump) { bump += dt * 1.5; if (bump >= 1) { bump = 0; if (state.picks.length === 2) { state.picks = []; mark() } } }
  nudge *= Math.exp(-dt * 7)
  paint(); requestAnimationFrame(frame)
}

const press = (act, value, text, on) => `<button data-act="${act}" data-value="${value}" id="b-${value}" ${on === undefined ? '' : `aria-pressed="${on}"`}>${text}</button>`
const range = (id, text, value, a, b) => `<label for="${id}">${text}<input type="range" id="${id}" min="0" max="100" value="${value}"><span class="scale"><span>${a}</span><span>${b}</span></span></label>`

const controls = [
  () => range('near', 'Move yourself', state.near, 'Away', 'Close') + range('push', 'Move the image', 50, 'Away', 'Close'),
  () => press('close', 'close', state.closed ? 'Open your eyes' : 'Close your eyes'),
  () => range('know', 'How well you know it', state.know, 'Not at all', 'Clearly'),
  () => `<div class="set" role="group" aria-label="What you know and love">${press('object', 'pear', 'The pear', state.object === 'pear') + press('object', 'self', 'Yourself', state.object === 'self')}</div>`,
  () => `<div class="set take" role="group" aria-label="Take away">${LIMITS.map(([k, t]) => press('limit', k, t, state.gone.includes(k))).join('')}</div>`,
  () => range('join', 'Bring them together', state.join, 'Apart', 'Together'),
  () => `<div class="set" role="group" aria-label="Follow">${press('follow', 'speaks', 'Speaks', state.follow === 'speaks') + press('follow', 'spoken', 'Is spoken', state.follow === 'spoken') + press('follow', 'breath', 'Breath of both', state.follow === 'breath')}</div>${state.follow === 'breath' ? press('alone', 'alone', state.alone ? 'Bring the other turning back' : 'Take one turning away') : ''}`,
  () => `<div class="set" role="group" aria-label="Choose two ends">${ENDS.map(e => press('end', e, NAMES[e], state.picks.includes(e))).join('')}</div>`,
  () => press('world', 'world', state.world ? 'Take the world away' : 'Let it go out'),
  () => `<div class="set" role="group" aria-label="Find each person">${PERSONS.map(([k, t]) => press('person', k, t, state.person === k)).join('')}</div>`
]

const TRIED = {
  opposed: 'They pull apart. No one speaks himself into being or breathes himself forth. These two ends need two.',
  order: 'That would put love before knowing. But the cord went slack without the word. Love comes from the knowing.',
  yes: 'They fit. Nothing about breathing forth is opposed to that.'
}
const results = [
  () => state.nudged ? 'It moves only when you do. Everything it has, it has from you.' : '',
  () => state.closed ? 'The pear is still out there. What stays in your mind is not the pear, and it is not you. It is a likeness you have formed. Aquinas calls it the inner word.' : '',
  () => state.know < 8 ? 'The word is gone, so nothing draws you. You cannot love what you do not know at all.' : state.know < 75 ? 'The cord slackens, and you no longer lean.' : state.know < 100 ? 'You lean toward it again. You might reach out, or get up and go.' : '',
  () => state.object === 'self' ? 'Now there is a word of you in your mind. <b>You</b> are not in there. You are the one it comes from. And the cord does not stop at the word. It comes round to you, so this love never has to leave you.' : 'The word is in your mind. The pear is not, and the cord goes to the pear.',
  () => state.gone.length === 3 ? 'What is left is wholly <b>like</b> the other, and <b>from</b> the other. Neither is a thought in a mind. Aquinas says that in God this Word is the Son, and the love of both is the Holy Spirit.' : state.gone.length ? LIMITS.find(l => l[0] === state.gone.at(-1))[2] : '',
  () => state.join === 100 ? 'Every line finds its match, and there is one ring. Nothing about <i>what</i> they are tells them apart. All that is left is who is <b>from</b> whom.' : state.join > 8 ? 'Look for a line in one that the other does not have.' : '',
  () => ({ speaks: 'The whole ring turns this way. No part is held back. This is the Father.', spoken: 'The same ring, all of it, turns the other way. To be spoken is not to speak. This is the Son.', breath: state.alone ? 'The pulse is gone. One turning alone cannot make it.' : 'The whole ring swells and rests. Neither turning does that alone. It is one breath from both. This is the Holy Spirit.' })[state.follow] || '',
  () => state.merged.length === 2 && state.tried === 'yes' ? 'Both breathe forth, in one breath. Four ends, and three who hold them: Father, Son and Holy Spirit. They cannot be made two, and there is no fourth.' : TRIED[state.tried] ? TRIED[state.tried] + (state.tried === 'yes' ? ' Could the other end of speaking hold it too?' : '') : '',
  () => state.world ? 'Your love finds things good. This love makes them so. They are there because they are loved, by the same breath.' : state.tookBack ? 'The ring is as full as it was. It never needed the world in order to love.' : '',
  () => (PERSONS.find(p => p[0] === state.person) || [])[2] || 'Neither is God, who has no parts and does not move. This is where the pictures stop.'
]
const shown = [
  () => 'A figure faces a mirror. Lines join each feature to the same feature in the image. An arrow runs from the figure to the image.',
  () => `A large head, which is you. An opening in it, your mind, holds a small blue likeness of a pear. The pear itself is outside. ${state.closed ? 'Your eyes are closed.' : 'Lines of sight join the pear to your eye.'}`,
  () => `Your mind holds a blue likeness of a pear. A red cord runs from you to the pear outside. The cord is ${state.know > 75 ? 'taut, and you lean toward the pear' : state.know > 8 ? 'sagging' : 'slack'}.`,
  () => state.object === 'self' ? 'Your mind holds a small blue likeness of you. The red cord leaves you, goes round and comes back to you. Nothing is outside.' : 'Your mind holds a blue likeness of a pear. A red cord runs from you to the pear outside.',
  () => `${state.gone.includes('sketch') ? 'The one who knows and the Word, the same size and face to face, joined by a red cord' : 'A large head with a small blue likeness of itself in its mind'}. Taken away so far: ${state.gone.map(k => LIMITS.find(l => l[0] === k)[1].toLowerCase()).join(', ') || 'nothing'}.`,
  () => state.join === 100 ? 'The lines of the figure and of the image lie on one another and form one ring.' : 'The figure and its image, equal and face to face.',
  () => 'A ring of lines with two equal patterns turning in opposite directions' + ({ speaks: '. A black dot follows it clockwise.', spoken: '. A blue dot follows it counterclockwise.', breath: state.alone ? '. One pattern has been removed and the ring no longer pulses.' : '. The ring pulses as a whole.' }[state.follow] || '.'),
  () => `Two arrows, one from speaks to is spoken and one from breathes to is breathed. ${state.merged.length ? 'Breathes has joined ' + state.merged.map(e => NAMES[e].toLowerCase()).join(' and ') + '.' : 'All four ends are separate.'}`,
  () => 'A ring.' + (state.world ? ' Red circles spread from it, and scattered lines are there around it.' : ' There is nothing around it.'),
  () => 'The mirror on the left and the ring on the right.' + (state.person ? ' ' + PERSONS.find(p => p[0] === state.person)[1] + ' is marked in both.' : '')
]

const result = () => { const e = $('result'); const text = results[state.step](); if (e.innerHTML !== text) e.innerHTML = text; $('stage').setAttribute('aria-label', shown[state.step]()) }
function mark() { document.querySelectorAll('[data-act=end]').forEach(b => b.setAttribute('aria-pressed', state.picks.includes(b.dataset.value))) }

function words(focus) {
  const { title, body, source } = steps[state.step], end = state.step === steps.length - 1
  $('words').innerHTML = `<h2 tabindex="-1">${title}</h2><p>${body}</p><div class="controls">${controls[state.step]()}</div><p id="result" aria-live="polite"></p>
  ${source ? `<details><summary>Read Aquinas</summary>${source.map(q => `<blockquote>${q.text}</blockquote><a href="${q.link}">Summa Theologiae ${q.place}</a>`).join('')}${steps[state.step].part === 'ring' ? '<small>The ring is our picture. It is not one that Aquinas uses.</small>' : ''}</details>` : ''}
  <div class="move">${state.step ? '<button data-act="go" data-value="-1" id="b-back" class="plain">Back</button>' : ''}${end ? '<button data-act="again" data-value="again" id="b-again" class="plain">Start again</button>' : '<button data-act="go" data-value="1" id="b-next" class="next">Next</button>'}</div>`
  $('steps').innerHTML = ['mirror', 'ring'].map(part => `<ol class="${part}"><li class="name">${part === 'mirror' ? 'Mirror' : 'Ring'}</li>${steps.map((x, i) => x.part === part ? `<li><button data-act="step" data-value="${i}" aria-label="${x.name}" title="${x.name}" ${i === state.step ? 'aria-current="step"' : ''}></button></li>` : '').join('')}</ol>`).join('')
  result()
  if (focus) (focus === 'title' ? $('words').querySelector('h2') : $(focus))?.focus({ preventScroll: true })
}

function go(step) {
  step = clamp(step, 0, steps.length - 1)
  if (step === state.step) return
  state.step = step; bump = 0; state.picks = []; state.alone = false
  try { history.replaceState(null, '', '#' + (step + 1)) } catch { /* an embedded page may refuse this */ }
  words('title'); if (innerWidth < 860) scrollTo({ top: 0 })
}

function pick(end) {
  if (bump) return
  state.picks = state.picks.includes(end) ? state.picks.filter(e => e !== end) : [...state.picks, end]
  if (state.picks.length === 2) {
    const [a, b] = state.picks
    state.tried = meet(a, b)
    if (state.tried === 'yes') { const with_ = a === 'breathes' ? b : a; if (!state.merged.includes(with_)) state.merged.push(with_); state.picks = [] } else bump = .001
  }
  mark(); result()
}

const acts = {
  go: v => go(state.step + +v), step: v => go(+v),
  again: () => { Object.assign(state, structuredClone(START)); go(0) },
  close: () => { state.closed = !state.closed; words('b-close') },
  limit: v => { state.gone = state.gone.includes(v) ? state.gone.filter(k => k !== v) : [...state.gone, v]; words('b-' + v) },
  follow: v => { state.follow = v; state.alone = false; words('b-' + v) },
  alone: () => { state.alone = !state.alone; words('b-alone') },
  end: pick,
  object: v => { state.object = v; words('b-' + v) },
  world: () => { state.tookBack = state.world; state.world = !state.world; words('b-world') },
  person: v => { state.person = state.person === v ? '' : v; words('b-' + v) }
}

export function start() {
  state.step = clamp((parseInt(location.hash.slice(1)) || 1) - 1, 0, steps.length - 1)
  draw(); words()
  document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) acts[b.dataset.act](b.dataset.value); else { const end = e.target.closest('[data-end]'); if (end && at('four')) pick(end.dataset.end) } })
  $('words').addEventListener('input', e => {
    const { id } = e.target, v = +e.target.value
    if (id === 'push') { nudge = clamp((v - 50) * .3, -7, 7); state.nudged = true; e.target.value = 50 } else if (id in state) state[id] = v
    result()
  })
  addEventListener('hashchange', () => go((parseInt(location.hash.slice(1)) || 1) - 1))
  requestAnimationFrame(frame)
}
