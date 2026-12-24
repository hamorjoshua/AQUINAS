import { cutout } from './art.js'
import { svg, circle, text, line, sun, repeat, engraving, gild, note, causal } from './drawing.js'

export const foundations = {
  title: 'Foundations',
  chapters: [
    {
      id: 'act',
      name: 'Act & potency',
      icon: 'Flame',
      rubric: 'Actus · Potentia',
      views: [
        [
          'Bronze',
          'What can bronze <em>become?</em>',
          'A lump of bronze is already something actual. In another respect it can become a bell. Follow the casting. The founder brings about a shape the metal could receive.',
          '1002.3',
        ],
        [
          'Seed',
          'Is an acorn <em>an oak?</em>',
          'An acorn can grow into an oak in the right conditions. It cannot grow into a horse. A real capacity belongs to a particular thing. Growth comes from within the living plant.',
          '1078.2',
        ],
        [
          'Learner',
          'Can I know and <em>still learn?</em>',
          'Follow a learner from having the capacity for geometry, through possessing a skill, to exercising it. Even a geometer asleep has an ability a beginner lacks.',
          '1089.5',
        ],
      ],
    },
    {
      id: 'being',
      name: 'Being',
      icon: 'Layers',
      rubric: 'Essence · Existence',
      views: [
        [
          'A person',
          'What is it? <em>Is it?</em>',
          'You can understand what a human being is while wondering whether a particular person exists. For Aquinas a creature’s essence receives its act of existing. Reveal the two questions together.',
          '1003.4',
        ],
        [
          'An angel',
          'Does an angel <em>exist of itself?</em>',
          'Take matter away. A finite immaterial form still receives existence. For Aquinas an angel depends on the cause of its being even though it has no body. The two rings distinguish principles within one being.',
          '1050.2',
        ],
        [
          'God',
          'What if existence <em>is the essence?</em>',
          'Aquinas makes a stronger claim than saying God always exists. In God there is no distinction between what God is and the act of existing. Switch questions and the single circle stays whole.',
          '1003.4',
        ],
      ],
    },
    {
      id: 'ways',
      name: 'Five Ways',
      icon: 'GitFork',
      rubric: 'Five arguments for God',
      views: [
        [
          'Motion',
          'Can a staff move <em>itself?</em>',
          'A hand moves a staff that moves a stone. Insert more instruments. Each depends here and now on another mover. Aquinas argues that the series requires an unmoved mover. The hand is a local illustration.',
          '1002.3',
        ],
        [
          'Cause',
          'Can a tool cause <em>its own work?</em>',
          'Let a maker impress a seal into wax. Remove the source of action. More intermediate causes cannot supply the power they borrow. Aquinas concludes there is a first efficient cause, regardless of the age of the world.',
          '1002.3',
        ],
        [
          'Necessity',
          'Could everything <em>fail to be?</em>',
          'Shift the lifetimes. Aquinas supposes that if everything were contingent, at some time nothing would have existed. From nothing, nothing would arise. Does each thing having a gap entail a common gap? This disputed step matters to his argument for a necessary being.',
          '1002.3',
        ],
        [
          'Degrees',
          'What makes a good <em>greater?</em>',
          'Aquinas reasons from degrees of goodness and truth to a maximum that causes these perfections. Try the comparison alone, then add his premise about participation. A tallest tree need not cause the height of others.',
          '1002.3',
        ],
        [
          'Direction',
          'Where does an arrow <em>get its aim?</em>',
          'An arrow goes toward a mark through an archer. Aquinas takes the regular achievement of ends by things without knowledge to require intelligent direction. Compare a seed. The likeness concerns direction to an end, even where the source of growth is internal.',
          '1002.3',
        ],
      ],
    },
    {
      id: 'analogy',
      name: 'Analogy',
      icon: 'ArrowLeftRight',
      rubric: 'Speaking about God',
      views: [
        [
          'Good',
          'Does “good” mean <em>one thing?</em>',
          'A friend is good by participation. God is good by essence. The word names a related perfection in different modes. Compare this with using exactly one definition or merely reusing a sound.',
          '1013.5',
        ],
        [
          'Sees',
          'Does God <em>have eyes?</em>',
          'A person sees a landscape through eyes. To say that God sees can express knowledge without bodily sight. The image of an eye is metaphorical. Try keeping the knowledge while dropping the organ.',
          '1012.3',
        ],
        [
          'Healthy',
          'How can medicine <em>be healthy?</em>',
          'A body possesses health. Medicine can be called healthy because it promotes health. This is Aquinas’s example of different uses ordered to a common point of reference.',
          '1013.5',
        ],
      ],
    },
    {
      id: 'powers',
      name: 'Soul',
      icon: 'PersonStanding',
      rubric: 'Powers of the soul',
      views: [
        [
          'Embodied',
          'Which powers need <em>a body?</em>',
          'Trace five families of powers. Appetite divides into sensory desire and intellectual appetite, or will. Understanding and willing have no bodily organ of their own, though embodied thinking draws on sensory images.',
          '1077.5',
        ],
        [
          'Separated',
          'What remains <em>in act?</em>',
          'Remove the organs. The intellect and will remain powers of the soul. Powers of the living composite remain in their root, unable to operate as though ears and limbs were still present.',
          '1077.8',
        ],
        [
          'Risen',
          'Does every power <em>resume its work?</em>',
          'The body returns and the senses can act. The Supplement treats nutrition and generation differently. The organs return with the body, although immortal life no longer requires their former work.',
          '5081.4',
        ],
      ],
    },
  ],
}
export const actStages = [
  ['Bronze', 'Metal heated', 'Poured into a mold', 'Casting cools', 'A finished bell'],
  ['An acorn', 'Root takes hold', 'Shoot emerges', 'Leaves unfold', 'A young oak'],
  ['Able to learn', 'An example', 'Practicing', 'Knowledge retained', 'Proof in use'],
]
export const stage = (n) => Math.min(4, Math.floor(n / 20))
export const wayLinks = (n) => 1 + Math.round(n / 25)

