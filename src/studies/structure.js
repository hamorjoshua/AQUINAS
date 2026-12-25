import { cutout } from './art.js'
import {
  svg,
  line,
  chalk,
  barb,
  circle,
  text,
  engraving,
  causal,
  star,
  note,
  pulse,
} from './drawing.js'
import articles from './articles.json' with { type: 'json' }
import disputes from '../disputes.json' with { type: 'json' }
import passages from './passages.json' with { type: 'json' }

export function escapeText(s) {
  return s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}
export function excerpt(ref, v = 0) {
  return articles[ref]?.ways?.[v] || passages[ref] || articles[ref]?.answer
}

// Several articles answer objections jointly or omit the sed contra.
// Display those differences rather than supplying invented passages.
export function argument(ref, v = 0) {
  const a = articles[ref]
  if (!a) return ''
  const [objection, reply] = disputes[ref] || [a.objection, a.reply]
  const parts = [
    ['Objection 1', 'A difficulty to resolve', objection],
    ['On the contrary', 'A counterpoint', a.counter],
    [
      'I answer',
      a.ways ? 'The five arguments · ' + (v + 1) + ' of 5' : 'The central argument',
      a.ways ? excerpt(ref, v) : a.answer || excerpt(ref, v),
    ],
    [
      'Reply to 1',
      'Return to the difficulty',
      reply?.startsWith('I answer')
        ? 'The article answers this objection in the main response.'
        : reply,
    ],
  ]
  return `<details class="argument"><summary>Map the article</summary>
 <p>Follow one objection through the dispute. Select a step for its text.</p>
 <div class="article-path">${parts
   .map(
     ([title, role, content], j) =>
       `<button aria-pressed="${j === 0}" data-part="${j}" ${!content ? 'disabled' : ''}>${title}<small>${content ? role : 'Omitted here'}</small></button>`,
   )
   .join('')}</div>
 <div class="extract" aria-live="polite">${parts.map(([title, , content], j) => `<p ${j ? 'hidden' : ''}><strong>${title}</strong> ${escapeText(content || '')}</p>`).join('')}</div>
 <small>Excerpts from the English Dominican translation. Follow the full text for other objections.</small></details>`
}
export function choosePart(btn) {
  const box = btn.closest('.argument')
  box.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === btn))
  box.querySelectorAll('.extract p').forEach((p, j) => (p.hidden = j !== +btn.dataset.part))
}

export const pathStages = ['Thing', 'Sense', 'Phantasm', 'Active intellect', 'Concept']
export const pathScenes = [
  'Chalk on a slate',
  'This white triangle',
  'A remembered image',
  'Abstract from this size',
  'Three-sided plane figure',
]
export const pathLinks = [
  'mind/lesson',
  'mind/lesson/1',
  'mind/image',
  'mind/universal',
  'mind/universal/1',
]
export const pathChapter = {
  id: 'path',
  name: 'Overview',
  icon: 'GitFork',
  rubric: 'From sense to intellect',
  views: pathStages.map((name, i) => [
    name,
    [
      'How does a mark <em>become an idea?</em>',
      'What meets <em>the eye?</em>',
      'When the board <em>is gone</em>',
      'Which features <em>can fall away?</em>',
      'What is a <em>triangle?</em>',
    ][i],
    [
      'Follow a chalk drawing through five stages. The thing on the board has a color, a texture and a particular size. Can we leave those behind without losing the triangle?',
      'The eye receives a visible form. It sees this white outline, here and now. The chalk itself stays on the slate.',
      'Close your eyes. An image can remain in imagination. Even a remembered triangle has one particular shape and size.',
      'Compare the different sizes and colors. The active intellect makes what is intelligible in the image available to understanding. It need not retain these particular dimensions or this color.',
      'No picture alone is the universal. Even a bare outline has a particular size. Now test what follows from the definition for every triangle in a plane.',
    ][i],
    i < 2 ? '1084.6' : i === 2 ? '1084.7' : '1085.1',
  ]),
}
export function knowledgePath(v) {
  const shape = 'M200 272L300 145L400 272Z'
  return (
    (v === 0 ? engraving('lesson') : engraving('lesson dusk')) +
    svg(
      (v === 0
        ? chalk('M190 511L267 427L408 511Z', 'stroke-width="4" stroke="#fff"')
        : v === 4
          ? text(300, 218, 'Three-sided plane figure', 33)
          : v === 3
            ? [0.6, 1, 1.4]
                .map((s, i) =>
                  chalk(
                    shape,
                    `transform="translate(300 214) scale(${s}) translate(-300 -214)" stroke="${['#91cbf0', '#d9dedf', '#faab84'][i]}" stroke-width="3"`,
                  ),
                )
                .join('')
            : chalk(
                shape,
                v === 1
                  ? 'stroke="#fff" stroke-width="6"'
                  : 'stroke-dasharray="8 6" stroke-width="3"',
              )) +
        `<g transform="translate(0 ${v === 0 ? -336 : 0})">${pulse('M60 447H540')}${pathStages.map((s, j) => circle(60 + 120 * j, 447, 15, `fill="${v >= j ? '#99e7d8' : '#142337'}"`) + text(60 + j * 120, j % 2 ? 500 : 403, s, 21, 'class="dial-label"')).join('')}</g>`,
    ) +
    (v === 0 ? '' : note(v === 4 ? 'The concept applies across cases' : pathScenes[v]))
  )
}

