import passages from './passages.json'

const cite = (...all) => all.map(([key, place]) => ({ text: passages[key], place, link: `https://www.newadvent.org/summa/${key.split('.')[0]}.htm` }))

export const LIMITS = [
  ['side', 'It leaves things out', 'Now it holds everything you are. Nothing is missing from it.'],
  ['after', 'It comes after you', 'It no longer trails behind you. There was never a moment without it.'],
  ['sketch', 'It is only in your mind', 'It is no longer a representation. It is as real as the one it comes from, alive and knowing.']
]

export const PERSONS = [
  ['father', 'The Father', 'In the mirror, the one who knows. In the ring, the whole of it, turning as the one who speaks.'],
  ['son', 'The Son', 'In the mirror, the image, complete and alive. In the ring, the whole of it, turning as the one spoken.'],
  ['spirit', 'The Holy Spirit', 'In the mirror, the pull from both. In the ring, the whole of it, moving as one breath.']
]

// One rule holds on every screen. You are the whole head. Only the inner word
// is in the mind, and it is always blue. Whatever is real is drawn in ink.
export const steps = [
  { part: 'mirror', id: 'image', name: 'The image', title: 'Look in a mirror.',
    body: 'Your image is <b>from</b> you, and it is <b>like</b> you. Move yourself. Then try to move the image.' },
  { part: 'mirror', id: 'word', name: 'The inner word', title: 'Your mind is a mirror too.',
    body: 'The pear is outside you. Look at it. Then close your eyes.',
    source: cite(['1027.1/conception', 'I, q. 27, a. 1'], ['1034.1', 'I, q. 34, a. 1']) },
  { part: 'mirror', id: 'pull', name: 'The pull', title: 'Knowing stays in.<br>Love goes out.',
    body: 'You can know a pear and keep still. But love is not content with the word in your mind. It pulls you to the pear itself. Let the word fade and watch.',
    source: cite(['1082.3', 'I, q. 82, a. 3']) },
  { part: 'mirror', id: 'self', name: 'Turned back', title: 'What if you know yourself?',
    body: 'Choose what you know and love. See what is in your mind, and where the cord goes.',
    source: cite(['1027.3', 'I, q. 27, a. 3']) },
  { part: 'mirror', id: 'limits', name: 'Without limits', title: 'Your word of yourself is poor.',
    body: 'Take away each thing that makes it poor. See what is left.',
    source: cite(['1027.2', 'I, q. 27, a. 2']) },
  { part: 'ring', id: 'one', name: 'One', title: 'So why are there two?',
    body: 'The drawing now looks like two people, one outside the other. But the Word has everything the first has. Bring them together, line by line.',
    source: cite(['1027.1', 'I, q. 27, a. 1']) },
  { part: 'ring', id: 'three', name: 'Three', title: 'Which way does the ring turn?',
    body: 'It can look as if it turns either way. Choose which one to follow.',
    source: cite(['1028.3', 'I, q. 28, a. 3']) },
  { part: 'ring', id: 'four', name: 'Not four', title: 'Four ends. How few can hold them?',
    body: 'Speaking has two ends, and so does breathing forth. Choose two ends and see whether one person could be both.',
    source: cite(['1030.2', 'I, q. 30, a. 2']) },
  { part: 'ring', id: 'out', name: 'Outward', title: 'Does this love stay within?',
    body: 'Your love goes out to a pear because the pear is good already. Here nothing is waiting outside. Let the breath go out.',
    source: cite(['1020.2', 'I, q. 20, a. 2'], ['1037.2', 'I, q. 37, a. 2']) },
  { part: 'ring', id: 'both', name: 'Both pictures', title: 'The mirror and the ring.',
    body: 'The mirror shows who is from whom, but it looks like two things. The ring shows one whole, but it looks like one person moving. Each corrects the other.',
    source: cite(['1039.1', 'I, q. 39, a. 1']) }
]