const growth = ['acorn', 'acorn-root', 'acorn-shoot', 'acorn-leaves', 'oak']

function potency(v, n) {
  const k = stage(n)
  let image
  if (v === 0) {
    image =
      engraving('bronze forge-stage ' + (k > 0 ? 'dusk' : '')) +
      (k === 0
        ? ''
        : k < 3
          ? engraving('forge forge-stage')
          : engraving('bell-art forge-stage ' + (k === 3 ? 'hot' : '')))
  } else if (v === 1) {
    const h = 58 * k
    const seedling = () =>
      line('M90 388Q300 370 510 388', 'stroke-width="3"') +
      `<ellipse cx="300" cy="369" rx="24" ry="30" fill="#a7734c"/>` +
      repeat(k, (j) => line(`M300 388q${j % 2 ? 40 : -40} 44 ${(j - 1.5) * 39} ${28 + j * 16}`)) +
      line(`M300 371Q275 ${370 - h / 2} 300 ${370 - h}`, 'stroke="#9ee1c0" stroke-width="6"') +
      repeat(
        k * 2,
        (j) =>
          `<g transform="translate(293 ${353 - j * 28}) scale(${j % 2 ? 1 : -1} 1)">${line('M0 0 Q30 -64 90 -43Q71 3 0 0 M0 0L78 -40', 'fill="#1c5d50" stroke="#9ee1c0"')}</g>`,
      )
    image = svg(cutout(growth[k], 300, 328, seedling))
  } else {
    image =
      engraving('lesson ' + (k === 1 ? '' : 'dusk')) +
      svg(
        (k ? line('M148 384L290 182L452 384Z', 'stroke-width="3"') : '') +
          (k === 2 ? line('M148 384L215 182L452 384Z', 'stroke-dasharray="4 6"') : '') +
          (k === 4 ? line('M120 182H480') + text(300, 440, '55° + 74° + 51° = 180°', 26) : ''),
      )
  }
  return (
    image +
    svg(
      repeat(5, (j) => circle(104 + j * 98, 504, 8, j <= k ? 'fill="#92e1d2"' : '')) +
        text(300, 558, actStages[v][k], 26, 'class="dial-label"'),
    )
  )
}

