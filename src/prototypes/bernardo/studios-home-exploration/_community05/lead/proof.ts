import tremor from './art/tremor.webp'
import suenos from './art/suenos.webp'
import runes from './art/eldrune.webp'
import { quests, links, endstar, skills } from '../../_revised/content'
export { links, endstar, skills }
const author = 'Learners at Universidad Tecnológica del Perú'
export const stories = [
  {
    name: 'After The Tremor',
    art: tremor,
    credit: author,
    genre: 'Search · Adventure',
    intro: 'Two friends search a village struck by an earthquake.',
    prompt:
      'Build a place that tells players what happened before they arrived.',
  },
  {
    name: 'Sueños nocturnos',
    art: suenos,
    credit: author,
    genre: 'Dream · Adventure',
    intro: 'Tim follows his missing sister into a world of living nightmares.',
    prompt:
      'Imagine the same room in a dream. What is the first thing you would change?',
  },
  {
    name: 'Eldrune',
    art: runes,
    credit: author,
    genre: 'Magic · Mystery',
    intro:
      'A young mage listens for elemental runes and learns how to master them.',
    prompt:
      'Give the player a new power they can discover by paying attention.',
  },
  ...quests
    .filter((x) => x.name === 'El Abrigo')
    .map((x) => ({
      name: x.name,
      art: x.art,
      credit: x.credit,
      genre: 'Craft · Adventure',
      intro: x.pitch,
      prompt: x.lesson,
    })),
]
const pr = 'https://github.com/endlessm/threadbare/pull/'
export const patches = [
  {
    id: 'trail',
    num: '3006',
    kind: 'Animation & effects',
    headline: 'A thread should feel worth finding.',
    detail: 'Collectible threads now glow and leave a trail.',
    credit: '@MelMoyano',
    url: pr + '3006',
    art: skills[1]?.art,
    tone: '#85bd77',
    control: 'Collect the thread',
    icon: 'i-lucide-sparkles',
    before: 'A collectible on the ground.',
    after: 'A brief glow and a trail confirm the pickup.',
  },
  {
    id: 'animal',
    num: '2962',
    kind: 'Game feel & UX',
    headline: 'A pet deserves a little reaction.',
    detail: 'New animations when you pet cats or bother sheep.',
    credit: '@MeLoNaCo + @tef1cita',
    url: pr + '2962',
    art: skills[5]?.art,
    tone: '#eaa9a0',
    control: 'Pet the cat',
    icon: 'i-lucide-cat',
    before: 'A cat sits still.',
    after: 'The cat reacts to your touch.',
  },
  {
    id: 'zones',
    num: '2818',
    kind: 'Gameplay & systems programming',
    headline: 'Let the player know where they are.',
    detail: 'Area names appear as players move from one place to another.',
    credit: '@renato-sy',
    url: pr + '2818',
    art: skills[7]?.art,
    tone: '#9ec5d5',
    control: 'Enter the village',
    icon: 'i-lucide-map-pin',
    before: 'A player enters an area.',
    after: 'The name of the place appears on entry.',
  },
  {
    id: 'sign',
    num: '2936',
    kind: 'Aesthetics & visual design',
    headline: 'A sign can be part of the world.',
    detail: 'Level makers gained a new signpost they can place in a scene.',
    credit: '@joshuajenner',
    url: pr + '2936',
    art: skills[0]?.art,
    tone: '#edc984',
    control: 'Place the signpost',
    icon: 'i-lucide-signpost',
    before: 'An unsigned path.',
    after: 'A reusable signpost helps a level maker mark the fork.',
  },
] as const
