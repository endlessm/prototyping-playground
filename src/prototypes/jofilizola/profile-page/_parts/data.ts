// Sample world for the Profile Page prototype. Names of microcredentials, roles, levels and badge families come from
// the team's documents (Microcredential Infrastructure, May 2026; Platform Data Structure and Roles; Organizations and
// Teams; Threadbare Contribution Badges). People, games, dates, XP and portfolio items are made up.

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
import a13 from './art/avatars/a13.jpg'
import a14 from './art/avatars/a14.jpg'
import a15 from './art/avatars/a15.jpg'
import a16 from './art/avatars/a16.jpg'
import a17 from './art/avatars/a17.jpg'
import a18 from './art/avatars/a18.jpg'
import a19 from './art/avatars/a19.jpg'
import a20 from './art/avatars/a20.jpg'
import c1 from './art/covers/c1.jpg'
import c2 from './art/covers/c2.jpg'
import c3 from './art/covers/c3.jpg'
import c4 from './art/covers/c4.jpg'
import c5 from './art/covers/c5.jpg'
import c6 from './art/covers/c6.jpg'
import c7 from './art/covers/c7.jpg'
import c8 from './art/covers/c8.jpg'
import c9 from './art/covers/c9.jpg'
import c10 from './art/covers/c10.jpg'
import c11 from './art/covers/c11.jpg'
import c12 from './art/covers/c12.jpg'
import c13 from './art/covers/c13.jpg'
import c14 from './art/covers/c14.jpg'
import c15 from './art/covers/c15.jpg'
import c16 from './art/covers/c16.jpg'
import c17 from './art/covers/c17.jpg'
import coreThreadbare from './art/core-threadbare.jpg'
import exploreGodot from './art/explore-godot.jpg'
import exploreThreadbare from './art/explore-threadbare.png'
import fellowship from './art/fellowship.jpg'
import badgeBomb from './art/badges/bomb.png'
import badgeCrayonBox from './art/badges/crayon-box.png'
import badgeDice from './art/badges/dice.png'
import badgeDynamite from './art/badges/dynamite.png'
import badgeHammer from './art/badges/hammer.png'
import badgeTome from './art/badges/tome.png'
import recArtSound from './art/recognitions/art-sound.png'
import recEngineering from './art/recognitions/engineering.png'
import recGameDesign from './art/recognitions/game-design.png'
import recGoToMarket from './art/recognitions/go-to-market.png'
import recManagement from './art/recognitions/management-production.png'

export const art = { coreThreadbare, exploreGodot, exploreThreadbare, fellowship }

export const badgeArt = { bomb: badgeBomb, crayonBox: badgeCrayonBox, dice: badgeDice, dynamite: badgeDynamite, hammer: badgeHammer, tome: badgeTome }

/** The "Recognition earned" tiles (Figma Recognitions, 5448:42620): the app's contribution types. */
export const recognitionArt: Record<string, string> = {
  'Game Design': recGameDesign,
  Engineering: recEngineering,
  'Art & Sound': recArtSound,
  'Go to Market': recGoToMarket,
  'Management & Production': recManagement,
}

// ---------------------------------------------------------------- Avatar and cover library (Figma 6194:31183)

export type AvatarStyle = 'cartoon' | 'pixel' | 'painted'
export interface LibraryImage { id: string; src: string; tags: string[] }

export const avatarLibrary: LibraryImage[] = [
  { id: 'a1', src: a1, tags: ['cartoon', 'explorer', 'beach'] },
  { id: 'a2', src: a2, tags: ['cartoon', 'garden', 'spirit'] },
  { id: 'a3', src: a3, tags: ['painted', 'fantasy', 'explorer'] },
  { id: 'a4', src: a4, tags: ['painted', 'desert', 'explorer'] },
  { id: 'a5', src: a5, tags: ['painted', 'pirate', 'seas'] },
  { id: 'a6', src: a6, tags: ['painted', 'space', 'city'] },
  { id: 'a7', src: a7, tags: ['painted', 'space', 'robot'] },
  { id: 'a8', src: a8, tags: ['painted', 'space', 'city'] },
  { id: 'a9', src: a9, tags: ['painted', 'robot', 'space'] },
  { id: 'a10', src: a10, tags: ['painted', 'fantasy', 'castle'] },
  { id: 'a11', src: a11, tags: ['painted', 'desert', 'robot'] },
  { id: 'a12', src: a12, tags: ['pixel', 'cartoon', 'garden'] },
  { id: 'a13', src: a13, tags: ['cartoon', 'explorer', 'city'] },
  { id: 'a14', src: a14, tags: ['cartoon', 'castle', 'explorer'] },
  { id: 'a15', src: a15, tags: ['pixel', 'explorer', 'garden'] },
  { id: 'a16', src: a16, tags: ['pixel', 'fantasy', 'castle'] },
  { id: 'a17', src: a17, tags: ['pixel', 'explorer', 'seas'] },
  { id: 'a18', src: a18, tags: ['pixel', 'castle', 'explorer'] },
  { id: 'a19', src: a19, tags: ['painted', 'spirit', 'garden'] },
  { id: 'a20', src: a20, tags: ['painted', 'space', 'alien'] },
]

export const coverLibrary: LibraryImage[] = [
  { id: 'c1', src: c1, tags: ['beach', 'day'] },
  { id: 'c2', src: c2, tags: ['beach', 'calm'] },
  { id: 'c3', src: c3, tags: ['desert', 'day'] },
  { id: 'c4', src: c4, tags: ['desert', 'castle', 'sunset'] },
  { id: 'c5', src: c5, tags: ['seas', 'day'] },
  { id: 'c6', src: c6, tags: ['space', 'city', 'sunset'] },
  { id: 'c7', src: c7, tags: ['space', 'city', 'night'] },
  { id: 'c8', src: c8, tags: ['garden', 'calm'] },
  { id: 'c9', src: c9, tags: ['sky', 'pixel', 'day'] },
  { id: 'c10', src: c10, tags: ['castle', 'pixel', 'day'] },
  { id: 'c11', src: c11, tags: ['garden', 'forest', 'day'] },
  { id: 'c12', src: c12, tags: ['seas', 'underwater', 'night'] },
  { id: 'c13', src: c13, tags: ['castle', 'sky', 'sunset'] },
  { id: 'c14', src: c14, tags: ['sky', 'calm', 'sunset'] },
  { id: 'c15', src: c15, tags: ['forest', 'night', 'calm'] },
  { id: 'c16', src: c16, tags: ['castle', 'library', 'day'] },
  { id: 'c17', src: c17, tags: ['sky', 'castle', 'calm'] },
]

export const avatarById = (id: string) => avatarLibrary.find((a) => a.id === id)!
export const coverById = (id: string) => coverLibrary.find((c) => c.id === id)!

// ---------------------------------------------------------------- Community levels (profile evolution)

export type LevelKey = 'newcomer' | 'learner' | 'contributor' | 'mentorTraining' | 'mentor' | 'maintainer' | 'studioLead'
export type EducatorStageKey = 'educator' | 'inTraining' | 'facilitator' | 'trainer'

export interface Stage {
  key: LevelKey | EducatorStageKey
  label: string
  icon: string
  /** Text colour for the title under the name. */
  text: string
  /** Solid fill for the level shield. */
  fill: string
  /** Ring colour for the SVG arc, as the palette's CSS variable. */
  ring: string
  how: string
  unlocks: string
}

