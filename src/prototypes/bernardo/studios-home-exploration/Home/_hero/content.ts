import endstar from '~/assets/images/endstar-bg.webp'
import elder from './art/elder.png'
import exploreThreadbare from './art/explore-threadbare.webp'
import musician from './art/musician.png'
import pixelStitch from './art/pixel-stitch.webp'
import player from './art/player.png'
import abrigo from './art/sq-abrigo.webp'
import eldrune from './art/sq-eldrune.webp'
import lino from './art/sq-lino.webp'
import nora from './art/sq-nora.webp'
import renya from './art/sq-renya.webp'
import storyvore from './art/storyvore.png'
import threadbare from './art/threadbare.webp'
import thrower from './art/thrower.png'

// What the hero's four choices show, kept apart from any layout so every hero version can draw it its own way.
// Sources and which parts are samples are listed under Hero in `Home/Content status.md`.

export const urls = {
  threadbare: 'https://play.threadbare.game/',
  endstar: 'https://endlessstudios.com/endstar',
  bounties: 'https://contributions.endlessstudios.com/',
} as const

// Learn: Joana's first course, "Make your first game" (Onboarding Flows). Titles, what each makes, tools and steps
// are hers; the lengths are her samples.
export interface Lesson {
  id: string
  title: string
  make: string
  mins: number
  tool: string
  steps: string[]
  art: string
  // A sprite drawn big on a tile, or a screenshot that fills the frame.
  pixel: boolean
}

export const course = {
  title: 'Make your first game',
  line: 'Seven short lessons. By the end you’ll have a mini-game of your own inside Threadbare.',
  lessons: [
    {
      id: 'q1',
      title: 'Play a mini-game, then pull it apart',
      make: 'Find out what a mini-game is made of',
      mins: 5,
      tool: 'Threadbare',
      art: exploreThreadbare,
      pixel: false,
      steps: [
        'Play the Void quest to the end.',
        'Write down three things you liked.',
        'Spot the art, the music and the words.',
      ],
    },
    {
      id: 'q2',
      title: 'Draw your hero',
      make: 'A 32-pixel hero',
      mins: 8,
      tool: 'Pixel Stitch',
      art: player,
      pixel: true,
      steps: [
        'Open Pixel Stitch.',
        'Start from the hero outline, or a blank canvas.',
        'Pick four colors and fill your hero in.',
      ],
    },
    {
      id: 'q3',
      title: 'Give your hero a friend',
      make: 'A character to talk to',
      mins: 6,
      tool: 'Patches',
      art: thrower,
      pixel: true,
      steps: ['Open Patches.', 'Mix a head, a body and a hat.', 'Name your character.'],
    },
    {
      id: 'q4',
      title: 'Write what they say',
      make: 'A conversation with a choice',
      mins: 7,
      tool: 'Whispering Well',
      art: elder,
      pixel: true,
      steps: [
        'Open Whispering Well.',
        'Write three lines for your character.',
        'Add one choice the player can make.',
      ],
    },
    {
      id: 'q5',
      title: 'Make a theme song',
      make: 'An eight-bar loop',
      mins: 6,
      tool: 'Melody Loom',
      art: musician,
      pixel: true,
      steps: [
        'Open Melody Loom.',
        'Pick a mood: brave, sleepy or spooky.',
        'Loom eight bars and loop them.',
      ],
    },
    {
      id: 'q6',
      title: 'Stitch your scene together',
      make: 'Your quest, playable',
      mins: 10,
      tool: 'PatchWorkShop',
      art: pixelStitch,
      pixel: false,
      steps: [
        'Open PatchWorkShop.',
        'Drop in your hero, your friend, the talk and the song.',
        'Press play and walk through it.',
      ],
    },
    {
      id: 'q7',
      title: 'Share it and play a friend’s',
      make: 'Your first players',
      mins: 4,
      tool: 'The Workshop',
      art: storyvore,
      pixel: true,
      steps: [
        'Post your quest in New and noteworthy.',
        'Send the link to two friends.',
        'Play someone else’s quest and leave a reaction.',
      ],
    },
  ] as Lesson[],
}

// The signed-in sidebar of Joana's flows, drawn inside the lesson window.
export const sidebar = [
  { label: 'Workshop', icon: 'i-lucide-house' },
  { label: 'Play', icon: 'i-lucide-gamepad-2' },
  { label: 'Learn', icon: 'i-lucide-graduation-cap', active: true },
  { label: 'Make', icon: 'i-lucide-hammer' },
  { label: 'Contribute', icon: 'i-lucide-puzzle' },
]

