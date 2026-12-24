import abrigo from './art/abrigo.webp'
import eldrune from './art/eldrune.webp'
import lino from './art/lino.webp'
import nora from './art/nora.webp'
import renya from './art/renya.webp'
import suenos from './art/suenos.webp'
import threadbare from './art/threadbare.webp'
import tremor from './art/tremor.webp'

// The work the community made: Threadbare, which learner teams help build, and the seven StoryQuests from the
// Threadbare showcase. Names, lines and credits are the ones this prototype already uses (`Intent hero/_intent/games.ts`,
// `Intent hero/_below/sections.ts`, `_community05/lead/proof.ts`); the covers are the showcase's own previews.
export interface CommunityGame {
  id: string
  name: string
  // Spanish titles are read in Spanish by screen readers.
  lang?: 'es'
  kind: string
  line: string
  credit: string
  art: string
  // The art's own size: 480 × 280 for the StoryQuests, drawn in 4px pixels.
  width: number
  height: number
  // The flat colour around the sprites, for any room the art doesn't cover.
  ground: string
  // Left and right edges (0–1 of the art's width) of everything that must stay whole: characters, props.
  keep: [number, number]
  // Where the cover sits in a frame of another shape (object-position).
  position: string
  // The colour of the game's box on v03's shelf: a soft face and an ink that reads on it (WCAG AA).
  face: string
  ink: string
}

const peru = 'Learners at Universidad Tecnológica del Perú'
const programs = 'Explore and Core learners'
const quest = 'StoryQuest · Plays inside Threadbare'
const cream = '#dcdcac'

export const games: CommunityGame[] = [
  {
    id: 'threadbare',
    name: 'Threadbare',
    kind: 'Our game · Plays in your browser',
    line: 'A story-driven RPG in a world made of fabric that is slowly unraveling.',
    credit: 'Endless Access and learner teams',
    art: threadbare,
    width: 768,
    height: 480,
    ground: '#44aaa8',
    keep: [0.02, 0.63],
    position: '40% 0%',
    face: '#e9fbfc',
    ink: '#245558',
  },
  {
    id: 'lino',
    name: 'El Hilo Que No Tejí',
    lang: 'es',
    kind: quest,
    line: 'Lino searches a world of broken memories for his dog, Manchitas.',
    credit: '@Nox871 and team, Universidad Tecnológica del Perú',
    art: lino,
    width: 480,
    height: 280,
    ground: cream,
    keep: [0.35, 0.62],
    position: '50% 50%',
    face: '#fbf1e6',
    ink: '#6b3f1d',
  },
  {
    id: 'renya',
    name: 'Renya: Beyond Sorrow',
    kind: quest,
    line: 'Learn to listen to help lost souls find their way.',
    credit: peru,
    art: renya,
    width: 480,
    height: 280,
    ground: cream,
    keep: [0.29, 0.85],
    position: '57% 50%',
    face: '#eff6ff',
    ink: '#1d4ed8',
  },
  {
    id: 'abrigo',
    name: 'El Abrigo',
    lang: 'es',
    kind: quest,
    line: 'To cross an icy pass, weave three sacred threads into a coat.',
    credit: programs,
    art: abrigo,
    width: 480,
    height: 280,
    ground: '#e8e0d8',
    keep: [0.2, 0.8],
    position: '50% 50%',
    face: '#fff1f2',
    ink: '#be123c',
  },
  {
    id: 'tremor',
    name: 'After The Tremor',
    kind: quest,
    line: 'Two friends search a village struck by an earthquake.',
    credit: peru,
    art: tremor,
    width: 480,
    height: 280,
    ground: cream,
    keep: [0.26, 0.73],
    position: '50% 50%',
    face: '#f1f5f9',
    ink: '#334155',
  },
  {
    id: 'nora',
    name: 'Nora and the Impossible Homework',
    kind: quest,
    line: 'A friend helps Nora work through her self-doubt.',
    credit: programs,
    art: nora,
    width: 480,
    height: 280,
    ground: '#e8b870',
    keep: [0.19, 0.7],
    position: '45% 50%',
    face: '#fff7ed',
    ink: '#c2410c',
  },
  {
    id: 'suenos',
    name: 'Sueños nocturnos',
    lang: 'es',
    kind: quest,
    line: 'Tim follows his missing sister into a world of living nightmares.',
    credit: peru,
    art: suenos,
    width: 480,
    height: 280,
    ground: cream,
    keep: [0.41, 0.68],
    position: '54% 50%',
    face: '#faf5ff',
    ink: '#7e22ce',
  },
  {
    id: 'eldrune',
    name: 'Eldrune',
    kind: quest,
    line: 'A young mage listens for elemental runes and learns how to master them.',
    credit: peru,
    art: eldrune,
    width: 480,
    height: 280,
    ground: cream,
    keep: [0.33, 0.69],
    position: '51% 50%',
    face: '#fef2f2',
    ink: '#b91c1c',
  },
]

export const threadbareUrl = 'https://play.threadbare.game/'

// "3 of 8", for the counter and for screen readers.
export const place = (index: number) => `${index + 1} of ${games.length}`

// The keep box's centre: what a frame narrower than the art should be centred on.
export const centreOf = (game: CommunityGame) => (game.keep[0] + game.keep[1]) / 2
