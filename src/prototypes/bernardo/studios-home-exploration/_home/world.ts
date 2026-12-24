// One sample world for the three Home alternatives, so they tell the same story about the same learner.
// Programs, tasks and milestones come from the system's Programs context. Games in the making, plays, help
// requests and bounties are proposals: none of them is in the app today.
import gameBuilt from '~/assets/images/games/game-built.png'
import artAutumn from './art/game-autumn.webp'
import artBeach from './art/game-beach.webp'
import artExploreLeft from './art/game-explore-left.webp'
import artExploreRight from './art/game-explore-right.webp'
import artGodotLeft from './art/game-godot-left.webp'
import artGodotRight from './art/game-godot-right.webp'
import artLoom from './art/game-loom.webp'
import artMeadow from './art/game-meadow.webp'
import artMushrooms from './art/game-mushrooms.webp'
import artPurple from './art/game-purple.webp'
import artTeal from './art/game-teal.webp'
import heroArt from './art/hero.webp'
import pathBuild from './art/path-build.webp'
import pathLearn from './art/path-learn.webp'
import pathTeach from './art/path-teach.webp'
import bannerCore from './art/program-core.webp'
import bannerExplore from './art/program-explore.webp'
import bannerGodot from './art/program-godot.webp'
import face01 from './faces/face-01.webp'
import face02 from './faces/face-02.webp'
import face03 from './faces/face-03.webp'
import face04 from './faces/face-04.webp'
import face05 from './faces/face-05.webp'
import face06 from './faces/face-06.webp'
import face07 from './faces/face-07.webp'
import face08 from './faces/face-08.webp'
import face10 from './faces/face-10.webp'
import face11 from './faces/face-11.webp'
import face12 from './faces/face-12.webp'
import face14 from './faces/face-14.webp'

export const stages = ['guest', 'new', 'learning', 'graduate', 'contributor'] as const
export type Stage = (typeof stages)[number]

/** Whether a learner at `stage` has reached `from`. */
export const at = (stage: Stage, from: Stage) => stages.indexOf(stage) >= stages.indexOf(from)

export interface Person {
  name: string
  face?: string
}

export const people = {
  ana: { name: 'Ana', face: face01 },
  marco: { name: 'Marco', face: face02 },
  tomas: { name: 'Tomas', face: face03 },
  hana: { name: 'Hana', face: face04 },
  nia: { name: 'Nia', face: face05 },
  sofia: { name: 'Sofia', face: face06 },
  zara: { name: 'Zara', face: face07 },
  desmond: { name: 'Desmond', face: face08 },
  marcus: { name: 'Marcus', face: face10 },
  elena: { name: 'Elena', face: face11 },
  ravi: { name: 'Ravi', face: face12 },
  leila: { name: 'Leila', face: face14 },
  yuki: { name: 'Yuki' },
} satisfies Record<string, Person>

export const art = { hero: heroArt, pathLearn, pathTeach, pathBuild }

export interface Program {
  id: string
  name: string
  shape: string
  makes: string
  banner: string
  first?: boolean
}

export const programs: Program[] = [
  {
    id: 'explore-threadbare',
    name: 'Explore: Threadbare',
    shape: '13 one-hour workshops',
    makes: 'A piece of a community game',
    banner: bannerExplore,
    first: true,
  },
  {
    id: 'explore-godot',
    name: 'Explore: Godot',
    shape: '10 sessions',
    makes: 'A platformer level',
    banner: bannerGodot,
  },
  {
    id: 'core-threadbare',
    name: 'Core: Threadbare',
    shape: '18 sessions',
    makes: 'Your own StoryQuest',
    banner: bannerCore,
  },
]

/** Where Ana is in Core: Threadbare while she is learning. */
export const enrollment = {
  program: 'Core: Threadbare',
  banner: bannerCore,
  session: 8,
  sessions: 18,
  milestone: 'Mini-game',
  milestoneNumber: 3,
  milestones: 5,
  percent: 44,
  task: 'Add narrative text',
  due: 'Friday',
  nextSession: 'Today, 4:00 PM',
}

export const tasks = [
  { title: 'Add narrative text', status: 'In progress', color: 'success', due: 'Friday', xp: 150 },
  { title: 'Design and replace character(s)', status: 'Changes requested', color: 'warning', due: 'Today', xp: 225 },
  { title: 'Create and replace art assets', status: 'Not started', color: 'info', due: 'Next week', xp: 150 },
] as const

export interface Game {
  id: string
  title: string
  blurb: string
  by: Person
  program: string
  art: string
  /** Set while the game is still being made. */
  percent?: number
  step?: string
  /** Set once the game is playable. */
  plays?: number
  mine?: boolean
}