// The seven community levels of "DRAFT Roles". The colours follow the Profile Evolution frame (Figma 8136:64024):
// green for a newcomer, orange for a contributor, purple for a mentor.
export const levels: Record<LevelKey, Stage> = {
  newcomer: { key: 'newcomer', label: 'Newcomer', icon: 'i-lucide-sprout', text: 'text-green-700', fill: 'bg-green-700', ring: 'var(--color-green-700)', how: 'Sign up', unlocks: 'Play, rate and comment on community games; join open programs.' },
  learner: { key: 'learner', label: 'Learner', icon: 'i-lucide-book-open', text: 'text-teal-700', fill: 'bg-teal-700', ring: 'var(--color-teal-700)', how: 'Earn your first 100–200 XP', unlocks: 'Submit tasks and issues, cohort spaces, community testing.' },
  contributor: { key: 'contributor', label: 'Contributor', icon: 'i-lucide-hammer', text: 'text-orange-700', fill: 'bg-orange-600', ring: 'var(--color-orange-600)', how: 'A verified contribution and more XP', unlocks: 'Open issues and pull requests on games you contribute to.' },
  mentorTraining: { key: 'mentorTraining', label: 'Mentor-in-Training', icon: 'i-lucide-hand-helping', text: 'text-sky-700', fill: 'bg-sky-700', ring: 'var(--color-sky-700)', how: 'Apply, plus XP', unlocks: 'Review learner work (without verifying), help in learner feeds.' },
  mentor: { key: 'mentor', label: 'Mentor', icon: 'i-lucide-graduation-cap', text: 'text-purple-700', fill: 'bg-purple-600', ring: 'var(--color-purple-600)', how: 'Apply, XP and a background check', unlocks: 'Verify tasks and grant XP, moderate learner spaces, mentor dashboard.' },
  maintainer: { key: 'maintainer', label: 'Maintainer', icon: 'i-lucide-crown', text: 'text-amber-700', fill: 'bg-amber-600', ring: 'var(--color-amber-600)', how: 'Promoted by staff or a mentor (XP and endorsement)', unlocks: 'Merge contributions, approve tasks, assign reviewers on one game or domain.' },
  studioLead: { key: 'studioLead', label: 'Studio Lead', icon: 'i-lucide-castle', text: 'text-rose-700', fill: 'bg-rose-600', ring: 'var(--color-rose-600)', how: 'Named by an Organization Admin or Endless staff', unlocks: 'Manage maintainers, contributor rules, releases and credits.' },
}
export const levelOrder: LevelKey[] = ['newcomer', 'learner', 'contributor', 'mentorTraining', 'mentor', 'maintainer', 'studioLead']

// Educators don't climb the community ladder; their profile evolves through training. "Verified facilitator" is the
// step the Organizations and Teams scenarios describe: earning the facilitator microcredential verifies an educator.
export const educatorStages: Record<EducatorStageKey, Stage> = {
  educator: { key: 'educator', label: 'Educator', icon: 'i-lucide-presentation', text: 'text-slate-700', fill: 'bg-slate-700', ring: 'var(--color-slate-700)', how: 'Choose Educator at sign-up or in settings', unlocks: 'Create an Independent Team and cohorts.' },
  inTraining: { key: 'inTraining', label: 'Facilitator in training', icon: 'i-lucide-book-marked', text: 'text-indigo-700', fill: 'bg-indigo-600', ring: 'var(--color-indigo-600)', how: 'Start a facilitator path', unlocks: 'Training cohorts and facilitator webinars.' },
  facilitator: { key: 'facilitator', label: 'Verified Facilitator', icon: 'i-lucide-badge-check', text: 'text-indigo-700', fill: 'bg-indigo-700', ring: 'var(--color-indigo-700)', how: 'Earn a Facilitator microcredential', unlocks: 'Run that program; closed cohorts for independent teams.' },
  trainer: { key: 'trainer', label: 'Master Trainer', icon: 'i-lucide-award', text: 'text-violet-800', fill: 'bg-violet-800', ring: 'var(--color-violet-800)', how: 'Facilitator microcredentials in two programs and training others', unlocks: 'Lead training cohorts for other educators.' },
}
export const educatorStageOrder: EducatorStageKey[] = ['educator', 'inTraining', 'facilitator', 'trainer']

// ---------------------------------------------------------------- Skills (app taxonomy)

export type DomainKey = 'game_design' | 'art' | 'engineering' | 'go_to_market' | 'management_and_production'
export const domains: Record<DomainKey, { label: string; hex: string; soft: string; bar: string; text: string }> = {
  game_design: { label: 'Game Design', hex: 'var(--color-cyan-600)', soft: 'bg-cyan-100', bar: 'bg-cyan-600', text: 'text-cyan-800' },
  art: { label: 'Art', hex: 'var(--color-purple-600)', soft: 'bg-purple-100', bar: 'bg-purple-600', text: 'text-purple-800' },
  engineering: { label: 'Engineering', hex: 'var(--color-orange-600)', soft: 'bg-orange-100', bar: 'bg-orange-600', text: 'text-orange-800' },
  go_to_market: { label: 'Go to Market', hex: 'var(--color-green-600)', soft: 'bg-green-100', bar: 'bg-green-600', text: 'text-green-800' },
  management_and_production: { label: 'Management & Production', hex: 'var(--color-rose-600)', soft: 'bg-rose-100', bar: 'bg-rose-600', text: 'text-rose-800' },
}

export interface Subdomain { key: string; label: string; domain: DomainKey; icon: string }
export const subdomains: Subdomain[] = [
  { key: 'core_gameplay_and_mechanics', label: 'Core Gameplay & Mechanics', domain: 'game_design', icon: 'i-lucide-cog' },
  { key: 'game_feel_and_ux', label: 'Game Feel & UX', domain: 'game_design', icon: 'i-lucide-heart' },
  { key: 'narrative_and_storytelling', label: 'Narrative & Storytelling', domain: 'game_design', icon: 'i-lucide-book-open-text' },
  { key: 'progression_and_motivation', label: 'Progression & Motivation', domain: 'game_design', icon: 'i-lucide-hourglass' },
  { key: 'animation_and_effects', label: 'Animation & Effects', domain: 'art', icon: 'i-lucide-sparkles' },
  { key: 'aesthetics_and_visual_design', label: 'Aesthetics & Visual Design', domain: 'art', icon: 'i-lucide-palette' },
  { key: 'music_and_sound', label: 'Music & Sound', domain: 'art', icon: 'i-lucide-music' },
  { key: 'marketing', label: 'Marketing', domain: 'go_to_market', icon: 'i-lucide-megaphone' },
  { key: 'publishing_and_distribution', label: 'Publishing & Distribution', domain: 'go_to_market', icon: 'i-lucide-globe' },
  { key: 'gameplay_and_systems_programming', label: 'Gameplay & Systems Programming', domain: 'engineering', icon: 'i-lucide-code-xml' },
  { key: 'optimization_and_performance', label: 'Optimization & Performance', domain: 'engineering', icon: 'i-lucide-zap' },
  { key: 'quality_assurance_and_playtesting', label: 'Quality Assurance & Playtesting', domain: 'management_and_production', icon: 'i-lucide-bug' },
  { key: 'project_and_workflow_management', label: 'Project & Workflow Management', domain: 'management_and_production', icon: 'i-lucide-kanban' },
]

// ---------------------------------------------------------------- Microcredentials (Microcredential Infrastructure, May 2026)

export const ISSUER = 'Endless Access + ASU Endless Games and Learning Lab'
export const DISCLAIMER = 'This microcredential does not constitute academic credit or a formal ASU academic program.'

export type CredKind = 'learner' | 'mentor' | 'facilitator'
export type Tier = 'Explore' | 'Core' | 'Lore' | 'More'
export interface Microcredential {
  id: string
  name: string
  kind: CredKind
  tier: Tier
  program: string
  /** XP rule as the document states it. */
  rule: string
  threshold: number
  hours?: string
  description: string
  skills: string[]
  /** Tailwind colour family for the medal. */
  color: 'teal' | 'orange' | 'purple' | 'amber' | 'sky' | 'indigo' | 'rose' | 'green'
  comingSoon?: boolean
  draft?: boolean
}

