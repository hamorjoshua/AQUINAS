import { cutout } from './art.js'
import {
  svg,
  circle,
  text,
  star,
  line,
  chalk,
  sun,
  engraving,
  pulse,
  repeat,
  gild,
  note,
} from './drawing.js'
import { heaven } from './heaven.js'
import { describe, rangeFor } from './state.js'

// Map plate readings to the exact renderers used in the corresponding study.
// Some topics (identity, appetite) have extra views in the Atlas.
const shared = {
  2: ['time', [0, 1, 2]],
  5: ['vision', [4, 1, 5, 3, 2]],
  6: ['body', [5, 1, 4, 3, 2, 6]],
}
export function sharedState(i, k, n) {
  if (!shared[i]) return null
  const [id, views] = shared[i],
    v = views[k]
  return { id, v, description: describe(id, v, n), range: rangeFor(id, v) }
}
const gem = (x, y, t, r = 77) =>
  circle(x, y, r, 'fill="#102637"') + circle(x, y, r - 6, 'opacity=".45"') + text(x, y + 8, t, 23)
const heart = (x, y) =>
  cutout('heart', x, y - 39, () =>
    line(
      `M${x} ${y}c-100 -69 -22 -110 0 -63c22 -47 100 -6 0 63Z`,
      'fill="#793f47" stroke="#ffae94" stroke-width="2"',
    ),
  )

