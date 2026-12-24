import threadbare from '../../_home/art/game-loom.webp'
import abrigo from '../../_guest/art/sq-abrigo.webp'
import lino from '../../_guest/art/sq-hilo-lino.webp'
import nora from '../../_guest/art/sq-nora.webp'
import renya from '../../_guest/art/sq-renya.webp'
import eldrune from '../../_community05/lead/art/eldrune.webp'
import suenos from '../../_community05/lead/art/suenos.webp'
import tremor from '../../_community05/lead/art/tremor.webp'
import codeChip from '../_intent/clay/code-chip.webp'
import controller from '../_intent/clay/controller.webp'
import palette from '../_intent/clay/palette.webp'
import rocket from '../_intent/clay/rocket.webp'
import storybook from '../_intent/clay/storybook.webp'

export const makeYourOwnArt = controller

export interface RailGame {
  id: string
  name: string
  art: string
  by: 'learners' | 'community'
  credit: string
  kind: string
}

const peru = 'Universidad Tecnológica del Perú'
const programs = 'Explore and Core learners'

// Real StoryQuests from the Threadbare showcase, and Threadbare itself, which the community helps build.
export const railGames: RailGame[] = [
  { id: 'lino', name: 'El Hilo Que No Tejí', art: lino, by: 'learners', credit: `@Nox871 and team, ${peru}`, kind: 'StoryQuest' },
  { id: 'renya', name: 'Renya: Beyond Sorrow', art: renya, by: 'learners', credit: peru, kind: 'StoryQuest' },
  { id: 'threadbare', name: 'Threadbare', art: threadbare, by: 'community', credit: 'Endless Access and learner teams', kind: 'RPG · In your browser' },
  { id: 'abrigo', name: 'El Abrigo', art: abrigo, by: 'learners', credit: programs, kind: 'StoryQuest' },
  { id: 'tremor', name: 'After The Tremor', art: tremor, by: 'learners', credit: peru, kind: 'StoryQuest' },
  { id: 'nora', name: 'Nora and the Impossible Homework', art: nora, by: 'learners', credit: programs, kind: 'StoryQuest' },
  { id: 'suenos', name: 'Sueños nocturnos', art: suenos, by: 'learners', credit: peru, kind: 'StoryQuest' },
  { id: 'eldrune', name: 'Eldrune', art: eldrune, by: 'learners', credit: peru, kind: 'StoryQuest' },
]

export type LevelId = 'explore' | 'core' | 'more' | 'encore'

export interface Level {
  id: LevelId
  name: string
  line: string
  facts: string[]
  art: string
}

// The ladder from learning-model.md and programs.md. Explore is where a new learner starts.
export const levels: Level[] = [
  {
    id: 'explore',
    name: 'Explore',
    line: '13 one-hour workshops. You make one real thing in each.',
    facts: ['Ages 13+', '150 XP each'],
    art: palette,
  },
  {
    id: 'core',
    name: 'Core',
    line: 'Build a StoryQuest with your team and show it on Showcase Day.',
    facts: ['Ages 15+', '18 sessions'],
    art: storybook,
  },
  {
    id: 'more',
    name: 'More',
    line: 'Take an issue from the real game. Get your work merged.',
    facts: ['Ages 15+', 'After Core'],
    art: codeChip,
  },
  {
    id: 'encore',
    name: 'Encore',
    line: 'Work with the team on features for official releases.',
    facts: ['Ages 18+', 'By invitation'],
    art: rocket,
  },
]

export const workshops = [
  { name: 'Make a pixel-art asset', done: true },
  { name: 'Make a sound effect', done: true },
  { name: 'Change how a character jumps', done: false },
]

export const milestones = ['Design', 'Plan', 'Build', 'Pitch', 'Showcase']