const LAYER = 'facilitating learning conversations, supporting learners through creative blocks, giving feedback, and modeling contribution behavior'

export const microcredentials: Microcredential[] = [
  { id: 'godot', name: 'Intro to Game Making with Godot', kind: 'learner', tier: 'Explore', program: 'Explore: Godot', rule: '1,500 XP in Explore: Godot', threshold: 1500, hours: '~15 hours', color: 'teal', description: 'Explored the fundamentals of game making: playing games critically, modding existing projects, and making a first playable artifact or level inspired by the Threadbare world.', skills: ['Core Gameplay & Mechanics', 'Gameplay & Systems Programming', 'Aesthetics & Visual Design'] },
  { id: 'ai', name: 'Intro to Game Making with AI', kind: 'learner', tier: 'Explore', program: 'Explore: fAIrytales', rule: '1,500 XP in Explore: fAIrytales (draft)', threshold: 1500, hours: '~15 hours', color: 'sky', draft: true, description: 'Used AI tools as a creative collaborator to design and build an original mini game within the Threadbare world.', skills: ['Narrative & Storytelling', 'Creativity & Design Thinking'] },
  { id: 'cgm', name: 'Community Game Making', kind: 'learner', tier: 'Core', program: 'Core: Threadbare', rule: '2,000 XP in Core: Threadbare', threshold: 2000, hours: '~24 hours', color: 'orange', description: 'Completed a full game-making program: designing, building, and contributing a StoryQuest to Threadbare while collaborating as part of a team.', skills: ['Narrative & Storytelling', 'Core Gameplay & Mechanics', 'Project & Workflow Management', 'Quality Assurance & Playtesting'] },
  { id: 'canon', name: 'Applied Game Making: Concept to Canon', kind: 'learner', tier: 'Lore', program: 'Lore Jam', rule: '1,000 XP in Lore Jam', threshold: 1000, hours: '~10 hours', color: 'purple', description: 'Collaborated as part of a team to design, build, and submit an original LoreQuest, a playable narrative experience that expands the canon of Threadbare.', skills: ['Narrative & Storytelling', 'Game Feel & UX', 'Project & Workflow Management'] },
  { id: 'art', name: 'Game Art', kind: 'learner', tier: 'More', program: 'Art domain', rule: '2,000 XP in Art', threshold: 2000, color: 'purple', comingSoon: true, description: 'Visual storytelling, sound design, character design, pixel art and asset creation.', skills: [] },
  { id: 'engineering', name: 'Game Engineering', kind: 'learner', tier: 'More', program: 'Engineering domain', rule: '2,000 XP in Engineering', threshold: 2000, color: 'orange', comingSoon: true, description: 'Coding, scripting, systems logic and technical implementation in Godot.', skills: [] },
  { id: 'design', name: 'Game Design', kind: 'learner', tier: 'More', program: 'Game Design domain', rule: '2,000 XP in Game Design', threshold: 2000, color: 'teal', comingSoon: true, description: 'Mechanics, rules, player experiences, narrative design and interactive systems.', skills: [] },
  { id: 'godot-mentor', name: 'Intro to Game Making with Godot Mentor', kind: 'mentor', tier: 'Explore', program: 'Explore: Godot', rule: 'Intro to Game Making with Godot + 500 XP in mentor activities', threshold: 500, color: 'teal', description: `Holds Intro to Game Making with Godot and has mentored learners in it: ${LAYER}.`, skills: ['Mentoring', 'Feedback', 'Core Gameplay & Mechanics'] },
  { id: 'cgm-mentor', name: 'Community Game Making Mentor', kind: 'mentor', tier: 'Core', program: 'Core: Threadbare', rule: 'Community Game Making + 500 XP in mentor activities', threshold: 500, color: 'orange', description: `Holds Community Game Making and has mentored learners through Core: Threadbare: ${LAYER}.`, skills: ['Mentoring', 'Feedback', 'Narrative & Storytelling'] },
  { id: 'godot-facilitator', name: 'Intro to Game Making with Godot Facilitator', kind: 'facilitator', tier: 'Explore', program: 'Explore: Godot', rule: 'Intro to Game Making with Godot + 500 XP in facilitator activities', threshold: 500, color: 'indigo', description: `Holds Intro to Game Making with Godot and has trained to facilitate it (how-to-facilitate training, session delivery, facilitator webinars): ${LAYER}.`, skills: ['Facilitation', 'Session delivery', 'Gameplay & Systems Programming'] },
  { id: 'ai-facilitator', name: 'Intro to Game Making with AI Facilitator', kind: 'facilitator', tier: 'Explore', program: 'Explore: fAIrytales', rule: 'Intro to Game Making with AI + 500 XP in facilitator activities', threshold: 500, color: 'sky', draft: true, description: `Holds Intro to Game Making with AI and has trained to facilitate it: ${LAYER}.`, skills: ['Facilitation', 'AI as a creative tool'] },
  { id: 'cgm-facilitator', name: 'Community Game Making Facilitator', kind: 'facilitator', tier: 'Core', program: 'Core: Threadbare', rule: 'Community Game Making + 500 XP in facilitator activities', threshold: 500, color: 'rose', description: `Holds Community Game Making and has trained to facilitate Core: Threadbare: ${LAYER}.`, skills: ['Facilitation', 'Team projects', 'Narrative & Storytelling'] },
]
export const credById = (id: string) => microcredentials.find((m) => m.id === id)!

/** Where a person stands on one microcredential. The flow follows Iterations 1 and 2 of the document. */
export type CredStatus = 'progress' | 'eligible' | 'guardian' | 'requested' | 'issued'
export interface HeldCred { id: string; status: CredStatus; xp?: number; date?: string; verifyId?: string; preferredName?: string }

// ---------------------------------------------------------------- Program certificates (participation, today's app)

export interface ProgramCert {
  program: string
  image?: string
  date: string
  org?: string
  kind: 'Program certificate' | 'Certificate of completion' | 'Facilitator path'
  /** The microcredentials this program grants, by completing it or by its XP. */
  grants?: string[]
  /** Issued with ASU: the card shows the ASU logo. */
  asu?: boolean
}

// ---------------------------------------------------------------- Badges (Threadbare Contribution Badges, draft)

export type BadgeFamily = 'library' | 'curated' | 'canon' | 'jamParticipant' | 'jamWinner' | 'remix' | 'program'
export const badgeFamilies: Record<BadgeFamily, { label: string; what: string; art: keyof typeof badgeArt; tiers?: string[] }> = {
  library: { label: 'Library Submission', what: 'Shared work to the community library. Rewards sharing, not quality.', art: 'tome', tiers: ['1 submission', '5 submissions', '15 submissions, 3 curated', '30 submissions, 8 curated'] },
  curated: { label: 'Curated', what: 'A submission passed curation (rights, technical fit, reusable) and entered the curated library.', art: 'dice', tiers: ['1 curated', '5 curated', '10 curated'] },
  canon: { label: 'Canon', what: 'Work that landed in the main game: a merged StoryQuest, an asset used in Threadbare, or any merged pull request. Each one is its own achievement.', art: 'bomb' },
  jamParticipant: { label: 'Game Jam Participant', what: 'Took part in a game jam. Added by a curator.', art: 'dynamite' },
  jamWinner: { label: 'Game Jam Winner', what: 'Won a game jam. Added by a curator.', art: 'dynamite' },
  remix: { label: 'Remix', what: 'Another learner used or built on your work.', art: 'crayonBox', tiers: ['used once', 'used 5 times', 'used 10 times'] },
  program: { label: 'Program badge', what: 'A program accomplishment, the same for every learner in the program.', art: 'hammer' },
}
export interface HeldBadge { family: BadgeFamily; level?: number; title?: string; detail: string; date?: string; /** Progress toward the next level, for the owner's view. */ next?: string; locked?: boolean; /** Overrides the family's art, for the Figma program badges. */ art?: keyof typeof badgeArt; progress?: [number, number] }

