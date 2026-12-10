// The sample world for Onboarding Flows (Joana's spec doc "Onboarding Flows (WIP)", Jul 2026, and the Figma file
// Login, section 3036:4024). Program names come from the live catalogue; cohorts, dates, games, bounties and GitHub
// tasks are samples, labelled as such on screen where it matters.
import coreThreadbare from './art/core-threadbare.jpg'
import exploreGodot from './art/explore-godot.jpg'
import exploreThreadbare from './art/explore-threadbare.png'
import facilitators from './art/endless-access-facilitators.png'
import explorers from './art/explorers-mastery-track.jpg'
import fellowship from './art/fellowship.jpg'
import c1 from './art/c1.jpg'
import c3 from './art/c3.jpg'
import c10 from './art/c10.jpg'
import c11 from './art/c11.jpg'
import c12 from './art/c12.jpg'
import c13 from './art/c13.jpg'
import a1 from './art/avatars/a1.jpg'
import a2 from './art/avatars/a2.jpg'
import a3 from './art/avatars/a3.jpg'
import a4 from './art/avatars/a4.jpg'
import a5 from './art/avatars/a5.jpg'
import a6 from './art/avatars/a6.jpg'
import a7 from './art/avatars/a7.jpg'
import a8 from './art/avatars/a8.jpg'
import a9 from './art/avatars/a9.jpg'
import a10 from './art/avatars/a10.jpg'
import a11 from './art/avatars/a11.jpg'
import a12 from './art/avatars/a12.jpg'

/** The preset avatar library (M3): what a young learner can pick before consent, and anyone can pick at all. */
export const AVATARS = [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12]

export type Persona = 'learn' | 'teach' | 'contribute'

/** The three intent cards (guest home and direct sign-up). Play has no card: the surface around them is play. */
export const INTENTS: { id: Persona; title: string; body: string; icon: string; art: string; to: string }[] = [
  {
    id: 'learn',
    title: 'I want to learn to make games',
    body: 'Join a program or workshop and learn alongside other creators.',
    icon: 'i-lucide-graduation-cap',
    art: coreThreadbare,
    to: 'Programs',
  },
  {
    id: 'teach',
    title: 'I want to bring this to a class or program I run',
    body: 'Training, lesson plans and fellow educators.',
    icon: 'i-lucide-presentation',
    art: facilitators,
    to: 'Programs',
  },
  {
    id: 'contribute',
    title: 'I want to contribute to the community',
    body: 'Help make real games alongside the people behind them.',
    icon: 'i-lucide-git-pull-request-arrow',
    art: exploreThreadbare,
    to: 'Contribute',
  },
]

export interface Cohort {
  id: string
  label: string
  starts: string
  schedule: string
  seats?: string
}

export interface Program {
  id: string
  name: string
  tagline: string
  makes: string
  audience: 'learner' | 'educator' | 'partner'
  art: string
  pixel?: boolean
  age: string
  format: string[]
  tags: string[]
  /** Scheduled open cohorts. None means the program page offers the waitlist. */
  cohorts: Cohort[]
  selfGuided?: boolean
  credential: string
}