export const compareNames = ['Same meaning', 'Unrelated', 'Analogical']
const terms = [
  ['A good friend', 'God is good', 'Goodness', 'Received', 'By essence'],
  ['I see', 'God sees', 'Knowledge', 'Through eyes', 'Without eyes'],
  ['Healthy body', 'Healthy remedy', 'Health', 'Possesses it', 'Promotes it'],
]
function analogy(v, mode) {
  const [a, b, link, x, y] = terms[v]
  // The right-hand term names God in the first two analogies.
  const subjects = [
    ['friend', null],
    ['eye', null],
    ['body', 'remedy'],
  ][v]
  return svg(
    gild(300, 300, 280) +
      subjects.map((name, j) => (name ? cutout(name, 157 + j * 286, 273, () => '') : '')).join('') +
      text(300, 112, ['One definition?', 'Unrelated meanings?', link][mode], 25) +
      (mode === 1
        ? line('M270 250l60 60M330 250l-60 60', 'stroke="#fc9284" stroke-width="3"')
        : line('M157 197L300 144L443 197', 'stroke-width="3"')) +
      [a, b]
        .map((term, j) => {
          const cx = 157 + j * 286
          return (
            circle(cx, 300, 103) +
            text(cx, subjects[j] ? 365 : 309, term, 23, 'class="dial-label"') +
            text(cx, 437, mode === 0 ? link : mode === 1 ? '?' : [x, y][j], 22)
          )
        })
        .join('') +
      text(
        300,
        498,
        ['The difference is lost', 'The connection is lost', 'Related in different ways'][mode],
        22,
      ),
  )
}

export const powerList = ['Growth', 'Sensation', 'Movement', 'Sense desire', 'Will', 'Intellect']
export function powerStatus(v, i) {
  if (i >= 4) return 'No organ of its own'
  if (v === 1) return 'In root only'
  if (v === 2 && i === 0) return 'No need to grow'
  return 'Uses organs'
}
function powers(v) {
  return svg(
    cutout('soul', 107, 300, () => '', { opacity: v === 1 ? 0.2 : 0.92 }) +
      text(300, 45, 'One human soul', 29) +
      line('M300 60V77H218V507') +
      powerList
        .map((name, i) => {
          const y = 117 + i * 78
          const off = v === 1 && i < 4
          const end = i === 3 || i === 4 ? 294 : 263
          return (
            line(`M218 ${y}H${end}`, off ? 'stroke-dasharray="6 6"' : '') +
            circle(end, y, 8, off ? '' : 'fill="#8cdace"') +
            text(438, y, name, 23, 'font-weight="600"') +
            text(438, y + 37, powerStatus(v, i), 21, 'class="power-status"')
          )
        })
        .join('') +
      text(300, 589, 'Sense desire and will are appetites', 22),
  )
}