// ---------------------------------------------------------------- Portfolio, games, teaching

export type CurationStatus = 'submitted' | 'in-review' | 'curated' | 'needs-changes' | 'not-selected' | 'canon-candidate' | 'canon'
export type WorkKind = 'Pull request' | 'StoryQuest' | 'LoreQuest' | 'Pixel art' | 'Sound effect' | 'Lore writing' | 'Issue' | 'Playtest report' | 'Moodboard' | 'Game'
export const workIcon: Record<WorkKind, string> = {
  'Pull request': 'i-lucide-git-pull-request', StoryQuest: 'i-lucide-scroll-text', LoreQuest: 'i-lucide-book-marked', 'Pixel art': 'i-lucide-grid-2x2',
  'Sound effect': 'i-lucide-audio-lines', 'Lore writing': 'i-lucide-feather', Issue: 'i-lucide-circle-dot', 'Playtest report': 'i-lucide-gamepad-2', Moodboard: 'i-lucide-layout-dashboard', Game: 'i-lucide-joystick',
}
export interface Work {
  kind: WorkKind
  title: string
  summary: string
  game: string
  date: string
  image?: string
  status?: CurationStatus | 'merged' | 'open' | 'private'
  number?: number
  recognition?: string[]
  skills?: string[]
  /** Visible only to the cohort (or to the owner) until published. */
  privateToCohort?: boolean
}

export type GameRole = 'Contributor' | 'Maintainer' | 'Playtester' | 'Mentor / Reviewer' | 'Lead Maintainer' | 'Artist' | 'Player' | 'Facilitator'
/** Each game role's icon, beside its name in a neutral badge (the role is a label, not a status). */
export const gameRoleIcon: Record<GameRole, string> = {
  Contributor: 'i-lucide-git-pull-request',
  Maintainer: 'i-lucide-git-merge',
  'Lead Maintainer': 'i-lucide-crown',
  Playtester: 'i-lucide-gamepad-2',
  'Mentor / Reviewer': 'i-lucide-message-square-heart',
  Artist: 'i-lucide-palette',
  Player: 'i-lucide-joystick',
  Facilitator: 'i-lucide-presentation',
}
/** What the community library takes (badges draft): pixel art, sound, lore writing, moodboards and storyboards. Code and
 * gameplay go through pull requests instead. */
export const libraryKinds: WorkKind[] = ['Pixel art', 'Sound effect', 'Lore writing', 'Moodboard']

export interface GameEntry { name: string; image: string; roles: GameRole[]; since: string; stats: { label: string; value: string }[]; blurb: string }

export interface Affiliation { org?: string; team: string; role: string; scope: 'Organization' | 'Team' | 'Cohort'; independent?: boolean }
export interface CohortEntry { name: string; program: string; role: string; status: 'Running' | 'Finished' | 'Starting soon' | 'Learning'; learners?: number; dates: string }

// ---------------------------------------------------------------- People

export type Track = 'learner' | 'mentor' | 'educator'
export type AccountStatus = 'adult' | 'youth-consented' | 'youth-limited'

export interface Persona {
  id: string
  folder: string
  track: Track
  username: string
  /** Real names show only on adult educator profiles. */
  displayName?: string
  pronouns?: string
  account: AccountStatus
  age: string
  avatar: string
  avatarFromStudio?: boolean
  cover?: string
  level: number
  levelProgress: number
  stage: LevelKey | EducatorStageKey
  /** A special title under the name, such as the Figma card's "Top Contributor 2025". */
  title?: string
  bio: string
  github?: string
  discord?: string
  location?: string
  joined: string
  totalXp: number
  nextStep?: { label: string; detail: string; progress: number }
  skills: Record<string, number>
  creds: HeldCred[]
  certs: ProgramCert[]
  badges: HeldBadge[]
  featuredBadges: number[]
  work: Work[]
  games: GameEntry[]
  affiliations?: Affiliation[]
  cohorts?: CohortEntry[]
  canRun?: { program: string; status: 'Certified' | 'In training' | 'Not yet' }[]
  mentoring?: { reviews: number; sessions: number; learners: number; mentorXp: number; guild: string; recent: string[] }
  /** One line for the Overview page. */
  who: string
  /** Explains the persona on their profile's Overview tab. */
  note: PersonaNote
}

export interface PersonaNote {
  /** The system persona this profile stands for (context/personas.md), or null while it's in progress. */
  persona: string | null
  fit: 'Close' | 'Partial' | 'In progress'
  why: string
  showcases: string[]
  /** What we don't know yet. */
  inProgress?: string[]
}

const cover = coverById
const av = avatarById

