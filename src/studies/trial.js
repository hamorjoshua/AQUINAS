// Controls for scenes the reader tests. Each button names the setting it
// leads to, so a shared link can restore any state. A pick stays the same
// when the setting changes, which keeps keyboard focus in place.
const button = (label, target, pick, state) =>
  `<button data-mode="${target}" data-pick="${pick}" ${state}>${label}</button>`
const group = (label, items) =>
  `<div class="choices alternatives" role="group" aria-label="${label}">${items.join('')}</div>`

// One choice from several. Scenes with two independent choices store the
// second in steps of the first.
export const options = (label, names, mode, { size = names.length, step = 1, from = 0 } = {}) => {
  const now = Math.floor(mode / step) % size
  return group(
    label,
    names.map((name, i) =>
      button(
        name,
        mode + (i + from - now) * step,
        step + ':' + (i + from),
        `aria-pressed="${now === i + from}"`,
      ),
    ),
  )
}
export const switches = (label, names, mode) =>
  group(
    label,
    names.map((name, i) =>
      button(
        name,
        mode ^ (1 << i),
        'bit:' + i,
        `role="switch" class="limit" aria-checked="${!!(mode & (1 << i))}" aria-label="${label}: ${name.toLowerCase()}"`,
      ),
    ),
  )
