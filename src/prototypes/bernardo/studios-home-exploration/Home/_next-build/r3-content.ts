import learnerFace from '../../_home/faces/face-08.webp'
import contributorFace from '../../_home/faces/face-07.webp'
import { squares, toolById, type ToolId } from '../_workshop-tools/tools'
import aesthetics from './art/aesthetics.webp'
import musician from './art/musician.png'
import { cells } from './content'

// The four cells of v07, drawn from the Paper file's v03. What is real, a sample or proposed is listed under
// Next build in `Home/Content status.md`.

export const pathways = {
  title: cells.pathways.title,
  line: cells.pathways.line,
  learner: learnerFace,
}

export const xp = {
  title: 'XP & Skills',
  // Two sentences, each on its own line when the cell is wide.
  lines: ['Every task earns XP in its skills.', 'What you give back shows on your portfolio.'],
  // One Explore: Threadbare workshop's reward in its skill, for a sample learner inside Level 1.
  gain: {
    skill: 'Visual Design',
    art: aesthetics,
    award: 150,
    level: 1,
    before: 200,
    after: 350,
    // What a level asks for.
    span: 1000,
  },
}

const beltIds: ToolId[] = ['pixel-stitch', 'melody-loom', 'godot', 'patchworkshop', 'whispering-well']

export const tools = {
  title: cells.tools.title,
  line: cells.tools.line,
  belt: beltIds.map((id) => ({ id, name: toolById(id).name, art: squares[id]! })),
}

export const community = {
  title: 'Community',
  line: 'Help build the games. Every piece is credited.',
  // A sample contribution, as a post.
  post: {
    name: 'Lucía M.',
    face: contributorFace,
    meta: 'Contributed to Threadbare · 2 h',
    domain: 'art' as const,
    tag: 'Art',
    text: 'Drew a musician for the village market. My first piece in the game!',
    art: musician,
    artAlt: 'A pixel art musician from Threadbare',
    likes: 24,
    replies: 6,
    credit: 'In the credits',
  },
}