export const personas: Persona[] = [
  {
    id: 'pixelfox',
    folder: '1 Learners/PixelFox27 (Newcomer)',
    track: 'learner',
    username: 'PixelFox27',
    account: 'youth-limited',
    age: '13–17, no guardian consent yet',
    avatar: av('a15').src,
    cover: cover('c11').src,
    level: 3,
    levelProgress: 0.62,
    stage: 'newcomer',
    bio: '',
    joined: 'Sep 2026',
    totalXp: 930,
    nextStep: { label: 'Learner', detail: 'Finish one more task to become a Learner.', progress: 0.8 },
    skills: { core_gameplay_and_mechanics: 350, aesthetics_and_visual_design: 250, gameplay_and_systems_programming: 200, quality_assurance_and_playtesting: 130 },
    creds: [{ id: 'godot', status: 'progress', xp: 930 }],
    certs: [],
    badges: [
      { family: 'program', art: 'hammer', title: 'First Steps', detail: 'Submitted a first task', date: 'Sep 30, 2026' },
      { family: 'program', art: 'dice', title: 'Level Builder', detail: 'Built a first playable level', date: 'Oct 21, 2026' },
      { family: 'library', level: 0, detail: 'Library badges need a guardian’s consent to share work.', locked: true, progress: [0, 1] },
    ],
    featuredBadges: [0, 1],
    work: [
      { kind: 'Game', title: 'Mossy Maze', summary: 'My first level: find the three keys hidden behind the waterfall.', game: 'Explore: Godot', date: 'Oct 21, 2026', image: cover('c11').src, status: 'private', privateToCohort: true, skills: ['Core Gameplay & Mechanics'] },
      { kind: 'Pixel art', title: 'Frog knight sprite', summary: 'A 16×16 knight for the maze, with a 4-frame walk.', game: 'Explore: Godot', date: 'Oct 14, 2026', image: cover('c10').src, status: 'private', privateToCohort: true },
    ],
    games: [
      { name: 'Threadbare', image: art.exploreThreadbare, roles: ['Player', 'Playtester'], since: 'Sep 2026', stats: [{ label: 'Playtests', value: '2' }], blurb: 'Plays the community build and answers playtest surveys with the club.' },
    ],
    affiliations: [{ org: 'Brightwater USD', team: 'Brightwater High Game Design', role: 'Learner in Spring Game Makers', scope: 'Cohort' }],
    who: 'A digital-youth learner in a school cohort, no guardian consent yet. Their profile is private to the cohort, and their work is unpublished.',
    note: {
      persona: 'Lina, young learner at school',
      fit: 'Close',
      why: 'A minor who meets game making through school. Their account is limited until a guardian consents, so everything stays inside the cohort.',
      showcases: ['The Restricted Content pattern: “This profile is not public” and shield-marked controls in the kids colour', 'Asking a trusted adult through k-ID, then choosing to make the profile public', 'Library submission per project, gated until consent', 'An avatar and cover from the guided AI helper or the library; uploading a picture waits for consent', 'A private profile: anyone else sees only the avatar and username', 'Progress toward a first microcredential'],
      inProgress: ['Lina is 16 and Arabic-speaking; this profile doesn’t show an es or ar state yet', 'The gated content modal is a placeholder in the Restricted Content file; this uses the app’s kid_challenge strings'],
    },
  },
  {
    id: 'indie7',
    folder: '1 Learners/Indie7 (Contributor)',
    track: 'learner',
    username: 'Indie7',
    account: 'youth-consented',
    age: '16, guardian consent through k-ID',
    avatar: av('a5').src,
    cover: cover('c5').src,
    level: 13,
    levelProgress: 0.7,
    stage: 'contributor',
    bio: 'New to game development and excited to learn design and coding. I follow tutorials, experiment with visual scripting and I’m building my first platformer. Love platformer games!',
    github: 'indie7',
    discord: 'indie7',
    joined: 'Feb 2026',
    totalXp: 4180,
    nextStep: { label: 'Mentor-in-Training', detail: 'Reach 5,000 XP, then apply. Under-18s can’t mentor, so this opens at 18.', progress: 0.84 },
    skills: { core_gameplay_and_mechanics: 950, game_feel_and_ux: 300, narrative_and_storytelling: 1450, progression_and_motivation: 450, aesthetics_and_visual_design: 1200, animation_and_effects: 150, music_and_sound: 80, gameplay_and_systems_programming: 600, quality_assurance_and_playtesting: 450 },
    creds: [
      { id: 'cgm', status: 'eligible', xp: 2140, date: 'Nov 28, 2026' },
      { id: 'godot', status: 'issued', xp: 1520, date: 'May 22, 2026', verifyId: 'ASU-CID-7F3K-29QD', preferredName: 'Indie7' },
      { id: 'canon', status: 'progress', xp: 380 },
    ],
    certs: [
      { program: 'Explore: Godot', image: art.exploreGodot, date: 'May 20, 2026', kind: 'Certificate of completion', grants: ['godot'], asu: true },
      { program: 'Core: Threadbare', image: art.coreThreadbare, date: 'Nov 26, 2026', kind: 'Program certificate', grants: ['cgm'], asu: true },
      { program: 'Lore Jam 2026', date: 'Aug 9, 2026', kind: 'Program certificate', grants: ['canon'] },
    ],
    badges: [
      { family: 'library', level: 2, detail: '5 submissions to the community library', date: 'Oct 2, 2026', next: '9 more submissions and 1 more curated for level 3' },
      { family: 'curated', level: 1, detail: 'Door assets entered the curated library', date: 'Sep 12, 2026', next: '3 more curated for level 2' },
      { family: 'canon', title: 'Canon: StoryQuest', detail: '“The Unravelled Bridge” merged into Threadbare', date: 'Nov 18, 2026' },
      { family: 'canon', title: 'Canon: Bug fix', detail: 'Sokoban player movement fix, #1124', date: 'Jun 30, 2026' },
      { family: 'jamParticipant', title: 'Lore Jam 2026', detail: 'Took part in Lore Jam 2026', date: 'Aug 9, 2026' },
      { family: 'remix', level: 1, detail: 'Another learner used your door sprite', date: 'Oct 30, 2026', next: '4 more remixes for level 2' },
      { family: 'program', art: 'hammer', title: 'Steady Builder', detail: 'Completed 10+ tasks under 25 XP', date: 'Jun 1, 2026' },
      { family: 'program', art: 'dynamite', title: 'Heavy Lifter', detail: 'Completed a task worth 100+ XP', date: 'Jul 3, 2026' },
    ],
    featuredBadges: [2, 1, 4],
    work: [
      { kind: 'StoryQuest', title: 'The Unravelled Bridge', summary: 'A StoryQuest where the player re-weaves a broken rope bridge by solving three loom puzzles. Built with a team of four in Core: Threadbare.', game: 'Threadbare', date: 'Nov 18, 2026', image: art.coreThreadbare, status: 'canon', recognition: ['Game Design', 'Art & Sound'], skills: ['Narrative & Storytelling', 'Core Gameplay & Mechanics'] },
      { kind: 'Pull request', number: 1124, title: 'Sokoban: Fix player movement during introductory dialogue', summary: 'The player could still move during the dialogue at the start of the first Sokoban puzzle. Input now goes through _unhandled_input().', game: 'Threadbare', date: 'Jun 30, 2026', status: 'merged', recognition: ['Engineering'] },
      { kind: 'Pixel art', title: 'Door assets (closed and open)', summary: 'Replaced the door sprites and restored their scale from 1.1 to 1.0.', game: 'Threadbare', date: 'Sep 12, 2026', image: cover('c10').src, status: 'curated', recognition: ['2× Engineering', 'Art & Sound'] },
      { kind: 'LoreQuest', title: 'Lanterns of the Loom', summary: 'Lore Jam entry: a short narrative quest about the night market. Team of three.', game: 'Lore Jam 2026', date: 'Aug 9, 2026', image: cover('c13').src, status: 'canon-candidate', skills: ['Narrative & Storytelling'] },
      { kind: 'Sound effect', title: 'Loom shuttle swish', summary: 'Three variations of a weaving shuttle sound, CC-BY-SA 4.0.', game: 'Community library', date: 'Oct 2, 2026', status: 'in-review' },
      { kind: 'Lore writing', title: 'The Weaver’s Lullaby', summary: 'A short in-world song the night-market weavers sing, written for the Lore Jam quest.', game: 'Lanterns of the Loom', date: 'Nov 30, 2026', image: cover('c15').src },
      { kind: 'Pixel art', title: 'Lantern sprites', summary: 'Eight hanging lanterns with a 3-frame flicker, 16×16.', game: 'Lanterns of the Loom', date: 'Nov 22, 2026', image: cover('c13').src },
      { kind: 'Playtest report', title: 'Playtest: Act Two pilot, chapter 1', summary: 'Found two soft-locks and a confusing signpost near the mill.', game: 'Threadbare', date: 'Oct 20, 2026', status: 'submitted' },
    ],
    games: [
      { name: 'Threadbare', image: art.coreThreadbare, roles: ['Contributor', 'Playtester'], since: 'Feb 2026', stats: [{ label: 'Merged PRs', value: '3' }, { label: 'Issues', value: '5' }, { label: 'Playtests', value: '4' }], blurb: 'Contributed a StoryQuest and fixes to the Sokoban puzzles.' },
      { name: 'Lanterns of the Loom', image: cover('c13').src, roles: ['Contributor', 'Artist'], since: 'Aug 2026', stats: [{ label: 'Team', value: '3' }, { label: 'Assets', value: '12' }], blurb: 'Lore Jam 2026 team game; drew the night-market tiles.' },
    ],
    who: '16, with guardian consent. Core: Threadbare done, so they’re eligible to claim Community Game Making. The claim needs their guardian through k-ID.',
    note: {
      persona: 'Maya, young learner by choice',
      fit: 'Close',
      why: 'A teenager who chose to come, with guardian consent, who contributes to Threadbare and wants to show what they made.',
      showcases: ['The claim banner and the k-ID guardian step for an under-18', 'Portfolio as its own tab: a StoryQuest, a pull request, art, sound, a LoreQuest, a playtest', 'Certificates and the microcredentials they come with', 'Roles in games: Contributor, Playtester, Artist'],
    },
  },
  {
    id: 'crafter7',
    folder: '1 Learners/Crafter7 (Maintainer)',
    track: 'learner',
    username: 'Crafter7',
    account: 'adult',
    age: '22',
    avatar: av('a7').src,
    cover: cover('c7').src,
    level: 25,
    levelProgress: 0.35,
    stage: 'maintainer',
    title: 'Top Contributor 2025',
    bio: 'Indie developer with a few shipped titles and a strong grasp of gameplay systems, optimization and level design. I like sharing best practices and giving constructive feedback to other creators.',
    github: 'crafter7',
    discord: 'crafter7',
    location: 'Nairobi, Kenya',
    joined: 'Mar 2025',
    totalXp: 11250,
    nextStep: { label: 'Studio Lead', detail: 'Named by an Organization Admin or Endless staff.', progress: 0.35 },
    skills: { core_gameplay_and_mechanics: 2450, game_feel_and_ux: 1300, narrative_and_storytelling: 600, progression_and_motivation: 900, aesthetics_and_visual_design: 400, gameplay_and_systems_programming: 3150, optimization_and_performance: 1800, quality_assurance_and_playtesting: 1150, project_and_workflow_management: 1250, publishing_and_distribution: 250 },
    creds: [
      { id: 'canon', status: 'requested', xp: 1120, date: 'Nov 30, 2026', preferredName: 'Daniel Mwangi' },
      { id: 'cgm', status: 'issued', xp: 2600, date: 'Dec 4, 2025', verifyId: 'ASU-CID-2M8P-K41X', preferredName: 'Daniel Mwangi' },
      { id: 'godot', status: 'issued', xp: 1640, date: 'Jun 10, 2025', verifyId: 'ASU-CID-9QA2-77LW', preferredName: 'Daniel Mwangi' },
      { id: 'engineering', status: 'progress', xp: 4950 },
    ],
    certs: [
      { program: 'Core: Threadbare', image: art.coreThreadbare, date: 'Dec 1, 2025', kind: 'Program certificate', grants: ['cgm'], asu: true },
      { program: 'Lore Jam 2025', image: cover('c6').src, date: 'Aug 30, 2025', kind: 'Program certificate', grants: ['canon'], asu: true },
      { program: 'Explore: Godot', image: art.exploreGodot, date: 'Jun 8, 2025', kind: 'Certificate of completion', grants: ['godot'], asu: true },
    ],
    badges: [
      { family: 'canon', title: 'Canon: Theme for 720p', detail: 'Update theme for 720p resolution, #1168', date: 'Mar 15, 2026' },
      { family: 'canon', title: 'Canon: StoryQuest', detail: '“Signal in the Static” merged', date: 'Nov 2, 2025' },
      { family: 'canon', title: 'Canon: Bug fix', detail: 'Fixed save-slot overwrite, #902', date: 'Aug 21, 2025' },
      { family: 'library', level: 4, detail: '30 submissions, 9 curated', date: 'Sep 1, 2026' },
      { family: 'curated', level: 2, detail: '9 curated items', date: 'Sep 1, 2026', next: '1 more curated for level 3' },
      { family: 'remix', level: 3, detail: 'Your work was used 14 times', date: 'Oct 10, 2026' },
      { family: 'jamWinner', title: 'Lore Jam 2025 winner', detail: 'Won Lore Jam 2025 with “Static Choir”', date: 'Aug 30, 2025' },
      { family: 'program', art: 'crayonBox', title: 'Impact Maker', detail: '50%+ of XP from tasks over 60 XP', date: 'Jan 5, 2026' },
    ],
    featuredBadges: [6, 0, 5],
    work: [
      { kind: 'Pull request', number: 1168, title: 'Update theme for 720p resolution', summary: 'Adjusts the game’s font sizes, margins and separation to fit the UI at 720p, building on #1162.', game: 'Threadbare', date: 'Mar 15, 2026', image: art.exploreThreadbare, status: 'merged', recognition: ['Game Design', 'Engineering', 'Art & Sound'] },
      { kind: 'Game', title: 'Static Choir', summary: 'Lore Jam 2025 winner: a rhythm-stealth LoreQuest set in the radio tower. Now maintained as a community game.', game: 'Static Choir', date: 'Aug 30, 2025', image: cover('c6').src, status: 'canon' },
      { kind: 'StoryQuest', title: 'Signal in the Static', summary: 'StoryQuest for Threadbare with a branching radio puzzle.', game: 'Threadbare', date: 'Nov 2, 2025', image: cover('c7').src, status: 'canon' },
      { kind: 'Issue', number: 1203, title: 'Pathfinding stalls on bridge tiles', summary: 'Repro steps and a profiler capture; labelled good-first-issue for learners.', game: 'Threadbare', date: 'Oct 3, 2026', status: 'open' },
    ],
    games: [
      { name: 'Static Choir', image: cover('c6').src, roles: ['Lead Maintainer'], since: 'Aug 2025', stats: [{ label: 'Contributors', value: '18' }, { label: 'Merged PRs', value: '64' }, { label: 'Releases', value: '5' }], blurb: 'Runs the repo, sets contributor rules and publishes releases and credits.' },
      { name: 'Threadbare', image: art.coreThreadbare, roles: ['Maintainer', 'Contributor'], since: 'Mar 2025', stats: [{ label: 'Merged PRs', value: '41' }, { label: 'Reviews', value: '120' }], blurb: 'Engineering maintainer: merges verified contributions and assigns reviewers.' },
      { name: 'Lanterns of the Loom', image: cover('c13').src, roles: ['Playtester'], since: 'Aug 2026', stats: [{ label: 'Playtests', value: '3' }], blurb: 'Playtested a Lore Jam 2026 team game.' },
    ],
    who: 'An adult Maintainer. They requested Concept to Canon and are waiting on ASU’s email; two credentials are already issued.',
    note: {
      persona: 'Diego, adult learner',
      fit: 'Partial',
      why: 'Diego wants proof for a portfolio. Crafter7 is where that leads after a year: an adult who maintains games and mentors through code review.',
      showcases: ['A microcredential requested and waiting on ASU', 'Lead Maintainer and Maintainer roles in games', 'Canon badges and a Game Jam win', 'Sharing a credential on LinkedIn as an adult'],
      inProgress: ['No persona describes an adult Maintainer or Top Contributor yet'],
    },
  },
  {
    id: 'sarayasky',
    folder: '2 Mentors/Sarayasky (Mentor)',
    track: 'mentor',
    username: 'Sarayasky',
    account: 'adult',
    age: '27',
    avatar: av('a14').src,
    cover: cover('c14').src,
    level: 37,
    levelProgress: 0.8,
    stage: 'mentor',
    bio: 'Game instructor who guides learners through curriculum, code reviews and design critiques. I run live workshops and help others level up their technical skills and creative thinking.',
    github: 'sarayasky',
    location: 'Amman, Jordan',
    joined: 'Jan 2025',
    totalXp: 14300,
    nextStep: { label: 'Maintainer', detail: 'Needs an endorsement from staff or a maintainer.', progress: 0.6 },
    skills: { narrative_and_storytelling: 2300, aesthetics_and_visual_design: 2900, animation_and_effects: 1700, music_and_sound: 600, core_gameplay_and_mechanics: 1400, game_feel_and_ux: 1100, quality_assurance_and_playtesting: 900, project_and_workflow_management: 800 },
    creds: [
      { id: 'cgm-mentor', status: 'eligible', xp: 520, date: 'Nov 27, 2026' },
      { id: 'cgm', status: 'issued', xp: 2300, date: 'Jul 2, 2025', verifyId: 'ASU-CID-4HJ1-0PZ8', preferredName: 'Sara Haddad' },
      { id: 'godot-mentor', status: 'issued', xp: 610, date: 'Mar 3, 2026', verifyId: 'ASU-CID-6RR4-1CM2', preferredName: 'Sara Haddad' },
      { id: 'godot', status: 'issued', xp: 1500, date: 'Feb 14, 2025', verifyId: 'ASU-CID-1BV7-88TT', preferredName: 'Sara Haddad' },
    ],
    certs: [
      { program: 'Core: Threadbare', image: art.coreThreadbare, date: 'Jun 30, 2025', kind: 'Program certificate', grants: ['cgm', 'cgm-mentor'], asu: true },
      { program: 'Explore: Godot', image: art.exploreGodot, date: 'Feb 12, 2025', kind: 'Certificate of completion', grants: ['godot', 'godot-mentor'], asu: true },
    ],
    badges: [
      { family: 'curated', level: 3, detail: '10 curated art assets', date: 'May 2, 2026' },
      { family: 'library', level: 4, detail: '30+ submissions', date: 'Apr 1, 2026' },
      { family: 'remix', level: 3, detail: 'Tilesets used 22 times', date: 'Aug 8, 2026' },
      { family: 'canon', title: 'Canon: Market tileset', detail: 'Night-market tileset used in Act Two', date: 'Sep 9, 2026' },
      { family: 'jamParticipant', title: 'Lore Jam 2025', detail: 'Took part in Lore Jam 2025', date: 'Aug 30, 2025' },
    ],
    featuredBadges: [0, 3, 2],
    work: [
      { kind: 'Pixel art', title: 'Night-market tileset', summary: '48 tiles, two palettes, Godot-ready import.', game: 'Threadbare', date: 'Sep 9, 2026', image: cover('c9').src, status: 'canon' },
      { kind: 'Moodboard', title: 'Act Two: the drowned mill', summary: 'Moodboard and colour script shared with the Art Guild.', game: 'Threadbare', date: 'Jul 20, 2026', image: cover('c12').src, status: 'curated' },
    ],
    games: [
      { name: 'Threadbare', image: art.coreThreadbare, roles: ['Mentor / Reviewer', 'Artist'], since: 'Jan 2025', stats: [{ label: 'Reviews', value: '210' }, { label: 'Tasks verified', value: '96' }], blurb: 'Art Guild reviewer: verifies tasks and gives feedback on art pull requests.' },
      { name: 'Lanterns of the Loom', image: cover('c13').src, roles: ['Mentor / Reviewer'], since: 'Aug 2026', stats: [{ label: 'Reviews', value: '14' }], blurb: 'Mentored the Lore Jam 2026 team.' },
    ],
    mentoring: { reviews: 210, sessions: 38, learners: 140, mentorXp: 1130, guild: 'Art Guild', recent: ['Reviewed a StoryQuest in Core: Threadbare – UTP 2026B', 'Hosted “Pixel art in 30 minutes” help session', 'Verified 6 tasks in Explore: Godot'] },
    who: 'An adult Mentor in the Art Guild. Their mentor XP makes them eligible for Community Game Making Mentor.',
    note: {
      persona: 'Andrés, community mentor',
      fit: 'Partial',
      why: 'A learner who became a mentor. The profile shows mentoring as its own work, with a Mentor microcredential on top of a learner one.',
      showcases: ['The Mentoring tab, with aggregate numbers and no learner names', 'A Mentor microcredential to claim, on top of Community Game Making', 'Curated and Canon art badges'],
      inProgress: ['Andrés mentors with no institution behind him; the background check and what he may reach are not settled', 'Mentor XP rules are TBD in the microcredential document'],
    },
  },
  {
    id: 'aisha',
    folder: '3 Educators/Aisha Rahman (School educator)',
    track: 'educator',
    username: 'ms.rahman',
    displayName: 'Aisha Rahman',
    pronouns: 'she/her',
    account: 'adult',
    age: 'Adult, Educator',
    avatar: av('a2').src,
    cover: cover('c16').src,
    level: 6,
    levelProgress: 0.5,
    stage: 'inTraining',
    bio: 'Computer science teacher at Brightwater High. I started our game design elective this year and I’m training to facilitate Core: Threadbare next.',
    location: 'Brightwater, CA',
    joined: 'Jan 2026',
    totalXp: 2090,
    nextStep: { label: 'Verified Facilitator', detail: 'Claim your Godot Facilitator microcredential.', progress: 0.95 },
    skills: { core_gameplay_and_mechanics: 600, gameplay_and_systems_programming: 750, project_and_workflow_management: 400 },
    creds: [
      { id: 'godot-facilitator', status: 'eligible', xp: 540, date: 'Nov 29, 2026' },
      { id: 'godot', status: 'issued', xp: 1550, date: 'Mar 2, 2026', verifyId: 'ASU-CID-3TT9-4KQW', preferredName: 'Aisha Rahman' },
      { id: 'cgm-facilitator', status: 'progress', xp: 0 },
      { id: 'cgm', status: 'progress', xp: 860 },
    ],
    certs: [
      { program: 'Explore: Godot facilitator path', image: art.exploreGodot, date: 'Nov 29, 2026', kind: 'Facilitator path', grants: ['godot-facilitator'], asu: true },
      { program: 'Explore: Godot', image: art.exploreGodot, date: 'Feb 27, 2026', kind: 'Certificate of completion', grants: ['godot'], asu: true },
    ],
    badges: [],
    featuredBadges: [],
    work: [],
    games: [],
    affiliations: [
      { org: 'Brightwater USD', team: 'Brightwater High Game Design', role: 'Team Owner', scope: 'Team' },
      { org: 'Brightwater USD', team: 'Spring Game Makers', role: 'Cohort Facilitator', scope: 'Cohort' },
    ],
    cohorts: [
      { name: 'Spring Game Makers', program: 'Explore: Godot', role: 'Cohort Facilitator', status: 'Running', learners: 24, dates: 'Feb – May 2027' },
      { name: 'Fall Godot Club', program: 'Explore: Godot', role: 'Cohort Facilitator', status: 'Finished', learners: 18, dates: 'Sep – Dec 2026' },
      { name: 'Core facilitator path, Winter 2027', program: 'Core: Threadbare (training)', role: 'Learning', status: 'Learning', dates: 'Jan – Mar 2027' },
    ],
    canRun: [
      { program: 'Explore: Godot', status: 'Certified' },
      { program: 'Core: Threadbare', status: 'In training' },
      { program: 'Explore: fAIrytales', status: 'Not yet' },
    ],
    who: 'Team Owner at Brightwater USD, from the Role Onboarding sample world. Eligible to claim her Godot Facilitator microcredential.',
    note: {
      persona: 'Daniel, autonomous educator',
      fit: 'Close',
      why: 'A computer science teacher whose district joined. She owns her school’s Team and is training to run more programs.',
      showcases: ['Claiming a Facilitator microcredential from the profile', 'Training credentials first, then her own learning', 'Teams and cohorts she holds roles in, and the programs she may run'],
      inProgress: ['Whether an Org Reviewer can see her training is not decided'],
    },
  },
  {
    id: 'sam',
    folder: '3 Educators/Sam Okafor (Independent educator)',
    track: 'educator',
    username: 'samgamelab',
    displayName: 'Sam Okafor',
    pronouns: 'he/him',
    account: 'adult',
    age: 'Adult, Educator',
    avatar: av('a4').src,
    cover: cover('c3').src,
    level: 18,
    levelProgress: 0.4,
    stage: 'trainer',
    bio: 'I run Weekend Game Lab, a free Saturday club at the library. I also train new facilitators for Explore: Godot.',
    github: 'samgamelab',
    location: 'Oakland, CA',
    joined: 'Apr 2025',
    totalXp: 6850,
    skills: { core_gameplay_and_mechanics: 1700, gameplay_and_systems_programming: 1900, narrative_and_storytelling: 900, project_and_workflow_management: 1300, quality_assurance_and_playtesting: 600 },
    creds: [
      { id: 'cgm-facilitator', status: 'issued', xp: 560, date: 'Sep 18, 2026', verifyId: 'ASU-CID-8FD0-31PL', preferredName: 'Sam Okafor' },
      { id: 'godot-facilitator', status: 'issued', xp: 700, date: 'Oct 2, 2025', verifyId: 'ASU-CID-5WE2-90NM', preferredName: 'Sam Okafor' },
      { id: 'cgm', status: 'issued', xp: 2050, date: 'Jun 14, 2026', verifyId: 'ASU-CID-7KD1-02XA', preferredName: 'Sam Okafor' },
      { id: 'godot', status: 'issued', xp: 1600, date: 'Jul 20, 2025', verifyId: 'ASU-CID-2PL9-56RE', preferredName: 'Sam Okafor' },
      { id: 'ai-facilitator', status: 'progress', xp: 120 },
    ],
    certs: [
      { program: 'Core: Threadbare facilitator path', image: art.coreThreadbare, date: 'Sep 16, 2026', kind: 'Facilitator path', grants: ['cgm-facilitator'], asu: true },
      { program: 'Explore: Godot facilitator path', image: art.exploreGodot, date: 'Sep 30, 2025', kind: 'Facilitator path', grants: ['godot-facilitator'], asu: true },
      { program: 'Core: Threadbare', image: art.coreThreadbare, date: 'Jun 12, 2026', kind: 'Program certificate', grants: ['cgm'], asu: true },
      { program: 'Explore: Godot', image: art.exploreGodot, date: 'Jul 18, 2025', kind: 'Certificate of completion', grants: ['godot'], asu: true },
    ],
    badges: [{ family: 'jamParticipant', title: 'Lore Jam 2026', detail: 'Ran a Lore Jam team at the library', date: 'Aug 9, 2026' }],
    featuredBadges: [0],
    work: [],
    games: [{ name: 'Threadbare', image: art.coreThreadbare, roles: ['Facilitator', 'Playtester'], since: 'Apr 2025', stats: [{ label: 'Club playtests', value: '6' }], blurb: 'Runs club playtests and sends the reports to the maintainers.' }],
    affiliations: [
      { team: 'Weekend Game Lab', role: 'Team Owner', scope: 'Team', independent: true },
      { team: 'Saturday Godot Jam', role: 'Cohort Facilitator', scope: 'Cohort', independent: true },
      { org: 'Endless Access', team: 'Facilitator training', role: 'Trainer', scope: 'Team' },
    ],
    cohorts: [
      { name: 'Saturday Godot Jam', program: 'Explore: Godot', role: 'Cohort Facilitator', status: 'Running', learners: 6, dates: 'Oct 2026 – Jan 2027' },
      { name: 'Facilitator Training, Winter 2027', program: 'Explore: Godot (training)', role: 'Trainer', status: 'Starting soon', learners: 12, dates: 'Jan 2027' },
      { name: 'Summer Threadbare Crew', program: 'Core: Threadbare', role: 'Cohort Facilitator', status: 'Finished', learners: 9, dates: 'Jun – Aug 2026' },
    ],
    canRun: [
      { program: 'Explore: Godot', status: 'Certified' },
      { program: 'Core: Threadbare', status: 'Certified' },
      { program: 'Explore: fAIrytales', status: 'In training' },
    ],
    who: 'An Independent Educator with his own team. Holds two Facilitator microcredentials and trains other facilitators.',
    note: {
      persona: 'Beth or Andrés, independent non-formal educator',
      fit: 'Partial',
      why: 'An educator with no school behind him. Facilitator microcredentials are what verify him, and let him run closed cohorts.',
      showcases: ['Two Facilitator microcredentials, each with the facilitator path that granted it', 'An Independent Team and a trainer role', 'How a training credential looks when shared outside'],
      inProgress: ['Master Trainer is a proposed stage, not a role in the documents'],
    },
  },
  {
    id: 'sofia',
    folder: '3 Educators/Sofia Reyes (Educator who learns)',
    track: 'educator',
    username: 'sofia.makes',
    displayName: 'Sofia Reyes',
    pronouns: 'she/her',
    account: 'adult',
    age: 'Adult, Educator',
    avatar: av('a1').src,
    cover: cover('c2').src,
    level: 4,
    levelProgress: 0.3,
    stage: 'educator',
    bio: 'Art teacher co-teaching the game design elective. I’m learning Godot in Sam’s Saturday club before I run my own cohort.',
    location: 'Brightwater, CA',
    joined: 'Oct 2026',
    totalXp: 640,
    nextStep: { label: 'Facilitator in training', detail: 'Finish Explore: Godot (640 / 1,500 XP), then start the facilitator path.', progress: 0.43 },
    skills: { aesthetics_and_visual_design: 400, core_gameplay_and_mechanics: 240 },
    creds: [{ id: 'godot', status: 'progress', xp: 640 }, { id: 'godot-facilitator', status: 'progress', xp: 0 }],
    certs: [],
    badges: [{ family: 'library', level: 1, detail: 'First submission to the community library', date: 'Nov 8, 2026', next: '4 more submissions for level 2' }],
    featuredBadges: [0],
    work: [{ kind: 'Pixel art', title: 'Watercolour sky backdrop', summary: 'A parallax sky in three layers.', game: 'Community library', date: 'Nov 8, 2026', image: cover('c14').src, status: 'in-review' }],
    games: [],
    affiliations: [
      { org: 'Brightwater USD', team: 'Spring Game Makers', role: 'Cohort Owner', scope: 'Cohort' },
      { team: 'Saturday Godot Jam', role: 'Learner', scope: 'Cohort', independent: true },
    ],
    cohorts: [
      { name: 'Spring Game Makers', program: 'Explore: Godot', role: 'Cohort Owner', status: 'Running', learners: 24, dates: 'Feb – May 2027' },
      { name: 'Saturday Godot Jam', program: 'Explore: Godot', role: 'Learning', status: 'Learning', dates: 'Oct 2026 – Jan 2027' },
    ],
    canRun: [
      { program: 'Explore: Godot', status: 'Not yet' },
      { program: 'Core: Threadbare', status: 'Not yet' },
    ],
    who: 'One account, two roles: a Cohort Owner at Brightwater and a learner in Sam’s cohort. Her profile shows both.',
    note: {
      persona: 'Rania, mandate-driven educator',
      fit: 'Partial',
      why: 'An educator who learns before she teaches. One account holds a Cohort Owner role and a learner seat in someone else’s cohort.',
      showcases: ['Teaching and learning on one profile', 'A learner microcredential in progress before any training', 'Her first library submission'],
      inProgress: ['Rania’s school assigns the program; Sofia volunteers, so her motivation is assumed'],
    },
  },
]