function anatomy(k) {
  const seal = '<div class="angel-seal"></div>'
  const motifs = [
    repeat(
      3,
      (j) =>
        circle(137 + 163 * j, 300, 68) +
        star(137 + 163 * j, 300, [14, 26, 43][j]) +
        text(137 + 163 * j, 425, 'Species ' + (j + 1), 21),
    ),
    text(300, 106, 'Intelligible forms', 26) +
      repeat(3, (j) => pulse(`M${140 + j * 160} 163L300 300`) + circle(140 + j * 160, 163, 14)) +
      text(300, 460, 'Intellect', 27),
    pulse('M300 300Q410 185 478 250') +
      heart(484, 292) +
      text(465, 355, 'Good', 24) +
      text(300, 453, 'Will', 30),
    line('M211 229Q300 78 389 229M211 371Q300 510 389 371', 'stroke-dasharray="5 6"') +
      pulse('M187 300H92M413 300H508') +
      text(300, 114, 'Assumed body', 26) +
      text(300, 533, 'Two witnesses', 24) +
      circle(76, 300, 15) +
      circle(524, 300, 15),
  ]
  return (
    svg(gild(300, 300, 278) + motifs[k]) +
    (k ? seal : '') +
    note(
      [
        'Each angel is unique in kind',
        'Knowledge without eyes',
        'Love without a heartbeat',
        'A public appearance',
      ][k],
    )
  )
}
function abodes(k) {
  const paths = [
    sun(300, 188, 88) +
      repeat(5, (j) => pulse(`M${136 + 82 * j} 401L300 190`) + star(136 + 82 * j, 401)),
    cutout('refining', 300, 320, () =>
      repeat(5, (j) =>
        circle(300, 425 - j * 57, 32 - j * 4, `fill="#efad8c" fill-opacity="${0.15 * j}"`),
      ),
    ) + sun(300, 110, 56),
    cutout(
      'gate',
      300,
      300,
      () =>
        line(
          'M178 436V251A122 122 0 0 1 422 251V436 M178 251L270 206V391L178 436',
          'stroke-width="3"',
        ),
      { scale: 1.5 },
    ) +
      sun(339, 219, 44) +
      pulse('M314 427V287'),
    gem(172, 291, 'Fathers', 93) +
      gem(428, 291, 'Children', 93) +
      text(172, 434, 'Await entry', 22) +
      text(428, 434, 'Distinct case', 22),
    heart(300, 175) +
      line('M132 266H468', 'stroke-width="4"') +
      text(300, 225, 'Justice', 25) +
      text(300, 337, 'Another’s pain', 27) +
      line('M216 393L384 309', 'stroke="#ff9f88" stroke-width="4"') +
      text(300, 431, 'No delight in pain', 24),
  ]
  return (
    svg(gild(300, 300, 274) + paths[k]) +
    note(
      [
        'Heaven · a shared end',
        'Purification · entry delayed',
        'The fathers · hope of entry',
        'Two medieval proposals',
        'Hell · the object of joy matters',
      ][k],
    )
  )
}
function experience(k) {
  const scenes = [
    () =>
      svg(
        sun(300, 102, 62) +
          pulse('M300 185V250M300 324V402') +
          gem(300, 285, 'Vision', 68) +
          heart(300, 457) +
          text(300, 518, 'Delight', 24),
      ),
    () =>
      engraving('lesson dusk') +
      svg(
        chalk('M164 355L260 174L440 355Z', 'stroke-dasharray="5 6"') +
          text(300, 430, 'A truth retained', 26) +
          text(300, 471, '180°', 35),
      ),
    () => heaven.friends(0),
    () => heaven.friends(2),
    () => heaven.prayer(1),
    () =>
      engraving('risen ghost') +
      svg(
        sun(300, 128, 54) +
          pulse('M300 211V292') +
          heart(300, 321) +
          text(300, 406, 'Vision now', 27) +
          text(300, 462, 'Body still awaited', 26),
      ),
    () =>
      engraving('reunion dusk') +
      svg(
        repeat(5, (j) => line(`M${220 + 32 * j} 183q${90 + 9 * j} 117 0 234`, 'class="wave"')) +
          cutout('voice', 116, 300, () => circle(116, 300, 77), { scale: 1.42 }) +
          cutout('hearing', 492, 300, () => circle(492, 300, 77), { scale: 1.42 }) +
          text(116, 414, 'Voice', 23) +
          text(492, 414, 'Hearing', 23),
      ),
    () => heaven.friends(3),
    () =>
      svg(
        gild(300, 300, 235) +
          sun(300, 300, 88) +
          circle(300, 300, 142, 'stroke-width="4"') +
          text(300, 103, 'No loss', 26) +
          text(300, 502, 'No fear', 26),
      ),
  ]
  return scenes[k]()
}
export function plateDrawing(i, k, n) {
  const info = sharedState(i, k, n)
  if (info) return heaven[info.id](info.v, n)
  if (i === 3) return anatomy(k)
  if (i === 7) return abodes(k)
  if (i === 11) return experience(k)
}
export const plateSummary = {
  4: [
    'The angel applies its power at one location',
    'The seal can occupy only one location at once',
    'The second angel is excluded from the occupied site',
    'A curved path marks the change of place',
    'One act follows another at a different site',
    'The angel assumes a visible body',
  ],
  8: [
    'Five spheres turn around the earth',
    'The same spheres have come to rest',
    'The stationary spheres radiate light',
    'The radiance remains and the tree disappears',
  ],
  9: [
    'Three angels are present with no disclosure',
    'One angel discloses a thought to another',
    'A dimmed third angel is excluded from the exchange',
    'The higher angel shares one insight along several paths',
  ],
  10: [
    'Two paths are open to the angel',
    'The path of grace is lit',
    'Pride turns the angel toward itself',
    'The choice of pride is now fixed',
  ],
  3: [
    'One instance of each species',
    'Forms reach the intellect without sight',
    'The will tends toward a good',
    'Two witnesses see one assumed body',
  ],
  7: [
    'Several souls share a single end',
    'Purification leads toward a certain end',
    'The fathers wait at an opening door',
    'The two limbos differ in the expectation of entry',
    'The object of joy is justice rather than suffering',
  ],
  11: [
    'Vision gives rise to delight',
    'The figure fades while the theorem remains',
    'A friend’s joy adds to my own',
    'Three bonds unite two people',
    'A silent petition is known through God',
    'The soul awaits embodiment',
    'One voice reaches another hearer',
    'A loved one is absent',
    'The vision cannot be lost',
  ],
}