export const PROGRAMS: Program[] = [
  {
    id: 'core-threadbare',
    name: 'Core: Threadbare',
    tagline: 'Design and build a playable StoryQuest, then contribute it to the open-source game Threadbare.',
    makes: 'A StoryQuest for Threadbare',
    audience: 'learner',
    art: coreThreadbare,
    pixel: true,
    age: '15+',
    format: ['Live cohort'],
    tags: ['Live cohort', 'Godot', 'Intermediate'],
    cohorts: [
      { id: 'jan', label: 'January cohort', starts: 'Jan 12', schedule: 'Tue & Thu · 4pm', seats: '8 seats left' },
      { id: 'feb', label: 'February cohort', starts: 'Feb 9', schedule: 'Mon & Wed · 6pm' },
    ],
    selfGuided: true,
    credential: 'Certificate + ASU microcredential',
  },
  {
    id: 'explore-threadbare',
    name: 'Explore: Threadbare',
    tagline: 'Kickstart your journey from player to creator.',
    makes: 'Your first level in Threadbare',
    audience: 'learner',
    art: exploreThreadbare,
    pixel: true,
    age: '13+',
    format: ['Workshops'],
    tags: ['Workshops', 'Beginner'],
    cohorts: [{ id: 'dec', label: 'Winter workshops', starts: 'Dec 15', schedule: 'Saturdays · 11am' }],
    credential: 'XP for every task',
  },
  {
    id: 'explore-godot',
    name: 'Explore: Godot',
    tagline: 'Script, design and ship a playable platformer level in the Godot Engine.',
    makes: 'A platformer level',
    audience: 'learner',
    art: exploreGodot,
    age: '13+',
    format: ['Live cohort'],
    tags: ['Live cohort', 'Godot', 'Beginner'],
    cohorts: [],
    credential: 'Certificate + ASU microcredential',
  },
  {
    id: 'fellowship',
    name: 'Fellowship',
    tagline: 'A season of mentored game-making for creators ready to ship.',
    makes: 'A shipped game',
    audience: 'learner',
    art: fellowship,
    age: '18+',
    format: ['Mentor guided'],
    tags: ['Mentor guided', 'Advanced'],
    cohorts: [],
    credential: 'Certificate of Completion',
  },
  {
    id: 'facilitators',
    name: 'Endless Access Facilitators',
    tagline: 'Everything you need to run an Endless program with your own learners.',
    makes: 'Your plan for running a program',
    audience: 'educator',
    art: facilitators,
    age: 'Educators',
    format: ['Self-paced', 'Live cohort'],
    tags: ['For educators', 'Self-paced', 'Playbooks'],
    cohorts: [{ id: 'edu-jan', label: 'January training', starts: 'Jan 14', schedule: 'Self-paced · 2 live calls' }],
    credential: 'Facilitator certificate',
  },
  {
    id: 'explorers',
    name: 'Explorers Program',
    tagline: 'Run by partner schools. Join with the code your teacher gives you.',
    makes: 'Your first games, with your class',
    audience: 'partner',
    art: explorers,
    age: 'Partner schools',
    format: ['With your school'],
    tags: ['Join with a code'],
    cohorts: [],
    credential: 'XP for every task',
  },
]

export const programById = (id: string) => PROGRAMS.find((p) => p.id === id) ?? PROGRAMS[0]!

/** Partner join codes. Restricted (NDPA) accounts are pre-provisioned: the code is the whole wall. */
export const CODES = {
  'EXPLORE-4821': { kind: 'restricted' as const, cohort: 'Ms. Cho’s class', org: 'Maple Ridge Middle School', programId: 'explorers' },
  'MAPLE-7Q2K': { kind: 'closed' as const, cohort: 'Brightwater Saturday club', org: 'Brightwater Library', programId: 'core-threadbare' },
}
export type Code = keyof typeof CODES

export const GAMES = [
  { id: 'threadbare', title: 'Threadbare', by: 'Endless Access & community', art: exploreThreadbare, genre: 'Adventure', tags: ['Open source', 'Story'], pixel: true },
  { id: 'lantern', title: 'Lantern Keeper', by: 'pip_makes', art: c1, genre: 'Puzzle', tags: ['StoryQuest'] },
  { id: 'moth', title: 'Moth Run', by: 'arizagadd', art: c3, genre: 'Platformer', tags: ['Godot'] },
  { id: 'loom', title: 'Loom & Larks', by: 'Ms. Cho’s class', art: c10, genre: 'Adventure', tags: ['Cohort project'] },
  { id: 'tide', title: 'Low Tide', by: 'indie7', art: c11, genre: 'Puzzle', tags: ['Jam'] },
  { id: 'kites', title: 'Kite Fight', by: 'BrightFox', art: c12, genre: 'Arcade', tags: ['Multiplayer'] },
  { id: 'night', title: 'Night Market', by: 'Rosmery', art: c13, genre: 'Story', tags: ['Lore Jam winner'] },
]
export const gameById = (id: string) => GAMES.find((g) => g.id === id) ?? GAMES[0]!

export const BOUNTIES = [
  { reward: '$150', title: 'Character sprite sheet — dungeon warrior', body: 'A full sprite sheet: idle, walk, attack, death and hurt.', tags: ['Art', 'Medium'], left: '14 days left' },
  { reward: '$50', title: 'Ambient dungeon soundscape — 3 loops', body: 'Three ambient loops for different dungeon biomes, 60–90 seconds each.', tags: ['Audio', 'Medium'], left: '7 days left' },
  { reward: 'Portfolio', title: 'Title screen illustration', body: 'A title screen for a cozy fishing game, in a soft pixel style.', tags: ['Art', 'Easy'], left: '7 days left' },
]

export const GITHUB_TASKS = [
  { id: 412, title: 'Add a sound when the lantern lights up', labels: ['good first issue', 'audio'], repo: 'endlessm/threadbare' },
  { id: 398, title: 'Fix: sheep can walk through the fence near the mill', labels: ['good first issue', 'bug'], repo: 'endlessm/threadbare' },
  { id: 377, title: 'Translate the Void quest dialogue into Spanish', labels: ['translation'], repo: 'endlessm/threadbare' },
  { id: 365, title: 'Draw a new tile set for the moth caves', labels: ['art', 'help wanted'], repo: 'endlessm/threadbare' },
]

