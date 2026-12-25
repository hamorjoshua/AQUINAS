import { cutout } from './art.js'
import { svg, circle, text, line, chalk, repeat, engraving, note } from './drawing.js'
import { being, analogy, ways, powers } from './experiments.js'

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
          'A creature',
          'What is it? <em>Is it?</em>',
          'Here are two jellyfish. One lives in the sea and one is made up. Read both descriptions, then pick the real one.',
          '1003.4',
        ],
        [
          'An angel',
          'Does an angel <em>exist of itself?</em>',
          'Aquinas thinks an angel is a mind with no matter in it at all. Nothing in it can come apart or decay. Perhaps something like that simply has to exist.',
          '1050.2',
        ],
        [
          'God',
          'What if existence <em>is what it is?</em>',
          'Nobody could really do this to God. The switch only shows what kind of claim Aquinas is making when he says that God is his own existence.',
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
          'What moves <em>the stone?</em>',
          'Try to move it with staffs alone, as many as you like. Aquinas argues that a chain like this needs a mover that is not itself moved.',
          '1002.3',
        ],
        [
          'Cause',
          'Which chain <em>needs a first?</em>',
          'Not every chain does, and Aquinas says so (I, q. 46, a. 2). Take away the first member of each.',
          '1002.3',
        ],
        [
          'Necessity',
          'Could everything <em>fail to be?</em>',
          'Let time run. Aquinas argues that if everything were like these, at some time there would be nothing. Critics ask why the gaps must ever line up.',
          '1002.3',
        ],
        [
          'Degrees',
          'Does better need <em>a best?</em>',
          'Some things are better than others. Aquinas concludes that something is best, and is the source of goodness in the rest. First try two other scales.',
          '1002.3',
        ],
        [
          'Direction',
          'Who is aiming <em>the acorn?</em>',
          'Aquinas says that things with no mind reach their ends “always, or nearly always”. Compare three cases.',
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
          'What makes a good thing <em>good?</em>',
          'Pick something good and give a reason. Then keep the reason and change the thing. Leave God until last.',
          '1013.5',
        ],
        [
          'Sees',
          'Can there be sight <em>without eyes?</em>',
          'Scripture says that God sees. We see with eyes, from one place, one thing at a time. Take those away and watch what happens to seeing.',
          '1012.3',
        ],
        [
          'Healthy',
          'Which one <em>holds the word up?</em>',
          'A body, a medicine and a complexion are all called healthy. Take them away one at a time. We learn “good” from creatures, Aquinas adds, but goodness is in God first.',
          '1013.6',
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
          'Your own',
          'Do you know more <em>than you can see?</em>',
          'The second shape always has one side more than the first. Slide toward a thousand sides and notice when your eye gives up. Then notice what does not.',
          '1075.2',
        ],
        [
          'Separated',
          'What still works <em>without a body?</em>',
          'Aquinas holds that some powers belong to body and soul together, and two belong to the soul alone. Press a power to try it.',
          '1077.8',
        ],
        [
          'Risen',
          'Does every power <em>go back to work?</em>',
          'At the resurrection the body returns whole. One of the bodily powers has nothing left to do. Find it.',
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
        (k ? chalk('M148 384L290 182L452 384Z', 'stroke-width="3"') : '') +
          (k === 2 ? chalk('M148 384L215 182L452 384Z', 'stroke-dasharray="4 6"') : '') +
          (k === 4 ? chalk('M120 182H480') + text(300, 440, '55° + 74° + 51° = 180°', 26) : ''),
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

const scenes = { being, analogy, ways, powers }
export const foundation = (id, v, n, mode = 0) =>
  id === 'act' ? potency(v, n) : scenes[id].draw(v, n, mode)
