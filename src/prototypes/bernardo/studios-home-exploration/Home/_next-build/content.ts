import aesthetics from './art/aesthetics.webp'
import animation from './art/animation.webp'
import music from './art/music.webp'
import systems from './art/systems.webp'
import narrative from './art/narrative.webp'
import publishing from './art/publishing.webp'
import clayShield from './art/clay-shield.webp'
import clayStepsFlag from './art/clay-steps-flag.webp'
import clayTrophy from './art/clay-trophy.webp'
import clayPalette from './art/clay-palette.webp'
import clayStorybook from './art/clay-storybook.webp'
import { domains, type DomainId } from '../_kit/tokens'

// The five cells of "Your next build starts here", with no layout, so each version draws them its own way.
// What is real, a sample or proposed is listed under Next build in `Home/Content status.md`.

export type CellId = 'ai' | 'pathways' | 'xp' | 'tools' | 'quests'

export interface Cell {
  id: CellId
  title: string
  // One short line under the title.
  line: string
  icon: string
  // Clay object for versions led by illustration.
  clay: string
  clayAlt: string
  // `color` fills, `ink` reads as text on white and on `soft` (AA), `soft` is the cell's tint.
  color: string
  ink: string
  soft: string
  // A deeper tint for cells painted in colour (v02). Ink text on it still passes AA.
  wash: string
}

export const cells: Record<CellId, Cell> = {
  ai: {
    id: 'ai',
    title: 'Responsible use of AI',
    line: 'Work made with AI says so. Lessons ask what an answer means, not only for the fix.',
    icon: 'i-lucide-shield-check',
    clay: clayShield,
    clayAlt: 'A green clay shield with a check mark',
    color: '#16a34a',
    ink: '#15803d',
    soft: '#f0fdf4',
    wash: '#d7f5e0',
  },
  pathways: {
    id: 'pathways',
    title: 'Learning Pathways',
    line: 'Pick skills from five domains and make the route your own.',
    icon: 'i-lucide-route',
    clay: clayStepsFlag,
    clayAlt: 'Clay stepping stones leading up to a flag',
    color: '#ff6900',
    ink: '#c2410c',
    soft: '#fff7ed',
    wash: '#ffe6cf',
  },
  xp: {
    id: 'xp',
    title: 'XP & Community',
    line: 'Every task earns XP in its skills. What you give back shows on your portfolio.',
    icon: 'i-lucide-sparkles',
    clay: clayTrophy,
    clayAlt: 'A gold clay trophy on a purple base',
    color: '#ad46ff',
    ink: '#8200db',
    soft: '#faf5ff',
    wash: '#efdcff',
  },
  tools: {
    id: 'tools',
    title: 'Tools',
    line: 'Draw, compose and code in your browser. Nothing to install.',
    icon: 'i-lucide-wrench',
    clay: clayPalette,
    clayAlt: 'A clay paint palette with a brush',
    color: '#3b82f6',
    ink: '#1d4ed8',
    soft: '#eff6ff',
    wash: '#dbe8ff',
  },
  quests: {
    id: 'quests',
    title: 'Quests & sidequests',
    line: 'Programs are your quests. Short lessons are sidequests, on their own, any time.',
    icon: 'i-lucide-map',
    clay: clayStorybook,
    clayAlt: 'An open clay storybook with a path leading to a house',
    color: '#f43f5e',
    ink: '#be123c',
    soft: '#fff1f2',
    wash: '#ffdde3',
  },
}

export const cellList = Object.values(cells)

// Cells whose subject has a whole section further down: on the builder's page they point to it. Proposed wording.
export const downTo: Partial<Record<CellId, { section: string; label: string }>> = {
  pathways: { section: 'Learning path', label: 'Make your path below' },
  tools: { section: 'Workshop tools', label: 'See every tool below' },
}

// Learning Pathways: one route through four of Explore: Threadbare's one-hour workshops, from three domains.
export interface Stop {
  id: string
  name: string
  short: string
  domain: DomainId
  art: string
}

export const route: Stop[] = [
  { id: 'narrative', name: 'Narrative & Storytelling', short: 'Story', domain: 'game-design', art: narrative },
  { id: 'aesthetics', name: 'Aesthetics & Visual Design', short: 'Pixel art', domain: 'art', art: aesthetics },
  { id: 'animation', name: 'Animation & Effects', short: 'Animation', domain: 'art', art: animation },
  { id: 'systems', name: 'Gameplay & Systems Programming', short: 'Code', domain: 'engineering', art: systems },
]

// More origami skills for versions that show a wider spread.
export const moreSkills = [
  { id: 'music', name: 'Music & Sound', short: 'Sound', domain: 'art' as DomainId, art: music },
  { id: 'publishing', name: 'Publishing & Distribution', short: 'Posters', domain: 'go-to-market' as DomainId, art: publishing },
]

export const domainOf = (id: DomainId) => domains[id]

// Quests are the programs (real), sidequests are short lessons (Joana's, lengths are samples).
export const quests = [
  { id: 'explore-threadbare', name: 'Explore: Threadbare', size: '13 one-hour workshops', age: '13+' },
  { id: 'explore-godot', name: 'Explore: Godot', size: '10 sessions', age: '13+' },
  { id: 'core-threadbare', name: 'Core: Threadbare', size: '18 sessions', age: '15+' },
]

export const sidequests = [
  { id: 'q2', name: 'Draw your hero', minutes: 8, icon: 'i-lucide-palette' },
  { id: 'q5', name: 'Make a theme song', minutes: 6, icon: 'i-lucide-music' },
  { id: 'q4', name: 'Write what they say', minutes: 7, icon: 'i-lucide-book-open' },
]

// Tools of the workshops above, as Explore: Threadbare names them.
export const tools = [
  { id: 'pixel-stitch', name: 'Pixel Stitch', makes: 'Sprites', icon: 'i-lucide-grid-3x3' },
  { id: 'melody-loom', name: 'Melody Loom', makes: 'Music', icon: 'i-lucide-music' },
  { id: 'godot', name: 'Godot', makes: 'Code', icon: 'i-lucide-code-xml' },
]

// XP as the app counts it: 150 XP per Explore: Threadbare workshop, a level per 1,000 XP in a skill.
export const xp = {
  task: 'Aesthetics & Visual Design workshop',
  skill: 'Aesthetics & Visual Design',
  award: 150,
  // A sample learner's progress inside Level 1 (1,000 to 2,000 XP).
  before: 1200,
  after: 1350,
  level: 1,
  next: 2000,
  // Contribution badges on a portfolio's Recognition Earned, with sample counts.
  badges: [
    { label: 'Art & Sound', count: 2, icon: 'i-lucide-palette' },
    { label: 'Game Design', count: 1, icon: 'i-lucide-puzzle' },
  ],
}
