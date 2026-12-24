// Quotes follow the English Dominican translation. Each article is also
// available as a direct link from the offline reader.
export const sources = {
  names: [1108, 5, 'What the names of the angels mean'],
  order: [1108, 6, 'Two ways of ordering the choirs'],
  guardians: [1113, 3, 'The guardianship of individuals'],
  vision: [2003, 8, 'What makes us perfectly happy?'],
  glory: [1012, 6, 'The light of glory'],
  knowledge: [1106, 1, 'How one angel teaches another'],
  blessed: [1108, 8, 'Can humans join the angelic orders?'],
  empyrean: [1066, 3, 'The luminous heaven'],
  nature: [1050, 1, 'Angels as spiritual creatures']
}

export function reference(key) {
  const [number, article, title] = sources[key]
  const part = number >= 2000 ? 'I–II' : 'I'
  return {
    title,
    label: `${part}, q. ${number % 1000}, a. ${article}`,
    url: `https://www.newadvent.org/summa/${number}.htm#article${article}`
  }
}

export const subjects = {
  seraphim: {
    name: 'Seraphim', epithet: 'The Burning Ones', image: 0,
    text: 'The highest choir burns with love for God. Aquinas compares their love to fire. It rises toward God, kindles the same fervor in others, and fills them with light.',
    source: 'names',
    quote: 'The name “Seraphim” does not come from charity only, but from the excess of charity, expressed by the word ardor or fire.'
  },
  cherubim: {
    name: 'Cherubim', epithet: 'Fullness of Knowledge', image: 1,
    text: 'The Cherubim contemplate the beauty of the order God gives to creation. So full are they of divine light that their knowledge overflows into the other choirs.',
    source: 'names',
    quote: 'In the same way the name “Cherubim” comes from a certain excess of knowledge'
  },
  thrones: {
    name: 'Thrones', epithet: 'Seats of Divine Judgment', image: 2,
    text: 'A throne bears a king. In this image, Aquinas sees a reversal. God upholds these angels, who receive his designs directly and make his judgments known to the next hierarchy.',
    source: 'names',
    quote: 'But here the reverse is the case; for the angels themselves are made firm by God.'
  },
  dominions: {
    name: 'Dominions', epithet: 'Keepers of Divine Order', image: 3,
    text: 'Which tasks should the angels undertake? The Dominions, also called Dominations, assign the work. Aquinas compares their office to that of a ruler who gives a command.',
    source: 'names',
    quote: 'The place of a lord is only to prescribe what is to be done.'
  },
  virtues: {
    name: 'Virtues', epithet: 'Bearers of Strength', image: 4,
    text: 'Once a task is given, the Virtues give other angels the strength to fulfill it. Their own steadiness lets them receive divine gifts and act without fear.',
    source: 'order',
    quote: 'the second is to give the power of carrying out what is to be done, which belongs to the “Virtues”'
  },
  powers: {
    name: 'Powers', epithet: 'Stewards of Authority', image: 5,
    text: 'The Dominions decide what to do and the Virtues give strength to do it. The Powers determine how the work should unfold, guiding the angels who carry it out.',
    source: 'names',
    quote: 'Therefore, to the order of “Powers” it belongs to regulate what is to be done by those who are subject to them.'
  },
  principalities: {
    name: 'Principalities', epithet: 'Guardians of Nations', image: 6,
    text: 'Aquinas likens the Principalities to singers who give a choir its first note. They lead other angels and watch over peoples and kingdoms.',
    source: 'order',
    quote: 'Now in the execution of any action there are beginners and leaders',
  },
  archangels: {
    name: 'Archangels', epithet: 'Heralds of Great Tidings', image: 7,
    text: 'The Archangels stand between leaders and messengers. They direct the Angels below them and carry the great announcements of God to humanity.',
    source: 'names',
    quote: 'The “Archangels,” according to Dionysius (Coel. Hier. ix), are between the “Principalities” and the “Angels.”'
  },
  angels: {
    name: 'Angels', epithet: 'Guardians and Messengers', image: 8,
    text: 'Every choir bears the name of angel, or messenger. The last choir has a particularly personal mission. Aquinas says that an angel of this order guards each human being.',
    source: 'guardians',
    quote: 'to each man an angel is appointed to guard him'
  },
  god: {
    name: 'God', epithet: 'The Beatific Vision',
    text: 'For Aquinas, perfect happiness is to see God as he is. God gives angels and blessed human beings the light of glory, strengthening their minds to know him directly.',
    source: 'vision',
    quote: 'Final and perfect happiness can consist in nothing else than the vision of the Divine Essence.'
  },
  blessed: {
    name: 'The Blessed', epithet: 'Humanity in Heaven',
    text: 'Where are human beings in these circles? By grace a person can share the glory of any angelic order. The saints remain human, so they have no separate ring of their own.',
    source: 'blessed',
    quote: 'Therefore by the gift of grace men can merit glory in such a degree as to be equal to the angels, in each of the angelic grades'
  },
  empyrean: {
    name: 'The Empyrean', epithet: 'The Heaven of Light',
    text: 'Aquinas considers the tradition of a luminous heaven prepared for the blessed. He sees in its brightness a foretaste of the glory of the whole material world after the resurrection.',
    source: 'empyrean',
    quote: 'So, then, that heaven is called the empyrean, i.e. fiery, not from its heat, but from its brightness.'
  }
}

export const heaven = ['god', 'blessed', 'empyrean']
export const hierarchies = ['First Hierarchy', 'Second Hierarchy', 'Third Hierarchy']
const dionysius = ['seraphim', 'cherubim', 'thrones', 'dominions', 'virtues', 'powers', 'principalities', 'archangels', 'angels']

export function choirs(gregory) {
  const list = [...dionysius]
  if (gregory) [list[4], list[6]] = [list[6], list[4]]
  return list
}

const gregorianNotes = {
  principalities: {
    epithet: 'Leaders of Spirits',
    text: 'In Gregory’s order the Principalities preside over the good spirits. Aquinas compares their leadership to the strength a commander gives those who serve.',
    quote: 'So the first order after the “Dominations” is called that of “Principalities,” who rule even over good spirits'
  },
  powers: {
    epithet: 'Defenders against Evil',
    text: 'Gregory places the Powers between the Principalities and the Virtues. While the Principalities lead the good spirits, the Powers restrain the evil ones.',
    quote: 'then the “Powers,” who coerce the evil spirits'
  },
  virtues: {
    epithet: 'Workers of Miracles',
    text: 'In Gregory’s account the Virtues work miracles in the physical world. Aquinas sees in these signs a way of preparing people to hear the messages of the Archangels.',
    quote: 'After these come the “Virtues,” which have power over corporeal nature in the working of miracles'
  }
}

export function details(id, gregory) {
  const subject = subjects[id]
  if (!gregory || !gregorianNotes[id]) return subject
  return { ...subject, ...gregorianNotes[id], source: 'order' }
}