const lantern = {
  id: 'lantern',
  title: 'The Lantern Keeper',
  blurb: 'Relight a village one lantern at a time.',
  by: people.ana,
  program: 'Core: Threadbare',
  art: artAutumn,
  mine: true,
}

const making: Game[] = [
  {
    id: 'stitch',
    title: 'Stitch & Seek',
    blurb: 'Hide-and-seek where the world unravels behind you.',
    by: people.ravi,
    program: 'Core: Threadbare',
    art: artMeadow,
    percent: 55,
    step: 'Mini-game',
  },
  {
    id: 'threadbound',
    title: 'Threadbound',
    blurb: 'A needle that rewrites the terrain.',
    by: people.nia,
    program: 'Core: Threadbare',
    art: artLoom,
    percent: 80,
    step: 'Playtesting',
  },
  {
    id: 'tower',
    title: 'Tower of Odds',
    blurb: 'Every platform rolls a die.',
    by: people.sofia,
    program: 'Explore: Godot',
    art: artGodotLeft,
    percent: 60,
    step: 'Session 6 of 10',
  },
  {
    id: 'spooltown',
    title: 'Spooltown',
    blurb: 'The currency is thread and everyone owes someone.',
    by: people.leila,
    program: 'Core: Threadbare',
    art: artPurple,
    percent: 30,
    step: 'Intro & outro',
  },
  {
    id: 'cavern',
    title: 'Cavern Run',
    blurb: 'Ten rooms, one torch.',
    by: people.hana,
    program: 'Explore: Godot',
    art: artGodotRight,
    percent: 80,
    step: 'Session 8 of 10',
  },
]

const finished: Game[] = [
  {
    id: 'mending',
    title: 'The Mending Hour',
    blurb: 'Stitch the town back together before dawn.',
    by: people.tomas,
    program: 'Core: Threadbare',
    art: artTeal,
    plays: 214,
  },
  {
    id: 'orbit',
    title: 'Low Orbit Delivery',
    blurb: 'Parcel drops. The parcels are not happy about it.',
    by: people.zara,
    program: 'Explore: Godot',
    art: gameBuilt,
    plays: 148,
  },
  {
    id: 'driftwood',
    title: 'Driftwood Market',
    blurb: 'A trading scene built in three workshops.',
    by: people.yuki,
    program: 'Explore: Threadbare',
    art: artBeach,
    plays: 96,
  },
  {
    id: 'signal',
    title: 'Signal Garden',
    blurb: 'A one-hour build that grew legs.',
    by: people.elena,
    program: 'Explore: Threadbare',
    art: artMushrooms,
    plays: 61,
  },
  {
    id: 'relay',
    title: 'Relay',
    blurb: 'Two players, one keyboard, no talking.',
    by: people.marcus,
    program: 'Explore: Threadbare',
    art: artExploreRight,
    plays: 43,
  },
  {
    id: 'pong',
    title: 'Pong, But Haunted',
    blurb: 'The Pong mod, taken somewhere strange.',
    by: people.desmond,
    program: 'Explore: Godot',
    art: artExploreLeft,
    plays: 72,
  },
]

/** Ana's own game at a stage: nothing before she joins a program, in the making while she learns, playable after. */
export function myGame(stage: Stage): Game | null {
  if (stage === 'learning') return { ...lantern, percent: 45, step: 'Mini-game' }
  if (stage === 'graduate') return { ...lantern, plays: 37 }
  if (stage === 'contributor') return { ...lantern, plays: 112 }
  return null
}

/** The community's games at a stage, with Ana's own first in the list it belongs to. */
export function gamesFor(stage: Stage) {
  const mine = myGame(stage)
  return {
    mine,
    making: mine?.percent ? [mine, ...making] : making,
    finished: mine?.plays ? [mine, ...finished] : finished,
  }
}

export const kindIcons: Record<string, string> = {
  'Art & Sound': 'i-lucide-palette',
  Engineering: 'i-lucide-code-xml',
  'Game Design': 'i-lucide-puzzle',
  'Management & Production': 'i-lucide-clipboard-check',
}

/** Unpaid help another member asks for on their game, named by the app's contribution types. */
export const helpWanted = [
  {
    id: 'h1',
    title: 'Playtest the loom mini-game',
    game: making[1]!,
    kind: 'Management & Production',
    time: '30 min',
  },
  {
    id: 'h2',
    title: 'Draw tiles for the market stalls',
    game: making[3]!,
    kind: 'Art & Sound',
    time: '2 hours',
  },
  {
    id: 'h3',
    title: 'Write the shopkeeper’s dialogue',
    game: making[0]!,
    kind: 'Game Design',
    time: '1 hour',
  },
]

export interface Bounty {
  id: string
  title: string
  game: string
  art: string
  amount: number
  kind: string
  /** Set on the bounties Ana took. */
  status?: 'In review' | 'Paid'
}

