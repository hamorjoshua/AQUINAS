const clamp = (n, min, max) => Math.max(min, Math.min(max, n))

// One pointer gives a drag position, two give the focus and span of a pinch.
function gesture(pointers) {
  const [a, b = a] = pointers.values()
  return {
    x: (a.clientX + b.clientX) / 2,
    y: (a.clientY + b.clientY) / 2,
    span: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)
  }
}

export function setupGestures(stage, map) {
  let scale = 1, x = 0, y = 0
  const plus = stage.querySelector('#plus')
  const minus = stage.querySelector('#minus')

  function draw() {
    const limitX = Math.max(0, (map.offsetWidth * scale - stage.clientWidth) / 2)
    const limitY = Math.max(0, (map.offsetHeight * scale - stage.clientHeight) / 2)
    x = clamp(x, -limitX, limitX)
    y = clamp(y, -limitY, limitY)
    map.style.transform = `translate(${x}px, ${y}px) scale(${scale})`
    stage.classList.toggle('zoomed', scale > 1)
    minus.disabled = scale <= 0.75
    plus.disabled = scale >= 3
  }

  function zoom(next, from, to = from) {
    next = clamp(next, 0.75, 3)
    if (from) {
      // Keep the same point of the drawing under the pointer or pinch center.
      const box = map.getBoundingClientRect()
      x += to.x - from.x + (from.x - box.left - box.width / 2) * (1 - next / scale)
      y += to.y - from.y + (from.y - box.top - box.height / 2) * (1 - next / scale)
    } else {
      x *= next / scale
      y *= next / scale
    }
    scale = next
    draw()
  }

  function reset() {
    x = y = 0
    zoom(1)
  }

  function reveal(element) {
    if (scale <= 1 || !element) return
    const box = stage.getBoundingClientRect()
    const node = element.getBoundingClientRect()
    const label = element.querySelector('.label')?.getBoundingClientRect() || node
    const left = Math.min(node.left, label.left), right = Math.max(node.right, label.right)
    const top = Math.min(node.top, label.top), bottom = Math.max(node.bottom, label.bottom)
    x += Math.max(0, box.left + 12 - left) - Math.max(0, right - box.right + 12)
    y += Math.max(0, box.top + 12 - top) - Math.max(0, bottom - box.bottom + 12)
    draw()
  }

  plus.onclick = () => zoom(scale + 0.25)
  minus.onclick = () => zoom(scale - 0.25)
  stage.querySelector('#reset').onclick = reset
  document.addEventListener('keydown', event => {
    if (!stage.offsetWidth || event.ctrlKey || event.metaKey || event.altKey || document.querySelector('dialog[open]')) return
    if (['+', '='].includes(event.key)) zoom(scale + 0.25)
    else if (event.key === '-') zoom(scale - 0.25)
    else if (event.key.toLowerCase() === 'r') reset()
    else return
    event.preventDefault()
  })
  stage.addEventListener('wheel', event => {
    if (event.target.closest('.tools')) return
    event.preventDefault()
    const delta = event.deltaY * (event.deltaMode === 0 ? 1 : 16)
    zoom(scale * Math.exp(-delta * 0.002), event)
  }, { passive: false })

  const pointers = new Map()
  let moved = false
  stage.addEventListener('pointerdown', event => {
    if (event.button !== 0 || pointers.size >= 2 || event.target.closest('.tools')) return
    const target = event.target.closest('.node') || stage
    target.setPointerCapture(event.pointerId)
    moved = pointers.size > 0
    pointers.set(event.pointerId, event)
  })
  stage.addEventListener('pointermove', event => {
    const start = pointers.get(event.pointerId)
    if (!start) return
    if (!moved && Math.hypot(event.clientX - start.clientX, event.clientY - start.clientY) < 5) return
    moved = true
    const before = gesture(pointers)
    pointers.set(event.pointerId, event)
    const after = gesture(pointers)
    stage.classList.toggle('panning', scale > 1)
    zoom(before.span ? scale * after.span / before.span : scale, before, after)
  })
  function release(event) {
    pointers.delete(event.pointerId)
    if (!pointers.size) stage.classList.remove('panning')
  }
  stage.addEventListener('lostpointercapture', release)
  stage.addEventListener('click', event => {
    if (!moved || !event.detail || event.target.closest('.tools')) return
    event.preventDefault()
    event.stopPropagation()
  }, true)
  map.addEventListener('focusin', event => {
    if (event.target.matches(':focus-visible')) reveal(event.target)
  })
  new ResizeObserver(draw).observe(stage)
  return { reset, reveal }
}