export const causesList = ['Purpose', 'Maker', 'Form', 'Matter']
export function workshopResult(mask) {
  const missing = [
    'No intended end directs this project',
    'No one carries out the work',
    'No bell shape is specified',
    'There is nothing to cast',
  ].filter((_, i) => !(mask & (1 << i)))
  return missing.length ? missing.join(' · ') : 'The founder casts a bell to call the village'
}
export function workshop(mask) {
  const coords = [
    [300, 125],
    [300, 307],
    [111, 429],
    [489, 429],
  ]
  const guided = (mask & 3) === 3
  const edge = (d, on, tip) =>
    (on ? causal(d) : line(d, 'stroke-dasharray="7 6" opacity=".36"')) +
    (tip ? `<g opacity="${on ? 1 : 0.36}">${barb(...tip, on ? 'causal' : '')}</g>` : '')
  return (
    svg(
      coords
        .map(([x, y], i) =>
          cutout(['purpose', 'maker', 'pattern', 'ingot'][i], x, y - 69, () => '', {
            scale: i < 2 ? 0.81 : 1,
            opacity: mask & (1 << i) ? 0.88 : 0.26,
          }),
        )
        .join('') +
        edge('M300 168V191', guided, [300, 191, 90]) +
        text(390, 185, 'directs', 22) +
        edge('M260 255L174 319', guided && mask & 4, [174, 319, 143.35]) +
        edge('M340 255L426 319', guided && mask & 8, [426, 319, 36.65]) +
        text(300, 382, 'shapes', 22) +
        edge('M111 474Q111 518 300 518T489 474', mask === 15) +
        (mask === 15 ? star(300, 518) : text(300, 535, 'No finished bell', 25)),
    ) +
    (mask === 15 ? '<div class="call product"></div>' : '') +
    coords
      .map(
        ([x, y], i) =>
          `<button role="switch" aria-label="${causesList[i]}" aria-checked="${!!(mask & (1 << i))}" class="point switch-cause" style="left:${x / 6}%;top:${y / 6}%" data-cause="${i}">${causesList[i]} · ${mask & (1 << i) ? 'on' : 'off'}</button>`,
      )
      .join('')
  )
}

export const links = [
  [
    'Form',
    ['Bell', 'causes/form'],
    ['Body', 'heaven/body'],
    ['Angel', 3],
    ['Essence', 'foundations/being'],
  ],
  [
    'Knowing',
    ['Mind', 'mind/path'],
    ['Memory', 'mind/memory'],
    ['Vision', 'heaven/vision/1'],
    ['Soul', 'foundations/powers'],
    ['Prayer', 'heaven/prayer'],
    ['Inner word', 'trinity/word'],
    ['Insight', 'trinity/insight'],
  ],
  [
    'Agency',
    ['Workshop', 'causes/bell'],
    ['Potency', 'foundations/act'],
    ['Five Ways', 'foundations/ways'],
    ['Maker', 'causes/agent'],
  ],
  [
    'Divine language',
    ['Analogy', 'foundations/analogy'],
    ['Three in one', 'trinity/one'],
    ['Love', 'trinity/love'],
    ['Two errors', 'trinity/between'],
    ['Friendship', 'heaven/friends'],
  ],
  [
    'Change',
    ['Duration', 'heaven/time'],
    ['Renewal', 'heaven/world'],
    ['Movement', 'foundations/ways'],
    ['Appetite', 6, 5],
  ],
]
export const linkButton = ([name, dest, row = 0]) =>
  `<button ${typeof dest === 'number' ? `data-open="${dest}" data-row="${row}"` : `data-link="${dest}"`}>${name}</button>`
export function related(id) {
  const group = links.find(([, ...nodes]) =>
    nodes.some(([, url]) => String(url).split('/')[1] === id),
  )
  if (!group) return ''
  const next = group.slice(1).filter(([, url]) => String(url).split('/')[1] !== id)
  return `<details class="related"><summary>See also · ${group[0]}</summary><div>${next.map(linkButton).join('')}</div></details>`
}
export function mapLinks(i = 0) {
  const [name, ...nodes] = links[i]
  return `<details class="concepts"><summary>Connections between studies</summary>
 <div class="map-list">${links.map(([n], j) => `<button data-map="${j}" aria-pressed="${i === j}">${n}</button>`).join('')}</div>
 <div class="spokes"><strong>${name}</strong>${nodes.map(linkButton).join('')}</div></details>`
}
