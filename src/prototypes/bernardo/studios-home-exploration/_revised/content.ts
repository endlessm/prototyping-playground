import { quests, links as proof } from '../_guest/content'
import scenery from '../_home/art/game-meadow.webp'
import stream from '../_home/art/game-explore-left.webp'
import loom from '../_home/art/game-loom.webp'
import endstar from '~/assets/images/endstar-bg.webp'

export { quests, endstar, scenery, stream, loom }
export const links = {
  ...proof,
  programs: 'https://endlessstudios.com/educators/programs',
}

export const pages = [
  'Prism landing',
  'Featured release',
  'Skill atlas',
  'Maker’s cut',
  'Open workbench',
] as const
export const locations = [
  'SLOP/Guest exploration 02/01 Prism landing',
  'SLOP/Guest exploration 02/02 Featured release',
  'SLOP/Guest exploration 02/03 Skill atlas',
  'SLOP/Guest exploration 02/04 Maker cut',
  'SLOP/Guest exploration 02/05 Open workbench',
] as const
export type Page = 0 | 1 | 2 | 3 | 4

const files = import.meta.glob(
  [
    '../_subdomain-assets/*-v03.webp',
    '../_subdomain-assets/*-v03-transparent.png',
    '../_subdomain-assets/publishing-distribution-v02.webp',
    '../_subdomain-assets/publishing-distribution-v02-transparent.png',
  ],
  { eager: true, query: '?url', import: 'default' },
) as Record<string, string>
const rows = [
  [
    'Aesthetics & visual design',
    'aesthetics-visual-design',
    'Art',
    'Give the same forest two different moods.',
    'Clear morning',
    'Strange sunset',
    '#ff9d54',
  ],
  [
    'Animation & effects',
    'animation-effects',
    'Art',
    'Make a tiny reward feel like a big moment.',
    'Quiet shimmer',
    'Burst of stars',
    '#fe77a2',
  ],
  [
    'Music & sound',
    'music-sound',
    'Art',
    'Change the mood with a three-note cue.',
    'A soft welcome',
    'A mysterious clue',
    '#728efb',
  ],
  [
    'Core gameplay & mechanics',
    'core-gameplay-mechanics',
    'Game Design',
    'Build a little crossing with just one move.',
    'Short jump',
    'Long jump',
    '#8da172',
  ],
  [
    'Narrative & storytelling',
    'narrative-storytelling',
    'Game Design',
    'Give the player two ways into a story.',
    'A warning',
    'An invitation',
    '#b99aff',
  ],
  [
    'Game feel & UX',
    'game-feel-ux',
    'Game Design',
    'Give one jump a different feel.',
    'Floaty jump',
    'Quick hop',
    '#ffad76',
  ],
  [
    'Progression & motivation',
    'progression-motivation',
    'Game Design',
    'Give the player a reason to try once more.',
    'A new path',
    'A hidden gift',
    '#74ceed',
  ],
  [
    'Gameplay & systems programming',
    'gameplay-systems-programming',
    'Engineering',
    'Write a rule that makes the door open.',
    'Find one key',
    'Find two keys',
    '#8a9df6',
  ],
  [
    'Optimization & performance',
    'optimization-performance',
    'Engineering',
    'Keep one effect and see what changes.',
    'More detail',
    'Less detail',
    '#79cbd5',
  ],
  [
    'Quality assurance & playtesting',
    'quality-assurance-playtesting',
    'Management & Production',
    'Test the same path with two rules.',
    'Strong jump',
    'Weak jump',
    '#78caae',
  ],
  [
    'Marketing',
    'marketing',
    'Go to Market',
    'Pitch your game with one image.',
    'Show the world',
    'Show the challenge',
    '#ff889a',
  ],
  [
    'Publishing & distribution',
    'publishing-distribution',
    'Go to Market',
    'Decide what a new player needs to see first.',
    'Cover art first',
    'Controls first',
    '#b58aff',
  ],
  [
    'Project & workflow management',
    'project-workflow-management',
    'Management & Production',
    'Choose what to make first with your team.',
    'Prototype the jump',
    'Sketch the world',
    '#85d5bc',
  ],
] as const

function skillArt(key: string) {
  const version = key === 'publishing-distribution' ? 'v02' : 'v03'
  const path = '../_subdomain-assets/' + key + '-' + version
  return files[path + '-transparent.png'] ?? files[path + '.webp']!
}

export const skills = rows.map(([name, key, domain, prompt, a, b, color]) => ({
  name,
  key,
  domain,
  prompt,
  options: [a, b],
  color,
  art: skillArt(key),
}))
export const orbit = [0, 4, 7, 5, 2, 10]
export const domains = [
  'All',
  'Art',
  'Game Design',
  'Engineering',
  'Go to Market',
  'Management & Production',
] as const
