import { skills } from '../_learning-path/pieces'
import pixelStitchShot from '../_workshop-tools/art/tool-pixel-stitch.webp'
import melodyLoomShot from '../_workshop-tools/art/tool-melody-loom.webp'
import patchworkShot from '../_workshop-tools/art/tool-patchworkshop.webp'
import pixelStitchEditorCrop from './r2-art/pixel-stitch-editor.webp'
import pixelStitchCanvasCrop from './r2-art/pixel-stitch-canvas.webp'
// The program's own banner, copied from `_hero/art/`.
import exploreThreadbareBanner from './r2-art/explore-threadbare.webp'
import { domainPaper, type PaperId } from '../_kit2/tokens'
import type { DomainId } from '../_kit/tokens'

// The second look's copy for "Your next build starts here": shorter lines, sentence case, no icons. Claims are the
// ones `Home/Content status.md` already lists under Next build; what is new here is listed in
// `.scratch/home-redesign/reports/next-build.md`.

export const title = 'Your next build starts here'
export const lede = 'Skills, tools and people to take you from a first idea to a game others play.'

export type SubjectId = 'quests' | 'pathways' | 'ai' | 'xp' | 'tools'

export interface Subject {
  id: SubjectId
  title: string
  line: string
  // The paper a version may lay the subject on.
  paper: PaperId
}

export const subjects: Record<SubjectId, Subject> = {
  quests: {
    id: 'quests',
    title: 'Quests & sidequests',
    line: 'Programs with a group, or short lessons on your own.',
    paper: 'berry',
  },
  pathways: {
    id: 'pathways',
    title: 'Learning pathways',
    line: 'Pick skills from five domains and make the route your own.',
    paper: 'cobalt',
  },
  ai: {
    id: 'ai',
    title: 'Responsible use of AI',
    line: 'AI-assisted work says so. You learn why each fix works.',
    paper: 'leaf',
  },
  xp: {
    id: 'xp',
    title: 'XP & community',
    line: 'Each workshop earns XP in its skill, and your portfolio shows it.',
    paper: 'butter',
  },
  tools: {
    id: 'tools',
    title: 'Tools',
    line: 'Draw, compose and code, right in your browser.',
    paper: 'tangerine',
  },
}

export const subjectList: Subject[] = [
  subjects.quests,
  subjects.pathways,
  subjects.ai,
  subjects.xp,
  subjects.tools,
]

// A quest and a sidequest, one each. The program is real; the lesson is Joana's, its length a sample.
export const quest = { name: 'Explore: Threadbare', detail: '13 one-hour workshops', banner: exploreThreadbareBanner }
export const sidequest = { name: 'Draw your hero', detail: '8 minutes' }

// One example route through four of Explore: Threadbare's one-hour workshops: draw a hero, give it a sound, code it.
const byId = Object.fromEntries(skills.map((s) => [s.id, s]))
export interface Stop {
  id: string
  short: string
  name: string
  domain: DomainId
  art: string
  ink: string
}
export const route: Stop[] = [
  ['narrative', 'Story'],
  ['aesthetics', 'Pixel art'],
  ['music', 'Sound'],
  ['systems', 'Code'],
].map(([id, short]) => {
  const s = byId[id]!
  return { id, short, name: s.name, domain: s.domain!, art: s.art!, ink: domainPaper[s.domain!].ink }
})
export const routeCaption = 'One example path · 4 one-hour workshops'

// The worked AI example: a line of Godot code and what it does, in plain words.
export const aiExample = {
  code: 'velocity.y += gravity * delta',
  question: 'What does this line do?',
  answer: 'It makes the character fall a little faster every frame.',
  // The same line, said the way work made with AI says so. Sample.
  disclosed: 'AI suggested this line. It makes the hero fall a little faster every frame.',
}

// The recognition: a finished piece, the workshop it came from, the skill it grew and who approved it. Sample.
export const aesthetics = byId.aesthetics!
export const recognition = {
  work: 'Pixel hero',
  made: 'drawn in Pixel Stitch',
  workshop: 'Aesthetics & Visual Design workshop',
  skill: 'Aesthetics & Visual Design',
  xp: 150,
  by: 'Approved by the program leader',
  sample: 'Sample learner work',
}

export interface ToolShot {
  id: string
  name: string
  makes: string
  shot: string
  url: string
}
export const toolShots: ToolShot[] = [
  {
    id: 'pixel-stitch',
    name: 'Pixel Stitch',
    makes: 'Sprites',
    shot: pixelStitchShot,
    url: 'https://endlessm.github.io/threadbare-pixelstitch/',
  },
  {
    id: 'melody-loom',
    name: 'Melody Loom',
    makes: 'Music',
    shot: melodyLoomShot,
    url: 'https://endlessm.github.io/threadbare-melodyloom/',
  },
  {
    id: 'patchworkshop',
    name: 'PatchWorkShop',
    makes: 'Houses and props',
    shot: patchworkShot,
    url: 'https://endlessm.github.io/threadbare-patchworkshop/',
  },
]
export const pixelStitch = toolShots[0]!
// The same capture, cropped to the canvas and its palette, or to the canvas alone (`proof/next-build-crop.py`).
export const pixelStitchEditor = pixelStitchEditorCrop
export const pixelStitchCanvas = pixelStitchCanvasCrop

export const primary = 'Create free account'
export const tryLabel = 'Open Pixel Stitch'
