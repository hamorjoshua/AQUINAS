import test from 'node:test'
import assert from 'node:assert/strict'
import { setupComparison, setupRange } from '../src/gestures.js'

function pointer(element, type, x, y, props = {}) {
  element['on' + type]({
    type,
    clientX: x,
    clientY: y,
    pointerId: 1,
    isPrimary: true,
    pointerType: 'touch',
    button: 0,
    target: { closest: () => null },
    ...props,
  })
}

function picture() {
  const field = { setPointerCapture() {} }
  const events = []
  setupComparison(field, event => events.push(event.clientX), () => events.push('commit'))
  return { field, events }
}

test('A vertical swipe or cancelled touch leaves the exercise and its link alone', () => {
  const { field, events } = picture()
  pointer(field, 'pointerdown', 20, 200)
  pointer(field, 'pointermove', 22, 198)
  pointer(field, 'pointermove', 25, 175)
  pointer(field, 'pointermove', 120, 160)
  pointer(field, 'pointerup', 120, 160)
  pointer(field, 'pointerdown', 50, 200)
  pointer(field, 'pointercancel', 50, 200)
  pointer(field, 'lostpointercapture', 50, 200)
  assert.deepEqual(events, [])
})

test('A tap or a horizontal drag adjusts the picture and commits once', () => {
  const { field, events } = picture()
  pointer(field, 'pointerdown', 30, 200)
  assert.deepEqual(events, [])
  pointer(field, 'pointerup', 30, 200)
  pointer(field, 'pointerdown', 50, 200)
  pointer(field, 'pointermove', 75, 205)
  pointer(field, 'pointermove', 90, 206)
  pointer(field, 'pointerup', 90, 206)
  pointer(field, 'lostpointercapture', 90, 206)
  assert.deepEqual(events, [30, 'commit', 75, 90, 'commit'])
})

test('Buttons and other pointers do not take over an active comparison', () => {
  const { field, events } = picture()
  pointer(field, 'pointerdown', 10, 10, { target: { closest: () => true } })
  pointer(field, 'pointerup', 10, 10)
  pointer(field, 'pointerdown', 20, 15, { pointerType: 'mouse' })
  pointer(field, 'pointerdown', 90, 50, { pointerId: 2, isPrimary: false })
  pointer(field, 'pointerup', 90, 50, { pointerId: 2, isPrimary: false })
  assert.deepEqual(events, [20])
  pointer(field, 'pointerup', 20, 15)
  assert.deepEqual(events, [20, 'commit'])
})

test('A native range change on touchstart waits for a tap or horizontal motion', () => {
  const updates = []
  const slider = {
    value: '10',
    dispatchEvent(event) {
      this.oninput(event)
      if (!event.cancelBubble) updates.push(this.value)
    },
  }
  setupRange(slider)
  function input(value) {
    slider.value = value
    slider.dispatchEvent(new Event('input', { bubbles: true }))
  }
  pointer(slider, 'pointerdown', 74, 100)
  input('74')
  pointer(slider, 'pointermove', 75, 80)
  pointer(slider, 'pointercancel', 75, 80)
  assert.equal(slider.value, '10')
  assert.deepEqual(updates, [])

  pointer(slider, 'pointerdown', 70, 100)
  input('70')
  pointer(slider, 'pointerup', 70, 100)
  pointer(slider, 'pointerdown', 20, 100)
  input('20')
  pointer(slider, 'pointermove', 42, 101)
  input('42')
  pointer(slider, 'pointerup', 42, 101)
  input('43') // Keyboard step
  assert.deepEqual(updates, ['70', '20', '42', '43'])
})
