import lino from './art/sq-hilo-lino.webp'
import abrigo from './art/sq-abrigo.webp'
import nora from './art/sq-nora.webp'
import renya from './art/sq-renya.webp'
import meadow from '../_home/art/game-meadow.webp'
import beach from '../_home/art/game-beach.webp'
import village from '../_home/art/game-purple.webp'
import loom from '../_home/art/game-loom.webp'
import peaks from '../_home/art/path-build.webp'

export const directions = [
  { name: 'Premiere', path: 'SLOP/Guest homes/01 Game premiere' },
  { name: 'Spotlight', path: 'SLOP/Guest homes/02 Maker spotlight' },
  { name: 'Breakdown', path: 'SLOP/Guest homes/03 Quest breakdown' },
  { name: 'Arcade', path: 'SLOP/Guest homes/04 Story arcade' },
  { name: 'Challenge', path: 'SLOP/Guest homes/05 Studio challenge' },
] as const

export type Direction = 0 | 1 | 2 | 3 | 4

// The Elder's storybook: official StoryQuest art, titles and provenance.
// All four are learner contributions inside Threadbare, not standalone releases.
export const links = {
  game: 'https://play.threadbare.game/',
  book: 'https://access.endlessstudios.com/games/threadbare',
  endstar: 'https://endlessstudios.com/endstar',
  challenge: 'https://tech.asu.edu/features/code-new-game-platform',
  educators: 'https://access.endlessstudios.com/educators',
  login: 'https://studio.endlessstudios.com/login',
}
const peru = 'Universidad Tecnológica del Perú'
const programs = 'Explore and Core programs'
export const quests = [
  {
    name: 'El Hilo Que No Tejí',
    art: lino,
    credit: peru,
    hook: 'Where did Manchitas go?',
    pitch: 'Lino searches a world of broken memories for his dog, Manchitas.',
    lesson:
      'Start with someone the player wants to find. What could they have left behind?',
  },
  {
    name: 'El Abrigo',
    art: abrigo,
    credit: programs,
    hook: 'Can a coat be a quest?',
    pitch: 'To cross an icy pass, weave three sacred threads into a coat.',
    lesson:
      'Give the player a reason to make something. What would help them cross?',
  },
  {
    name: 'Renya: Beyond Sorrow',
    art: renya,
    credit: peru,
    hook: 'What if listening was a superpower?',
    pitch: 'Learn to listen to help lost souls find their way.',
    lesson:
      'Turn a feeling into something the player does. What could they hear?',
  },
  {
    name: 'Nora and the Impossible Homework',
    art: nora,
    credit: programs,
    hook: 'How big can homework get?',
    pitch: 'A friend helps Nora work through her self-doubt.',
    lesson:
      'Put a familiar struggle on the screen. How could one friend change what happens next?',
  },
]

export const breakdown = [
  {
    name: 'Give the player a goal',
    label: 'The pass',
    body: 'A mountain pass gives the player a clear destination. The puzzle is how to get to the other side.',
  },
  {
    name: 'Put something in the way',
    label: 'The cold',
    body: 'The pass is icy. Now the player has a problem to solve before they can move on.',
  },
  {
    name: 'Turn the solution into play',
    label: 'The coat',
    body: 'Weaving three sacred threads into a coat gives the player something to do about the cold. What would you let them make?',
  },
]

// Proposed private exercises: original branching microstories, not part of the games above.
type Take = {
  pick: string
  line: string
  actions: [string, string]
  endings: [string, string]
}
export type Exercise = {
  cta: string
  art: string
  prompt: string
  tip: string
  takes: [Take, Take]
}

export const exercises: Exercise[] = [
  {
    cta: 'Make a scene',
    art: meadow,
    prompt: 'Where should your story begin?',
    tip: 'Pick a starting place. Then play the two paths it opens.',
    takes: [
      {
        pick: 'At the hollow tree',
        line: 'Someone inside the tree taps twice. The door has no handle.',
        actions: ['Tap twice', 'Tell a joke'],
        endings: [
          'A tiny door swings open. The tap was the password.',
          'The tree laughs so hard it drops a key.',
        ],
      },
      {
        pick: 'By the stream',
        line: 'A paper boat drifts by with a message inside.',
        actions: ['Read the note', 'Follow the boat'],
        endings: [
          'The note unfolds into a map of the riverbed.',
          'The boat docks at a village built from old letters.',
        ],
      },
    ],
  },
  {
    cta: 'Hide a clue',
    art: beach,
    prompt: 'What clue would you leave?',
    tip: 'A little fox has gone missing. Pick the trace that starts the search.',
    takes: [
      {
        pick: 'A trail of prints',
        line: 'A line of small tracks ends at the water.',
        actions: ['Check the bank', 'Search the rocks'],
        endings: [
          'A wet nose peeks out of the reeds. You found the fox.',
          'You find a trail of damp prints leading to a cave.',
        ],
      },
      {
        pick: 'A distant sound',
        line: 'A tiny sneeze echoes across the water.',
        actions: ['Call back', 'Wait quietly'],
        endings: [
          'A second sneeze gives away a hiding place in the reeds.',
          'The fox peeks out to see if the coast is clear.',
        ],
      },
    ],
  },
  {
    cta: 'Design an obstacle',
    art: peaks,
    prompt: 'What stands in the way?',
    tip: 'A courier needs to reach the mountain village. Give the player a problem to solve.',
    takes: [
      {
        pick: 'A snowstorm',
        line: 'The path disappears in the snow. A bell rings in the distance.',
        actions: ['Follow the bell', 'Build a shelter'],
        endings: [
          'The village bell leads you straight to the inn.',
          'The wind dies down. You see warm lights through the snow.',
        ],
      },
      {
        pick: 'A broken bridge',
        line: 'The bridge is gone. A basket hangs from a rope across the gap.',
        actions: ['Send the parcel', 'Ring for help'],
        endings: [
          'The basket delivers the package, but you miss the party.',
          'A builder answers. You finish a new bridge together.',
        ],
      },
    ],
  },
  {
    cta: 'Play both endings',
    art: village,
    prompt: 'Change the opening line',
    tip: 'Change what the player hears. Then try the scene again.',
    takes: [
      {
        pick: 'A warning',
        line: '“Whatever you do, don’t wake the house.”',
        actions: ['Knock anyway', 'Tiptoe past'],
        endings: [
          'The house yawns. A staircase rolls out like a tongue.',
          'You hear a snore and feel the sidewalk tremble.',
        ],
      },
      {
        pick: 'An invitation',
        line: '“The house has been waiting all day for you.”',
        actions: ['Knock twice', 'Peek inside'],
        endings: [
          'The windows light up. The house sings you a welcome song.',
          'The furniture is dancing. A chair invites you to join.',
        ],
      },
    ],
  },
  {
    cta: 'Flip the roles',
    art: loom,
    prompt: 'Who does the rescuing?',
    tip: 'One tower, two characters. Switch who needs help and test a new ending.',
    takes: [
      {
        pick: 'The dragon',
        line: 'You’re a dragon. A knight is stuck at the top of a tower.',
        actions: ['Offer a ride', 'Build a slide'],
        endings: [
          'The knight climbs aboard. You take the scenic route home.',
          'You make a ramp with your tail. The knight asks for another turn.',
        ],
      },
      {
        pick: 'The knight',
        line: 'You’re a knight. A dragon is stuck inside a tower.',
        actions: ['Open the roof', 'Widen the door'],
        endings: [
          'The dragon flies free and leaves a rainbow in its wake.',
          'The dragon squeezes through. Together you build a bigger gate.',
        ],
      },
    ],
  },
]