export const bounties: Bounty[] = [
  {
    id: 'b1',
    title: 'Design a boss intro cutscene',
    game: 'Ink Drinker',
    art: pathTeach,
    amount: 40,
    kind: 'Art & Sound',
    status: 'In review',
  },
  {
    id: 'b2',
    title: 'Fix double-jump collision bug',
    game: 'Pixel Racer',
    art: pathLearn,
    amount: 25,
    kind: 'Engineering',
    status: 'Paid',
  },
  {
    id: 'b3',
    title: 'Compose a 30-second title theme',
    game: 'Star Weaver',
    art: pathBuild,
    amount: 60,
    kind: 'Art & Sound',
  },
  {
    id: 'b4',
    title: 'Write quest text for the harbour',
    game: 'Star Weaver',
    art: pathBuild,
    amount: 35,
    kind: 'Game Design',
  },
  {
    id: 'b5',
    title: 'Port the save system to the new build',
    game: 'Ink Drinker',
    art: pathTeach,
    amount: 120,
    kind: 'Engineering',
  },
]

export const myBounties = bounties.filter((bounty) => bounty.status)
export const openBounties = bounties.filter((bounty) => !bounty.status)

/** What Ana's accepted contributions add up to, as the Portfolio counts them. */
export const recognition = [
  { kind: 'Art & Sound', count: 2 },
  { kind: 'Game Design', count: 1 },
  { kind: 'Engineering', count: 1 },
]

export const events = [
  { title: 'Studio Live', month: 'Dec', day: '12', time: '6:00 PM' },
  { title: 'Game jam kickoff', month: 'Dec', day: '13', time: '1:00 PM' },
  { title: 'Pixel art workshop', month: 'Dec', day: '17', time: '5:00 PM' },
]

export type ProgramId = 'core-threadbare' | 'explore-threadbare' | 'explore-godot'

/**
 * Where Ana stands in each program while she is learning, for the program-shaped progress widgets. Shapes,
 * milestones, workshops, domains and session questions come from the Programs context; Ana's place in each,
 * her level's name and the dates are samples.
 */
export const journeys = {
  'core-threadbare': {
    program: 'Core: Threadbare',
    banner: bannerCore,
    heading: `Session ${enrollment.session} · ${enrollment.milestone}`,
    percent: enrollment.percent,
    count: { label: 'Sessions', value: `${enrollment.session} of ${enrollment.sessions}` },
    milestones: [
      { name: 'Ideation', sessions: '1–3' },
      { name: 'Intro & Outro', sessions: '4–5' },
      { name: 'Mini-game', sessions: '6–13' },
      { name: 'Playtesting', sessions: '14–16' },
      { name: 'Launch', sessions: '17–18' },
    ],
    current: 2,
    tasks: [
      { title: 'Redesign placeholder tilemap', done: true },
      { title: 'Connect scene-to-scene', done: true },
      { title: 'Add narrative text', done: false },
      { title: 'Design and replace character(s)', done: false },
      { title: 'Create and replace art assets', done: false },
    ],
  },
  'explore-threadbare': {
    program: 'Explore: Threadbare',
    banner: bannerExplore,
    heading: 'Workshop · QA & Playtesting',
    percent: 40,
    count: { label: 'Workshops', value: '2 of 5' },
    domains: [
      { name: 'Art', color: 'bg-yellow-400', soft: 'bg-yellow-50', icon: 'i-lucide-palette', done: 'Animation & Effects' },
      { name: 'Game Design', color: 'bg-purple-500', soft: 'bg-purple-50', icon: 'i-lucide-puzzle', done: 'Narrative & Storytelling' },
      { name: 'Engineering', color: 'bg-orange-500', soft: 'bg-orange-50', icon: 'i-lucide-code-xml' },
      { name: 'Management & Production', color: 'bg-blue-500', soft: 'bg-blue-50', icon: 'i-lucide-clipboard-check', next: 'QA & Playtesting' },
      { name: 'Go-To-Market', color: 'bg-red-500', soft: 'bg-red-50', icon: 'i-lucide-megaphone' },
    ],
    contributions: 2,
  },
  'explore-godot': {
    program: 'Explore: Godot',
    banner: bannerGodot,
    heading: 'Session 6 · Build and playtest',
    percent: 55,
    count: { label: 'Sessions', value: '6 of 10' },
    level: 'Lantern Leap',
    session: 6,
    sessions: 10,
    question: 'What makes a level good? What makes it great?',
    dates: 'Oct 20 – Dec 22',
    steps: [
      { title: 'Play and mod Pong', session: 1, done: true },
      { title: 'Level playable start to finish', session: 5, done: true },
      { title: 'Playtested by two people', session: 7, done: false },
      { title: 'Pitch deck', session: 8, done: false },
      { title: 'Finished level uploaded as a .zip', session: 10, done: false },
    ],
  },
} as const
