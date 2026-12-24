import aesthetics from './art/aesthetics.webp'
import animation from './art/animation.webp'
import core from './art/core.webp'
import gameFeel from './art/game-feel.webp'
import marketing from './art/marketing.webp'
import music from './art/music.webp'
import narrative from './art/narrative.webp'
import optimization from './art/optimization.webp'
import progression from './art/progression.webp'
import project from './art/project.webp'
import publishing from './art/publishing.webp'
import qa from './art/qa.webp'
import systems from './art/systems.webp'
import codeChip from './art/program-code-chip.webp'
import gameBox from './art/program-game-box.webp'
import stepsFlag from './art/program-steps-flag.webp'
import type { DomainId } from '../_kit/tokens'

// The pieces a learning path is built from, with no layout. Colours come from `_kit/tokens.ts` `domains`, looked
// up by `domain`. Every length is in minutes, as its source gives it; `path.ts` adds them up.

export type PieceKind = 'skill' | 'lesson' | 'program'

export interface Piece {
  id: string
  kind: PieceKind
  name: string
  // Programs span several domains, so they have none.
  domain: DomainId | null
  minutes: number
  // What the learner has at the end, in a few words.
  makes: string
  // The tool the piece is made with, when the source names one.
  tool?: string
  // Origami for the 13 skills, clay for programs. Lessons draw a Lucide icon instead.
  art?: string
  icon?: string
  // Only for programs: who it is for and what else it asks of the learner.
  age?: string
  shape?: string
  extra?: string
  // The length is a stand-in (Joana's lesson lengths), listed in Content status.
  sample?: boolean
  source: string
}

const workshop = 'Explore: Threadbare workshop (Programs context; Learn offers in Intent hero)'

// The 13 skills: each one is one of Explore: Threadbare's 13 one-hour workshops, with its real deliverable and tool.
export const skills: Piece[] = [
  { id: 'core', kind: 'skill', name: 'Core Gameplay & Mechanics', domain: 'game-design', minutes: 60, makes: 'A storyboarded core loop for a Threadbare character', tool: 'Storyboard template', art: core, source: workshop },
  { id: 'gameFeel', kind: 'skill', name: 'Game Feel & UX', domain: 'game-design', minutes: 60, makes: 'A sketch of signs that lead the player to a house in Threadbare', tool: 'Threadbare Signposting', art: gameFeel, source: workshop },
  { id: 'narrative', kind: 'skill', name: 'Narrative & Storytelling', domain: 'game-design', minutes: 60, makes: "A short piece of writing that fits Threadbare's story", tool: 'Gemini in Google Docs', art: narrative, source: workshop },
  { id: 'progression', kind: 'skill', name: 'Progression & Motivation', domain: 'game-design', minutes: 60, makes: 'A skill tree for Threadbare', tool: 'SkillWeaver', art: progression, source: workshop },
  { id: 'aesthetics', kind: 'skill', name: 'Aesthetics & Visual Design', domain: 'art', minutes: 60, makes: 'An original pixel-art asset', tool: 'Pixel Stitch', art: aesthetics, source: workshop },
  { id: 'animation', kind: 'skill', name: 'Animation & Effects', domain: 'art', minutes: 60, makes: 'Five or six frames that bring a still asset to life', tool: 'Pixel Stitch', art: animation, source: workshop },
  { id: 'music', kind: 'skill', name: 'Music & Sound', domain: 'art', minutes: 60, makes: 'An original sound effect', tool: 'Melody Loom', art: music, source: workshop },
  { id: 'marketing', kind: 'skill', name: 'Marketing', domain: 'go-to-market', minutes: 60, makes: 'A swag mockup for one kind of player', tool: 'Kleki', art: marketing, source: workshop },
  { id: 'publishing', kind: 'skill', name: 'Publishing & Distribution', domain: 'go-to-market', minutes: 60, makes: 'A promotional poster', tool: 'Excalidraw or Slides', art: publishing, source: workshop },
  { id: 'systems', kind: 'skill', name: 'Gameplay & Systems Programming', domain: 'engineering', minutes: 60, makes: 'A character whose mechanics you changed', tool: 'Godot in the browser', art: systems, source: workshop },
  { id: 'optimization', kind: 'skill', name: 'Optimization & Performance', domain: 'engineering', minutes: 60, makes: 'A change that speeds a game up or slows it down, and why', tool: 'Godot', art: optimization, source: workshop },
  { id: 'project', kind: 'skill', name: 'Project & Workflow Management', domain: 'management-production', minutes: 60, makes: 'A team moodboard, led as producer', tool: 'Excalidraw or Mood.site', art: project, source: workshop },
  { id: 'qa', kind: 'skill', name: 'Quality Assurance & Playtesting', domain: 'management-production', minutes: 60, makes: 'Three annotated bug reports', tool: 'Threadbare Platformer', art: qa, source: workshop },
]