export function wayState(v, n, on) {
  if (v < 2)
    return `${wayLinks(n)} intermediate instrument${wayLinks(n) > 1 ? 's' : ''} ${on ? (wayLinks(n) > 1 ? 'transmit' : 'transmits') + ' power from the source' : (wayLinks(n) > 1 ? 'have' : 'has') + ' no power to transmit'}`
  return [
    '',
    '',
    on
      ? 'All three lifetimes leave a common gap'
      : 'The three lifetimes overlap without a common gap',
    on ? 'The perfections depend on a source' : 'The degrees alone show only an ordering',
    on ? 'The seed grows toward maturity' : 'The archer directs an arrow to a mark',
  ][v]
}
function ways(v, n, on) {
  let drawing = ''
  if (v < 2) {
    const count = wayLinks(n)
    const step = 250 / count
    const scale = (step - 9) / 230
    // Keep the chain of causation readable beside even the narrowest staff.
    const hand = () => circle(260, 115, 30, on ? 'fill="#fcab86"' : 'stroke-dasharray="4 4"')
    drawing =
      (on ? cutout('hand', 260, 115, hand) : hand()) +
      cutout(
        v ? 'wax' : 'stone',
        on && !v ? 275 : 260,
        455,
        () => circle(260, 455, 29, on ? 'fill="#9cded3"' : ''),
        { rotate: on && !v ? 13 : 0, opacity: on ? 1 : 0.36 },
      ) +
      repeat(count, (j) => {
        const y = 153 + j * step
        const stop = y + step - 4
        return (
          cutout(
            v ? 'tool' : 'staff',
            260,
            y + step / 2,
            () =>
              `<rect x="242" y="${y + 4}" width="36" height="${step - 8}" rx="9" fill="${on ? '#a55f46' : '#344053'}"/>`,
            { scale, scaleX: Math.max(scale, v ? 0.4 : 0.8), opacity: on ? 1 : 0.48 },
          ) +
          (on
            ? causal(`M177 ${y}V${stop}l-9 -13M177 ${stop}l9 -13`)
            : line(`M177 ${y}V${stop}`, 'stroke-dasharray="5 7"')) +
          text(392, y + step / 2 + 8, (v ? 'Tool ' : 'Staff ') + (j + 1), 23)
        )
      }) +
      text(412, 119, on ? (v ? 'Maker acts' : 'Hand moves') : 'Source removed', 28) +
      text(300, 550, on ? (v ? 'Wax marked' : 'Stone moves') : 'No borrowed action', 26)
  } else if (v === 2) {
    const lives = on
      ? [
          [50, 230],
          [110, 246],
          [337, 550],
        ]
      : [
          [45, 260],
          [172, 389],
          [329, 555],
        ]
    drawing =
      text(300, 102, 'A finite sample of lifetimes', 25) +
      (on ? `<rect x="246" y="139" width="91" height="300" fill="#f0937540"/>` : '') +
      lives
        .map(([a, b], i) =>
          line(
            `M${a} ${187 + i * 98}H${b}`,
            'stroke-width="14" stroke-linecap="round" stroke="#8edfd5"',
          ),
        )
        .join('') +
      line('M45 434H555l-16 -12') +
      text(300, 484, on ? 'A common gap' : 'No common gap here', 26)
  } else if (v === 3) {
    drawing =
      (on ? sun(300, 115, 60, false) : text(300, 130, 'Order alone', 26)) +
      repeat(3, (j) => {
        const x = 140 + 160 * j,
          y = 388 - 79 * j
        return (
          (on ? causal(`M300 155L${x} ${y}`) : '') +
          `<rect x="${x - 34}" y="${y}" width="68" height="${454 - y}" fill="#23656f"/>`
        )
      }) +
      text(300, 506, on ? 'Add the causal premise' : 'Lesser to greater', 24)
  } else {
    // Both comparisons use a live path, even when the picture fails to load.
    const path = on
      ? 'M152 350Q246 366 310 273l-21 7M310 273l2 22'
      : 'M160 197H475l-23 -12M475 197l-23 12'
    drawing = on
      ? cutout('acorn', 147, 350, () => circle(90, 350, 19, 'fill="#8d5f48"'), { scale: 0.84 }) +
        cutout(
          'oak',
          449,
          326,
          () =>
            line(
              'M449 348V157Q523 148 457 217M448 184Q377 159 440 228',
              'stroke="#90dcc6" stroke-width="6"',
            ),
          { scale: 0.68 },
        )
      : cutout('archer', 160, 197, () => line('M160 78Q326 195 160 316Z', 'stroke-width="4"')) +
        cutout('target', 475, 197, () => repeat(4, (j) => circle(475, 197, 18 + j * 20)))
    drawing += line(path, 'stroke="#081324" stroke-width="8"') + causal(path)
    drawing += text(300, 520, on ? 'Growth toward an end' : 'Aim supplied by the archer', 25)
  }
  return svg(drawing)
}
export function foundation(id, v, n, mode = 0) {
  switch (id) {
    case 'act':
      return potency(v, n)
    case 'powers':
      return powers(v)
    case 'ways':
      return ways(v, n, mode)
    case 'analogy':
      return analogy(v, mode)
    case 'being':
      return (
        svg(
          v === 2
            ? `<g class="divine">${circle(300, 300, 190, 'fill="currentColor" fill-opacity=".12"')}${sun(300, 246, 57, false)}${text(300, 340, 'Essence is existence', 25)}</g>`
            : gild(300, 300, 267) +
                circle(300, 300, 157, 'fill="#102338"') +
                (v
                  ? `<svg x="223" y="222" width="154" height="154" overflow="hidden">${cutout('angel', 77, 77, () => '')}</svg>`
                  : cutout('person', 300, 298, () => '')) +
                text(300, 198, 'What it is', 23) +
                text(300, 416, v ? 'Immaterial form' : 'Body and soul', 24) +
                (mode
                  ? circle(300, 300, 223, 'stroke="#ffae87" stroke-width="3"') +
                    text(300, 491, 'Received existence', 24)
                  : ''),
        ) +
        note(
          v === 2
            ? mode
              ? 'That God is'
              : 'What God is'
            : mode
              ? 'An existing creature'
              : 'Consider the nature alone',
        )
      )
  }
}
