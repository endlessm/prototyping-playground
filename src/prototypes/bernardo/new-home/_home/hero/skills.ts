import aesthetics from './art/skills/aesthetics.webp'
import animation from './art/skills/animation.webp'
import core from './art/skills/core.webp'
import gameFeel from './art/skills/game-feel.webp'
import marketing from './art/skills/marketing.webp'
import music from './art/skills/music.webp'
import narrative from './art/skills/narrative.webp'
import optimization from './art/skills/optimization.webp'
import progression from './art/skills/progression.webp'
import project from './art/skills/project.webp'
import publishing from './art/skills/publishing.webp'
import qa from './art/skills/qa.webp'
import systems from './art/skills/systems.webp'

// The 13 skills of the Studios Home Exploration's Learning path v08, each a one-hour workshop of Explore: Threadbare.
// The art is the clay piece picked for each one in Subdomain Illustrations, cut out of its ground.
// `color` is the domain's own colour, `ink` its shade that reads as text on white and `soft` its tint.
const domains = {
  design: { label: 'Game Design', color: '#70e8f0', ink: '#387478', soft: '#e9fbfc' },
  art: { label: 'Art', color: '#ad46ff', ink: '#8200db', soft: '#faf5ff' },
  market: { label: 'Go to Market', color: '#00c16a', ink: '#007f45', soft: '#effdf5' },
  engineering: { label: 'Engineering', color: '#ff6900', ink: '#ca3500', soft: '#fff7ed' },
  production: { label: 'Management & Production', color: '#ff2056', ink: '#c70036', soft: '#fff1f2' },
}

export interface Skill {
  name: string
  art: string
  domain: (typeof domains)[keyof typeof domains]
}

// Mixed so each lane carries every colour.
export const skillLanes: Skill[][] = [
  [
    { name: 'Core Gameplay & Mechanics', art: core, domain: domains.design },
    { name: 'Aesthetics & Visual Design', art: aesthetics, domain: domains.art },
    { name: 'Marketing', art: marketing, domain: domains.market },
    { name: 'Gameplay & Systems Programming', art: systems, domain: domains.engineering },
    { name: 'Project & Workflow Management', art: project, domain: domains.production },
    { name: 'Narrative & Storytelling', art: narrative, domain: domains.design },
    { name: 'Music & Sound', art: music, domain: domains.art },
  ],
  [
    { name: 'Animation & Effects', art: animation, domain: domains.art },
    { name: 'Publishing & Distribution', art: publishing, domain: domains.market },
    { name: 'Optimization & Performance', art: optimization, domain: domains.engineering },
    { name: 'Quality Assurance & Playtesting', art: qa, domain: domains.production },
    { name: 'Game Feel & UX', art: gameFeel, domain: domains.design },
    { name: 'Progression & Motivation', art: progression, domain: domains.design },
  ],
]