const course = "Joana's Onboarding Flows: the course Make your first game"
const library = "Joana's Onboarding Flows: the lesson library"

// Short lessons from Joana's Onboarding Flows. Titles and what they make are hers; lengths are samples. Her lesson
// skills map to domains here: Design and Story to Game Design, Art and Music to Art, Code to Engineering, Sharing to
// Go to Market. Her library has no Management & Production lesson.
export const lessons: Piece[] = [
  { id: 'q1', kind: 'lesson', name: 'Play a mini-game, then pull it apart', domain: 'game-design', minutes: 5, makes: 'Find out what a mini-game is made of', tool: 'Threadbare', icon: 'i-lucide-puzzle', sample: true, source: course },
  { id: 'q4', kind: 'lesson', name: 'Write what they say', domain: 'game-design', minutes: 7, makes: 'A conversation with a choice', tool: 'Whispering Well', icon: 'i-lucide-book-open', sample: true, source: course },
  { id: 'l-feel', kind: 'lesson', name: 'Make a jump feel good', domain: 'game-design', minutes: 8, makes: 'A jump you want to repeat', tool: 'Godot', icon: 'i-lucide-puzzle', sample: true, source: library },
  { id: 'q2', kind: 'lesson', name: 'Draw your hero', domain: 'art', minutes: 8, makes: 'A 32-pixel hero', tool: 'Pixel Stitch', icon: 'i-lucide-palette', sample: true, source: course },
  { id: 'l-walk', kind: 'lesson', name: 'Make your hero walk', domain: 'art', minutes: 9, makes: 'A four-frame walk cycle', tool: 'Pixel Stitch', icon: 'i-lucide-palette', sample: true, source: library },
  { id: 'q5', kind: 'lesson', name: 'Make a theme song', domain: 'art', minutes: 6, makes: 'An eight-bar loop', tool: 'Melody Loom', icon: 'i-lucide-music', sample: true, source: course },
  { id: 'q7', kind: 'lesson', name: 'Share it and play a friend’s', domain: 'go-to-market', minutes: 4, makes: 'Your first players', tool: 'The Workshop', icon: 'i-lucide-megaphone', sample: true, source: course },
  { id: 'l-trailer', kind: 'lesson', name: 'A 15-second trailer', domain: 'go-to-market', minutes: 9, makes: 'A clip your friends will watch', tool: 'Your phone', icon: 'i-lucide-megaphone', sample: true, source: library },
  { id: 'l-script', kind: 'lesson', name: 'Your first script in Godot', domain: 'engineering', minutes: 12, makes: 'A hero that moves with the arrows', tool: 'Godot', icon: 'i-lucide-code-xml', sample: true, source: library },
  { id: 'l-coins', kind: 'lesson', name: 'Coins, a counter and a sound', domain: 'engineering', minutes: 11, makes: 'Something to collect', tool: 'Godot', icon: 'i-lucide-code-xml', sample: true, source: library },
  { id: 'l-ai-code', kind: 'lesson', name: 'Ask AI why your code breaks', domain: 'engineering', minutes: 7, makes: 'A bug, fixed and understood', tool: 'Godot', icon: 'i-lucide-sparkles', sample: true, source: library },
]

const programsContext = "The system's Programs context (catalog), from the published playbooks"

// Whole programs, counted by the hours of sessions the source gives. Explore: Threadbare isn't here: its 13
// workshops are the skills above, so a path never counts the same hour twice.
export const programs: Piece[] = [
  { id: 'explore-godot', kind: 'program', name: 'Explore: Godot', domain: null, minutes: 10 * 60, makes: 'A platformer level and a pitch', tool: 'Godot', art: codeChip, age: '13+', shape: '10 one-hour sessions', source: programsContext },
  { id: 'core-threadbare', kind: 'program', name: 'Core: Threadbare', domain: null, minutes: 18 * 60, makes: 'A playable adventure inside Threadbare, built as a team', tool: 'Godot and Backstitch', art: gameBox, age: '15+', shape: '18 one-hour sessions', extra: 'About 6 hours of work on your own', source: programsContext },
  { id: 'more-threadbare', kind: 'program', name: 'More: Threadbare', domain: null, minutes: 12 * 60, makes: 'A change merged into Threadbare', tool: 'Godot and GitHub', art: stepsFlag, age: '15+', shape: '6 milestones, about 12 hours', extra: 'After Core, or if you know Godot', source: programsContext },
]

export const pieces: Piece[] = [...skills, ...lessons, ...programs]

export const pieceById = (id: string) => pieces.find((piece) => piece.id === id)

export const piecesIn = (domain: DomainId) => ({
  skills: skills.filter((piece) => piece.domain === domain),
  lessons: lessons.filter((piece) => piece.domain === domain),
})

export const kindLabel: Record<PieceKind, string> = {
  skill: 'Workshop',
  lesson: 'Lesson',
  program: 'Program',
}
