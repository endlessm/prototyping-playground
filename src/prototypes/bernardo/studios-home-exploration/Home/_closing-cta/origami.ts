// Closing CTA v03: the 13 origami skills and where each sits, around the closed book and on its open pages.
// Positions are percentages of the stage: x of its width, y of its height (the stage is 5 wide by 4 tall).
import aesthetics from './art/origami/aesthetics.webp'
import animation from './art/origami/animation.webp'
import core from './art/origami/core.webp'
import gameFeel from './art/origami/game-feel.webp'
import marketing from './art/origami/marketing.webp'
import music from './art/origami/music.webp'
import narrative from './art/origami/narrative.webp'
import optimization from './art/origami/optimization.webp'
import progression from './art/origami/progression.webp'
import project from './art/origami/project.webp'
import publishing from './art/origami/publishing.webp'
import qa from './art/origami/qa.webp'
import systems from './art/origami/systems.webp'

// The open book on the stage, and one piece's size as a share of the book's width.
export const book = { left: 5, width: 90, top: 12, height: 76 }
export const pieceShare = 0.1

export interface Fold {
  id: string
  name: string
  art: string
  // On the open pages.
  slot: [number, number]
  // Around the closed book, with a tilt.
  loose: [number, number, number]
}

// The 13 one-hour workshops of Explore: Threadbare. The first twelve fill two rows of three on each page, in the
// same rows on both pages; Narrative & Storytelling closes the left page, opposite the right page's last line.
const skills = [
  { id: 'aesthetics', name: 'Aesthetics & Visual Design', art: aesthetics },
  { id: 'systems', name: 'Gameplay & Systems Programming', art: systems },
  { id: 'music', name: 'Music & Sound', art: music },
  { id: 'qa', name: 'Quality Assurance & Playtesting', art: qa },
  { id: 'core', name: 'Core Gameplay & Mechanics', art: core },
  { id: 'animation', name: 'Animation & Effects', art: animation },
  { id: 'marketing', name: 'Marketing', art: marketing },
  { id: 'optimization', name: 'Optimization & Performance', art: optimization },
  { id: 'project', name: 'Project & Workflow Management', art: project },
  { id: 'gameFeel', name: 'Game Feel & UX', art: gameFeel },
  { id: 'publishing', name: 'Publishing & Distribution', art: publishing },
  { id: 'progression', name: 'Progression & Motivation', art: progression },
  { id: 'narrative', name: 'Narrative & Storytelling', art: narrative },
]

// Places on the book in its own percentages: columns 5% in from the outer edge and the spine, rows with equal
// margins above and below.
export const columns = { left: [13.5, 26.5, 39.5], right: [60.5, 73.5, 86.5] }
export const rows = [25, 50, 75]
const onStage = (x: number, y: number): [number, number] => [
  book.left + (book.width * x) / 100,
  book.top + (book.height * y) / 100,
]

const slots: [number, number][] = [
  ...columns.left.map((x) => onStage(x, rows[0]!)),
  ...columns.right.map((x) => onStage(x, rows[0]!)),
  ...columns.left.map((x) => onStage(x, rows[1]!)),
  ...columns.right.map((x) => onStage(x, rows[1]!)),
  onStage(columns.left[1]!, rows[2]!),
]

// Where the right page's last line sits, opposite Narrative & Storytelling.
export const captionAt = onStage(columns.right[1]!, rows[2]!)

// Around the closed book, whose cover covers x 27.5 to 72.5: two staggered columns on each side, none touching it.
const loose: [number, number, number][] = [
  [9, 9, -10], [21, 21, 8], [80, 24, -8], [8, 33, -6], [91, 38, 10], [21, 46, 7], [80, 53, -5],
  [9, 59, -4], [91, 68, 7], [21, 72, 9], [79, 84, -9], [10, 87, -7], [91, 12, 8],
]

export const folds: Fold[] = skills.map((skill, index) => ({
  ...skill,
  slot: slots[index]!,
  loose: loose[index]!,
}))