export const EVENTS = [{ title: 'When to stop tweaking and show the world your game', meta: 'Loom Lounge · Friday at 3pm' }]

export const SESSIONS = [
  { n: 1, title: 'Welcome to Threadbare', tasks: ['Play the first StoryQuest', 'Share one thing you loved'] },
  { n: 2, title: 'Your first change', tasks: ['Move a sheep, change a line of dialogue'] },
  { n: 3, title: 'Tiles and maps', tasks: ['Paint a new room'] },
  { n: 4, title: 'Characters that talk', tasks: ['Write a two-line conversation'] },
]

export const FEED = [
  { who: 'arizagadd', where: '#Announcements', title: 'My new project', body: 'Searching for your family and tangling with characters from Emirati folklore in this first-person stealth horror game.', art: c3, likes: 4, comments: 3 },
  { who: 'Threadbare', where: 'Blog update', title: 'Threadbare 0.2.0', body: 'After a two-month gap we released 0.2.0: the placeholder art in the Void quest is replaced, and a tutorial quest now opens the game. Go annoy some sheep!', art: exploreThreadbare, pixel: true, likes: 12, comments: 5 },
]

/** The checklist items. `win` marks the first win, the final item: completing it completes onboarding. */
export interface Item {
  id: string
  label: string
  hint?: string
  win?: boolean
}

const ACCOUNT: Item = { id: 'account', label: 'Account created' }
const CONDUCT: Item = { id: 'conduct', label: 'Agree to the house rules' }
const INTRO: Item = { id: 'intro', label: 'Say hi to your cohort', hint: 'Only your cohort sees it' }
const LIVE: Item = { id: 'live', label: 'Join your first live session', hint: 'Tue, Jan 12 · 4pm' }

export type Flow = 'restricted' | 'closed' | 'open' | 'educator' | 'comment' | 'contributor'

export const CHECKLISTS: Record<Flow, Item[]> = {
  restricted: [ACCOUNT, CONDUCT, INTRO, { id: 'task', label: 'Complete your first task', hint: 'Your cohort sees it, likes it and comments', win: true }],
  closed: [ACCOUNT, CONDUCT, INTRO, LIVE, { id: 'task', label: 'Submit your first task to the cohort feed', win: true }],
  open: [ACCOUNT, CONDUCT, INTRO, LIVE, { id: 'task', label: 'Submit your first task to the cohort feed', win: true }],
  educator: [ACCOUNT, CONDUCT, { id: 'training', label: 'Join the educator training program', win: true }],
  comment: [ACCOUNT, CONDUCT, { id: 'comment', label: 'Post your first comment', hint: 'You’ll follow the game', win: true }],
  contributor: [ACCOUNT, CONDUCT, { id: 'github', label: 'Connect GitHub' }, { id: 'claim', label: 'Claim your first contribution task', win: true }],
}

/** Which flow each checklist narrates, in the spec's numbering. */
export const FLOW_LABEL: Record<Flow, string> = {
  restricted: 'Flow 1a · Restricted partner learner',
  closed: 'Flow 1b · Partner learner, closed cohort',
  open: 'Flow 2a · Cold arrival, open cohort',
  educator: 'Flow 5 · Educator',
  comment: 'Flow 4 · Comment on a game',
  contributor: 'Flow 6 · Contributor',
}

/** Where each checklist lives (program page is primary; home mirrors it). */
export const FLOW_HOME: Record<Flow, string> = {
  restricted: 'Cohort',
  closed: 'Cohort',
  open: 'Cohort',
  educator: 'Educator cohort',
  comment: 'Game',
  contributor: 'Game',
}

export const CELEBRATION: Record<Flow, { title: string; body: string }> = {
  restricted: { title: 'Your first task is done!', body: 'Your class can see it now. Likes and comments from your cohort will show up here.' },
  closed: { title: 'Your first task is in the feed!', body: 'Your cohort can see it, like it and comment on it. That’s you, making games.' },
  open: { title: 'Your first task is in the feed!', body: 'Your cohort can see it, like it and comment on it. That’s you, making games.' },
  educator: { title: 'You’re in the training', body: 'Your playbooks and the next live call are on the program page. Welcome, fellow educator.' },
  comment: { title: 'Your first comment is up', body: 'You now follow Threadbare, so you’ll hear when it updates.' },
  contributor: { title: 'You claimed your first task', body: 'It’s yours on GitHub now. When your pull request lands, it shows up on your profile.' },
}
