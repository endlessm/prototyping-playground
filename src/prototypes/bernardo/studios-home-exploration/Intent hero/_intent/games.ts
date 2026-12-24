import endstar from '~/assets/images/endstar-bg.webp'
import tremor from '../../_community05/lead/art/tremor.webp'
import eldrune from '../../_community05/lead/art/eldrune.webp'
import abrigo from '../../_guest/art/sq-abrigo.webp'
import lino from '../../_guest/art/sq-hilo-lino.webp'
import nora from '../../_guest/art/sq-nora.webp'
import renya from '../../_guest/art/sq-renya.webp'
import threadbare from '../../_home/art/game-loom.webp'
import type { Offer } from './offers'

const accent = '#f43f5e'
const peru = 'Learners at Universidad Tecnológica del Perú'
const programs = 'Learners in Explore and Core programs'

// A StoryQuest is a learner's own mini-game story, played inside Threadbare. Names, art and credits are the ones
// this prototype's guest homes already use.
const quest = (
  id: string,
  name: string,
  art: string,
  line: string,
  credit: string,
): Offer => ({
  id,
  name,
  short: name,
  kind: 'StoryQuest · By learners',
  line,
  getLabel: 'Made by',
  get: credit,
  facts: ['Inside Threadbare', 'Free'],
  cta: 'Play in Threadbare',
  accent,
  art,
  cover: true,
})

export const games: Offer[] = [
  {
    id: 'threadbare',
    name: 'Threadbare',
    short: 'Threadbare',
    kind: 'Our game',
    line: 'A story-driven RPG in a world made of fabric that is slowly unraveling.',
    getLabel: 'Made by',
    get: 'Endless Access and the community',
    facts: ['Free', 'In your browser', 'No account'],
    cta: 'Play Threadbare',
    accent,
    art: threadbare,
    cover: true,
  },
  {
    id: 'endstar',
    name: 'Endstar',
    short: 'Endstar',
    kind: 'Our game',
    line: 'Our other game, installed on your computer from the app.',
    getLabel: 'Made by',
    get: 'Endless Access',
    facts: ['PC or Mac', 'Installs with a launcher'],
    cta: 'Install Endstar',
    accent,
    art: endstar,
    cover: true,
    artPosition: '78% 40%',
  },
  quest(
    'lino',
    'El Hilo Que No Tejí',
    lino,
    'Lino searches a world of broken memories for his dog, Manchitas.',
    peru,
  ),
  quest(
    'renya',
    'Renya: Beyond Sorrow',
    renya,
    'Learn to listen to help lost souls find their way.',
    peru,
  ),
  quest(
    'abrigo',
    'El Abrigo',
    abrigo,
    'To cross an icy pass, weave three sacred threads into a coat.',
    programs,
  ),
  quest(
    'nora',
    'Nora and the Impossible Homework',
    nora,
    'A friend helps Nora work through her self-doubt.',
    programs,
  ),
  quest(
    'tremor',
    'After The Tremor',
    tremor,
    'Two friends search a village struck by an earthquake.',
    peru,
  ),
  quest(
    'eldrune',
    'Eldrune',
    eldrune,
    'A young mage listens for elemental runes and learns how to master them.',
    peru,
  ),
]