// Teach: the system's Programs. The training's four parts, and one playbook per program with its real size and ages.
export const training = {
  name: 'Educator Training',
  parts: ['Overview', 'Structure and tools', 'Walk the Walk', 'Wrap-up'],
  note: 'Free, at your own pace',
}

export const playbooks = [
  { level: 'Explore', game: 'Threadbare', size: '13 workshops', count: 13, unit: 'workshops', ages: 'Ages 13+' },
  { level: 'Explore', game: 'Godot', size: '10 sessions', count: 10, unit: 'sessions', ages: 'Ages 13+' },
  { level: 'Core', game: 'Threadbare', size: '18 sessions', count: 18, unit: 'sessions', ages: 'Ages 15+' },
  { level: 'More', game: 'Threadbare', size: '6 milestones', count: 6, unit: 'milestones', ages: 'Ages 15+' },
] as const

// What a playbook holds, drawn as its first page: the program's own sessions (or workshops, or milestones) and
// what learners make in each, from the system's Programs (the published playbooks, October 2026), shortened.
export interface PlaybookRow {
  // The session's number, or for Explore: Threadbare (workshops in any order) its domain.
  lead: string
  title: string
  makes: string
}

export interface PlaybookPage {
  id: string
  level: 'Explore' | 'Core' | 'More'
  game: string
  count: number
  unit: string
  ages: string
  about: string
  rows: PlaybookRow[]
  // The rows left out, if any.
  more?: string
}

export const playbookPages: PlaybookPage[] = [
  {
    id: 'explore-threadbare',
    level: 'Explore',
    game: 'Threadbare',
    count: 13,
    unit: 'workshops',
    ages: 'Ages 13+',
    about: 'One-hour workshops that stand on their own. Run them in any order.',
    rows: [
      { lead: 'Art', title: 'Aesthetics & Visual Design', makes: 'An original pixel-art asset' },
      { lead: 'Art', title: 'Music & Sound', makes: 'An original sound effect' },
      { lead: 'Engineering', title: 'Gameplay & Systems Programming', makes: 'Modified character mechanics' },
      { lead: 'Game Design', title: 'Narrative & Storytelling', makes: 'A short written piece of Threadbare lore' },
      { lead: 'Go to Market', title: 'Marketing', makes: 'A swag mockup for a persona' },
    ],
    more: 'And 8 more workshops',
  },
  {
    id: 'explore-godot',
    level: 'Explore',
    game: 'Godot',
    count: 10,
    unit: 'sessions',
    ages: 'Ages 13+',
    about: 'Ten one-hour sessions, from a first mod to a level of your own.',
    rows: [
      { lead: '1', title: 'Pong Mods', makes: 'A Pong mod' },
      { lead: '2', title: 'Platformer Mod', makes: 'A platformer mod' },
      { lead: '3', title: 'Practice Level', makes: 'A playable practice level' },
      { lead: '4', title: 'Problem Decomp', makes: 'A decomposition diagram' },
      { lead: '5', title: 'Level Design Document', makes: 'A working level and its design document' },
    ],
    more: 'And 5 more sessions, to a final level and a pitch',
  },
  {
    id: 'core-threadbare',
    level: 'Core',
    game: 'Threadbare',
    count: 18,
    unit: 'sessions',
    ages: 'Ages 15+',
    about: 'Teams make their own StoryQuest in Godot, like real developers.',
    rows: [
      { lead: '1', title: 'What Makes a Game', makes: 'A core-loop sketch for a game idea' },
      { lead: '2', title: 'Blue Sky Brainstorming', makes: 'A board of StoryQuest ideas' },
      { lead: '3', title: 'Get Set Up in Godot', makes: 'A first Godot scene' },
      { lead: '4', title: 'Make the Mechanic Yours', makes: 'A customized game mechanic' },
      { lead: '5', title: 'Build the Void Together', makes: 'A challenge built as a team' },
    ],
    more: 'And 13 more sessions, to Showcase Day',
  },
  {
    id: 'more-threadbare',
    level: 'More',
    game: 'Threadbare',
    count: 6,
    unit: 'milestones',
    ages: 'Ages 15+',
    about: 'Learners take a real issue from Threadbare’s backlog and build it.',
    rows: [
      { lead: '1', title: 'Orient and Select', makes: 'A claimed backlog issue' },
      { lead: '2', title: 'Research and Plan', makes: 'A plan attached to the issue' },
      { lead: '3a', title: 'Build and Prototype', makes: 'A working prototype' },
      { lead: '3b', title: 'Peer Feedback', makes: 'Changes made from feedback' },
      { lead: '3c', title: 'Finalize and Submit', makes: 'A pull request merged into the game' },
      { lead: '4', title: 'Reflect and Celebrate', makes: 'A reflection, and kudos for peers' },
    ],
  },
]

