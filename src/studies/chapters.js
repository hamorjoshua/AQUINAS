import { pathChapter } from './structure.js'
import { foundations } from './foundations.js'
// A chapter groups several views of the same question. References are keyed
// by the New Advent question number followed by the article number.
export const studies = {
  heaven: {
    title: 'Heaven',
    chapters: [
      {
        id: 'vision',
        name: 'Vision',
        icon: 'Eye',
        rubric: 'The beatific vision',
        views: [
          [
            'The vision',
            'What is <br><em>heaven like?</em>',
            'For Thomas Aquinas, the heart of heaven is an act of seeing. Even without eyes, the blessed look directly upon God. What could that mean?',
            '2003.8',
          ],
          [
            'The light',
            'Can two minds see <em>unequally?</em>',
            'Both see the whole God. Change how clearly the second mind sees. Its power to see changes, while the source stays whole. Aquinas connects this difference to the depth of charity.',
            '1012.6',
          ],
          [
            'One act',
            'Must I look <em>away?</em>',
            'Think of reading a word. You can grasp its meaning without turning to each letter in turn. In a single act the blessed see God and everything they see in God. Trace the lights together.',
            '1012.10',
          ],
          [
            'The limit',
            'Do I know <em>everything?</em>',
            'Even the fullest created mind leaves possibilities unseen. To know everything God could make, you would have to know his power as completely as he does. Reveal more effects in the second mind. The hollow stars mark what remains unknown.',
            '1012.8',
          ],
        ],
      },
      {
        id: 'friends',
        name: 'Friendship',
        icon: 'UsersRound',
        rubric: 'The fellowship of the blessed',
        views: [
          [
            'Together',
            'Will I still <em>love you?</em>',
            'Imagine seeing a friend delight in the very good that makes you happy. Now their joy is a further reason for yours. Take the friend out of the picture. What remains?',
            '2004.8',
          ],
          [
            'Alone',
            'Could I be happy <em>alone?</em>',
            'Aquinas thinks even a solitary soul seeing God would be happy. The direct line of sight remains. Bring your friend back and watch a second kind of delight appear between you.',
            '2004.8',
          ],
          [
            'Our history',
            'Will we still be <em>close?</em>',
            'A sister can also be a teacher and a friend. Each bond gives you a distinct reason for love. Aquinas lets these reasons survive, though closeness to God comes to matter most.',
            '3026.13',
          ],
          [
            'Apart',
            'What if you <em>are lost?</em>',
            'Here the medieval account becomes painful. The Supplement says the blessed see the sufferings of the damned yet do not wish the sentence undone. What becomes of our love for this particular person?',
            '5094.2',
          ],
        ],
      },
      {
        id: 'prayer',
        name: 'Prayer',
        icon: 'Flame',
        rubric: 'Knowledge of earthly things',
        views: [
          [
            'Out loud',
            'Can you <em>hear me?</em>',
            'In the village below, someone asks a saint to pray for them. Follow the golden path. A voice goes only a short way. The saint knows the petition through God. Try praying in silence.',
            '5072.1',
          ],
          [
            'In silence',
            'What if I say <em>nothing?</em>',
            'The sound waves vanish. The petition still reaches the saint in the Word, the divine knowledge in which the saint shares. Distance and volume make no difference here.',
            '5072.1',
          ],
          [
            'A private thought',
            'Is my mind <em>open?</em>',
            'Suppose I remember the saint without asking for help. The argument for knowing petitions gives no guarantee that this thought is known. The blessed have no general power to read every mind.',
            '1012.8',
          ],
        ],
      },
      {
        id: 'body',
        name: 'Resurrection',
        icon: 'PersonStanding',
        rubric: 'The glorified body',
        views: [
          [
            'Soul',
            'What am I without <em>my body?</em>',
            'The separated soul can know and love God. Yet it still belongs to a human being whose nature calls for a body. Restore the body to discover what happiness can gain.',
            '2004.5',
          ],
          [
            'Touch',
            'Can I feel <em>your hand?</em>',
            'A body beyond injury can still receive a sensation. Imagine the warmth of a hand without the possibility of being burned. The Supplement calls this freedom from harm impassibility.',
            '5082.3',
          ],
          [
            'Radiance',
            'Can I hide <em>my light?</em>',
            'The text imagines glory spilling over from the soul as the brightness of the body. Its visibility is subject to the will. Lower the radiance and watch the figure remain.',
            '5085.3',
          ],
          [
            'Movement',
            'Can I be there <em>instantly?</em>',
            'A glorified body answers the will with extraordinary ease. Move from one shore to the other. However swift the journey, a body still crosses the intervening places in time.',
            '5084.3',
          ],
          [
            'Matter',
            'Can I pass through <em>a wall?</em>',
            'Aquinas calls the body’s obedience to the soul subtlety. Yet a body still has dimensions. Try crossing the wall. The risen Christ’s entry through closed doors needs a further miracle.',
            '5083.2',
          ],
        ],
      },
      {
        id: 'time',
        name: 'Time',
        icon: 'Hourglass',
        rubric: 'Three measures of duration',
        views: [
          [
            'Time',
            'Is heaven an <em>endless day?</em>',
            'Advance the comparison. One moment gives way to the next. Add a million revolutions and you still have a succession. Aquinas distinguishes this from two other ways of enduring.',
            '1010.4',
          ],
          [
            'Aevum',
            'What changes in <em>an angel?</em>',
            'The seal stands for the angel’s stable being. Advance its acts from one task to another. They succeed one another even as the angel persists. Aquinas calls the measure of that being the aevum.',
            '1010.5',
          ],
          [
            'Eternity',
            'Is there a next <em>for God?</em>',
            'The whole circle is present together. Advance the slider. The lower diagram remains exactly as it was. Aquinas compares God’s eternal present to the center, equally near every point on the rim. The blessed remain creatures.',
            '1010.1',
          ],
        ],
      },
      {
        id: 'world',
        name: 'Renewal',
        icon: 'Sunrise',
        rubric: 'The world to come',
        views: [
          [
            'Today',
            'Will there be <em>trees?</em>',
            'Try to picture a perfect earth. Perhaps you begin with a garden. Draw the boundary across this landscape to test that picture against the strange world imagined in the Supplement.',
            '5091.5',
          ],
          [
            'Renewed',
            'What remains <em>to see?</em>',
            'In this medieval account, generation and decay end. Plants, animals and even minerals disappear. The elements themselves shine. The contours here suggest luminous earth and water. They are an artist’s guess.',
            '5091.4',
          ],
        ],
      },
    ],
  },
  trinity: {
    title: 'The Trinity',
    chapters: [
      {
        id: 'one',
        name: 'Three in one',
        icon: 'Circle',
        rubric: 'The paradox',
        views: [
          [
            'One ring',
            'How can three <em>be one?</em>',
            'Here is one ring. Keep your eyes on the dot and follow it round. Notice what the ring does. Then send the dot the other way.',
            '1028.3',
          ],
          [
            'Pull it apart',
            'Is it only <em>in your eye?</em>',
            'Perhaps the ring just looks different from different sides. If so, there would be nothing to find when you pull it apart.',
            '1028.3',
          ],
          [
            'The paradox',
            'Each is the whole. <em>None is another.</em>',
            'If Father and Son are each the one God, the Father should be the Son. Aquinas answers that one movement is both a giving and a receiving, and giving is still not receiving. The picture fails too. God is not two lights added together, and no ring can show who is from whom.',
            '1028.3',
          ],
        ],
      },
      {
        id: 'insight',
        name: 'Insight',
        icon: 'Flame',
        rubric: 'Something comes from you',
        views: [
          [
            'Fold it',
            'Why is it always <em>a square?</em>',
            'Add up the odd numbers and you get 1, 4, 9, 16, 25. Those are all square numbers. Fold the rows and see why it has to be so.',
            '1027.1',
            '1027.1/conception',
          ],
          [
            'Without dots',
            'What did you <em>just make?</em>',
            'The dots are gone. Answer the question anyway.',
            '1027.1',
            '1027.1/conception',
          ],
          [
            'The pull',
            'Do you want <em>to see it?</em>',
            '1 + 2 + 3 + 4 has a hidden shape too. Before you look, notice that you want to. That is not a second idea about the dots. It is you, leaning toward something. Aquinas calls it love, and it comes after the word.',
            '1027.4',
          ],
        ],
      },
      {
        id: 'word',
        name: 'The Word',
        icon: 'MessageCircle',
        rubric: 'The inner word',
        views: [
          [
            'A thing',
            'What stays when <em>the sound fades?</em>',
            'Look at the tree and name it. The sound leaves you. Say it in another language, then look at a different tree. Something in you did not change. Aquinas calls it the inner word. It is from you, and it is like the tree.',
            '1034.1',
          ],
          [
            'Yourself',
            'What if you know <em>yourself?</em>',
            'Turn the same act around. The word still comes from you. Now it is also like you. To come from someone and to be like them is what we mean by offspring. This is why Aquinas calls the first procession generation.',
            '1027.2',
          ],
          [
            'The limit',
            'What would a <em>perfect word</em> be?',
            'Your word about yourself falls short in three ways. Remove each limit. No new figure appears. What remains is one who speaks and one who is spoken, alike in everything and distinct only as origin and offspring. Here the picture stops.',
            '1027.1',
          ],
        ],
      },
      {
        id: 'love',
        name: 'Love',
        icon: 'Heart',
        rubric: 'The procession of love',
        views: [
          [
            'A thing',
            'Is love <em>a second word?</em>',
            'Knowing brought the tree into you as a likeness. Now want its shade on a hot day. No second likeness forms. You are what changes. Aquinas calls this an inclination toward the thing itself.',
            '1027.4',
          ],
          [
            'Without the word',
            'Can you want <em>the unknown?</em>',
            'Take the inner word away. The tree still stands, yet nothing of it is in you, so there is nothing to lean toward. Love comes from the knower and the word together.',
            '1036.2',
          ],
          [
            'The limit',
            'What is love <em>without limit?</em>',
            'Know yourself again. Speaker and word lean toward each other. That one leaning is no third likeness. Remove the same limits and Aquinas names it Love, the Holy Spirit, who proceeds from Father and Son as one principle.',
            '1036.4',
          ],
        ],
      },
      {
        id: 'four',
        name: 'Four relations',
        icon: 'ArrowLeftRight',
        rubric: 'Opposition of relations',
        views: [
          [
            'Paternity',
            'Why <em>four</em> relations?',
            'Now gather both processions into one diagram and read each from both ends. Start with generation. The Father’s relation to the Son as the one who begets is paternity. Reverse your viewpoint to find the corresponding relation.',
            '1028.4',
          ],
          [
            'Filiation',
            'Who is <em>begotten?</em>',
            'From the Son’s side the very same origin gives filiation, the relation of being begotten. The viewpoint has reversed. The Son does not beget the Father.',
            '1028.4',
          ],
          [
            'Spiration',
            'Who breathes <em>forth?</em>',
            'The Father and the Son together stand in a single relation to the Spirit. Aquinas calls this common relation active spiration. See how it belongs to two persons at once.',
            '1036.4',
          ],
          [
            'Procession',
            'Who <em>proceeds?</em>',
            'From the Spirit’s side we have the relation Aquinas calls procession, also called passive spiration. Here the word names a relation to the principle of origin. It implies no inferiority.',
            '1028.4',
          ],
        ],
      },
      {
        id: 'three',
        name: 'Three persons',
        icon: 'Triangle',
        rubric: 'Counting persons',
        views: [
          [
            'The test',
            'Why no <em>fourth person?</em>',
            'Try assigning each relation a person of its own. Which one belongs to more than one person? Select the relation that cannot distinguish a fourth.',
            '1030.2',
          ],
          [
            'The answer',
            'One relation <em>is shared.</em>',
            'Active spiration belongs to both Father and Son. It opposes the Spirit’s procession, yet opposes neither paternity nor filiation. That leaves three distinct persons in one essence.',
            '1030.2',
          ],
        ],
      },
      {
        id: 'between',
        name: 'Together',
        icon: 'Layers',
        rubric: 'Between two errors',
        views: [
          [
            'Every picture',
            'Which picture <em>is right?</em>',
            'None of them, on its own. Aquinas warns of two opposite errors about the Trinity and says to walk between them. Take a picture away and see which way the others fall.',
            '1031.2',
          ],
        ],
      },
    ],
  },
  mind: {
    title: 'The Mind',
    chapters: [
      pathChapter,
      {
        id: 'lesson',
        name: 'Sensation',
        icon: 'Eye',
        rubric: 'The senses',
        views: [
          [
            'Draw',
            'How do we <em>know?</em>',
            'Imagine learning geometry by candlelight. Your teacher draws a triangle. What reaches your eyes is always particular. This mark, in this light, made with this piece of chalk. Erase it. Is the lesson gone?',
            '1084.6',
          ],
          [
            'Erase',
            'Where did it <em>go?</em>',
            'There is no triangle left to see. Close your eyes and you may still picture this one. Aquinas calls such a particular sensory image a phantasm. Try bringing it to mind.',
            '1084.7',
          ],
        ],
      },
      {
        id: 'image',
        name: 'Imagination',
        icon: 'Layers',
        rubric: 'The phantasm',
        views: [
          [
            'Recall',
            'Is an image <em>an idea?</em>',
            'Recall the chalk lines. Even in imagination the top corner has to go somewhere. Try moving it. Each image gives you a particular triangle, yet your understanding can reach any of them.',
            '1084.7',
          ],
          [
            'Compare',
            'Which one is <em>triangle itself?</em>',
            'A hundred different drawings would still be a collection of particular cases. Aquinas thinks the active intellect can draw out what belongs to a triangle as such. Test that distinction.',
            '1085.1',
          ],
        ],
      },
      {
        id: 'universal',
        name: 'Abstraction',
        icon: 'Triangle',
        rubric: 'The active intellect',
        views: [
          [
            'Vary the figure',
            'What stays <em>the same?</em>',
            'Drag the apex. The angles change, but in a plane their sum stays at two right angles. Choose “See why” to uncover the reason it holds for every plane triangle. No single picture can show every case.',
            '1085.1',
          ],
          [
            'See why',
            'Why <em>180 degrees?</em>',
            'Draw a parallel through the apex. The two base angles reappear there, one on each side of the top angle. All three fill one straight line. The reason holds however you move the point.',
            '1085.1',
          ],
        ],
      },
      {
        id: 'memory',
        name: 'Memory',
        icon: 'Hourglass',
        rubric: 'The separated soul',
        views: [
          [
            'In life',
            'Will I remember <em>the lesson?</em>',
            'Return to that room. In this life even a geometer can turn back to an imagined triangle to think. What happens when the soul no longer has organs of sensation and imagination?',
            '1084.7',
          ],
          [
            'After death',
            'Can knowledge survive <em>the image?</em>',
            'Aquinas says the separated soul can use knowledge it acquired here in a different way. The theorem can remain without a mental picture of the chalk. The words you see are a reminder for us.',
            '1089.6',
          ],
          [
            'The teacher',
            'And what about <em>my teacher?</em>',
            'Aquinas allows knowledge of particular people through prior acquaintance or affection. He leaves open how that knowledge is experienced. Recognizing the teacher and replaying the candlelit room are different claims.',
            '1089.4',
          ],
        ],
      },
    ],
  },
  causes: {
    title: 'Four Causes',
    chapters: [
      {
        id: 'bell',
        name: 'The bell',
        icon: 'Bell',
        rubric: 'Principles of nature',
        views: [
          [
            'The bell',
            'Why does this <em>bell exist?</em>',
            'A village needs a signal. That purpose moves a founder to give bronze the form of a bell. Switch off any of the four causes to see what fails.',
            'nature.28',
          ],
        ],
      },
      {
        id: 'matter',
        name: 'Matter',
        icon: 'Layers',
        rubric: 'The material cause',
        views: [
          [
            'Bronze',
            'What is it <em>made of?</em>',
            'This bronze can become a bell or a statue. Keep the design and change the material. Can a craftsman make the same shape without making a bell that serves the same purpose?',
            'nature.26',
          ],
          [
            'Wax',
            'Is the shape <em>enough?</em>',
            'The wax takes the outline beautifully. Strike it and the long public call is gone. Matter makes a difference to what a thing can do, even when the profile stays the same.',
            'nature.18',
          ],
        ],
      },
      {
        id: 'form',
        name: 'Form',
        icon: 'Spline',
        rubric: 'The formal cause',
        views: [
          [
            'Bell',
            'What makes it <em>a bell?</em>',
            'The bronze has a hollow shape, a flared lip and a particular thickness. Follow the outline. Now cast that same metal into a solid bar. What did the metal lose?',
            'nature.13',
          ],
          [
            'Bar',
            'What did we <em>change?</em>',
            'There is still bronze. Its arrangement has changed. This bell is an artifact, so losing its shape differs from a living thing losing the form that made it alive.',
            'nature.13',
          ],
        ],
      },
      {
        id: 'agent',
        name: 'Maker',
        icon: 'Hammer',
        rubric: 'The efficient cause',
        views: [
          [
            'Founder',
            'What brings it <em>about?</em>',
            'The bronze can become a bell. That possibility cannot cast the metal. The founder supplies the work that makes the design actual. Take away the maker while leaving the materials ready.',
            'nature.18',
          ],
          [
            'No maker',
            'Why is there <em>no bell?</em>',
            'There is metal, a design and a reason to build. In this workshop no one acts on them. A plan and a supply of bronze can wait together indefinitely.',
            'nature.18',
          ],
        ],
      },
      {
        id: 'end',
        name: 'Purpose',
        icon: 'Goal',
        rubric: 'The final cause',
        views: [
          [
            'Worship',
            'Can the future <em>cause anything?</em>',
            'The village wants to gather for worship. That intention moves the founder now, before the first call is ever heard. Change the purpose and keep the very same bell.',
            'nature.28',
          ],
          [
            'Warning',
            'Same bell, <em>different end.</em>',
            'Now the toll warns the village of danger. Nothing in the metal has to change. The end explains why the maker acts, and the maker’s work makes the end possible.',
            'nature.28',
          ],
        ],
      },
    ],
  },
  foundations,
}

export const entries = Object.values(studies).flatMap((s) => s.chapters)
export const relationNames = ['Paternity', 'Filiation', 'Active spiration', 'Procession']
export const bearers = [['Father'], ['Son'], ['Father', 'Son'], ['Spirit']]