export const personaById = (id: string) => personas.find((p) => p.id === id)!

export const stageOf = (p: Persona): Stage => (p.track === 'educator' ? educatorStages[p.stage as EducatorStageKey] : levels[p.stage as LevelKey])

/**
 * The signed-in user the app's frame (`shell: true`) shows for a persona's own profile: the app's `User` shape with
 * the persona's username and avatar, so the sidebar and top bar match the profile.
 */
export function personaUser(id: string) {
  const p = personaById(id)
  const [first = p.username, ...rest] = (p.displayName ?? p.username).split(' ')
  return {
    id: 900 + personas.indexOf(p),
    username: p.username,
    first_name: first,
    last_name: rest.join(' '),
    email: `${p.username.toLowerCase()}@example.org`,
    roles: [{ id: 2, name: 'Member' }, ...(p.track === 'mentor' ? [{ id: 5, name: 'Mentor' }] : [])],
    verified: true,
    disabled: false,
    public: p.account !== 'youth-limited',
    age_category: p.account === 'adult' ? 'adult' : 'digital_youth',
    is_restricted_partner_account: false,
    created_at: '2025-03-12T10:00:00Z',
    permissions: { change_username: p.account === 'youth-limited' ? 'parental_consent_required' : 'allowed' },
    auth_methods: ['password'],
    github_user: p.github ?? null,
    memberOfProjects: [],
    leaderForProjects: [],
    institutions: [],
    joinedProjectsCount: p.games.length,
    certificatesCount: p.certs.length,
    metadata: { image_url: p.avatar, interests: [] },
  }
}