// Play: the studio's two games, then StoryQuests made by learners, with the credits the Threadbare showcase gives.
export interface Game {
  id: string
  name: string
  art: string
  artPosition?: string
  // How much closer the cover comes, around artPosition, when its subject is small.
  artZoom?: number
  // A tall card's own crop, when the wide one would slice its subject.
  artPositionTall?: string
  artZoomTall?: number
  credit: string
  // How it runs: in the browser, inside Threadbare, or installed.
  runs: string
  runsIcon: string
  ours: boolean
}

const peru = 'Universidad Tecnológica del Perú'
const inThreadbare = { runs: 'Plays in Threadbare', runsIcon: 'i-lucide-globe' }

export const games: Game[] = [
  {
    id: 'threadbare',
    name: 'Threadbare',
    art: threadbare,
    artPosition: '9% 20%',
    artZoom: 1.3,
    artPositionTall: '0% 20%',
    artZoomTall: 2,
    credit: 'Endless Access and learner teams',
    runs: 'Plays in your browser',
    runsIcon: 'i-lucide-globe',
    ours: true,
  },
  {
    id: 'endstar',
    name: 'Endstar',
    art: endstar,
    artPosition: '78% 40%',
    credit: 'Endless Access',
    runs: 'Install on PC or Mac',
    runsIcon: 'i-lucide-download',
    ours: true,
  },
  { id: 'lino', name: 'El Hilo Que No Tejí', art: lino, credit: `@Nox871 and team, ${peru}`, ...inThreadbare, ours: false },
  { id: 'renya', name: 'Renya: Beyond Sorrow', art: renya, credit: `Learners at ${peru}`, ...inThreadbare, ours: false },
  {
    id: 'abrigo',
    name: 'El Abrigo',
    art: abrigo,
    artPosition: '56% 86%',
    artZoom: 1.8,
    credit: 'Explore and Core learners',
    ...inThreadbare,
    ours: false,
  },
  { id: 'eldrune', name: 'Eldrune', art: eldrune, credit: `Learners at ${peru}`, ...inThreadbare, ours: false },
  { id: 'nora', name: 'Nora and the Impossible Homework', art: nora, credit: 'Explore and Core learners', ...inThreadbare, ours: false },
]

// Contribute: one example of each kind of request. Samples from Joana's flows, the only place they exist.
export type RequestKind = 'bounty' | 'challenge' | 'help'

export interface ContributeRequest {
  kind: RequestKind
  // The kind's name, the first thing a visitor reads.
  label: string
  icon: string
  // What is missing from the game, in the scene.
  missing: string
  title: string
  detail: string
  // The request said as one plain sentence, for a hero that tells them as text.
  sentence: string
  // Paid work is for adults; what anyone can earn instead.
  paid?: { amount: string; ages: string }
  earn: string
  // Each request's own way forward. Without href it goes nowhere yet (no such page exists).
  action: { label: string; href?: string }
}

export const requests: ContributeRequest[] = [
  {
    kind: 'bounty',
    label: 'Bounty',
    icon: 'i-lucide-coins',
    missing: 'The village’s sound',
    title: 'Three ambient loops for the village',
    detail: 'Paid work on a real game.',
    sentence: 'Threadbare’s village needs three ambient loops.',
    paid: { amount: '$50', ages: '18+' },
    earn: 'Under 18: your name in the credits',
    action: { label: 'See the bounty', href: urls.bounties },
  },
  {
    kind: 'challenge',
    label: 'Monthly challenge',
    icon: 'i-lucide-trophy',
    missing: 'A house on the empty plot',
    title: 'Build a house for the village',
    detail: 'Ends Jan 15',
    sentence: 'This month, everyone builds a house for the village.',
    earn: 'The best houses move into Threadbare',
    action: { label: 'Join the challenge' },
  },
  {
    kind: 'help',
    label: 'Help wanted',
    icon: 'i-lucide-hand-helping',
    missing: 'A character nobody has drawn yet',
    title: 'Rosmery needs a character for Night Market',
    detail: 'Rosmery’s game began at the Lore Jam.',
    sentence: 'Rosmery needs a character for her game, Night Market.',
    earn: 'Make a game with someone',
    action: { label: 'Offer to help' },
  },
]
