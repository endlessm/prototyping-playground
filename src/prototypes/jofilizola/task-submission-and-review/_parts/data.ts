import moth from './media/moth.svg'
import pipIdle from './media/pip-idle.svg'
import pipSketch from './media/pip-sketch.svg'
import pipWalk from './media/pip-walk-sheet.svg'

// Sample data for the task flow. The task is Core: Threadbare's milestone 3 task "Design and replace character(s)"
// (programs.md); its description, criteria, XP split and every date and message are made up for the prototype.
// People come from the Program Discovery cast: Ben, 15, at Maple Ridge, and Evelyn, its Org Educator.

/** Where the learner's work stands. Help requests and shared work in progress are conversations, not statuses. */
export type Status = 'not_started' | 'in_progress' | 'in_review' | 'changes_requested' | 'approved'

/** When the task's XP is granted, chosen per program and overridable per cohort. */
export type XpPolicy = 'on_submission' | 'on_approval'

/** Where the XP stands: nothing yet, waiting on review, or granted. */
export type XpState = 'none' | 'pending' | 'granted'

export type Grade = 'Not yet' | 'Approaching' | 'Meets' | 'Exceeds'
export const GRADES: Grade[] = ['Not yet', 'Approaching', 'Meets', 'Exceeds']

export type Role = 'learner' | 'facilitator'

export interface Person {
  name: string
  initials: string
  detail: string
}

export const LEARNER: Person = { name: 'Ben Carter', initials: 'BC', detail: 'Maple Ridge Secondary School, 15' }
export const FACILITATOR: Person = { name: 'Evelyn Cho', initials: 'EC', detail: 'Org Educator, Maple Ridge Secondary School' }

export const ADMIN: Person = { name: 'Alex Rivera', initials: 'AR', detail: 'Program admin, Endless Access' }

export const COHORT = 'Maple Ridge · Fall 2026'
export const PROGRAM = 'Core: Threadbare'

export type Subdomain = 'aesthetics_and_visual_design' | 'animation_and_effects'

export interface Reward {
  domain: 'Art'
  subdomain: Subdomain
  name: string
  skills: { skill: string; level: 'Minimal' | 'Moderate' | 'Extensive'; xp: number }[]
}

export const rewardXp = (r: Reward) => r.skills.reduce((sum, s) => sum + s.xp, 0)

export const TASK = {
  title: 'Design and replace character(s)',
  milestone: 'Milestone 3 · Mini-game',
  due: 'Fri, Dec 11',
  xp: 250,
  // As the app's XP Assignments store them: up to three subdomains, each awarding future-ready skills Minimal (50),
  // Moderate (75) or Extensive (150). Which subdomains and amounts this task awards is made up.
  rewards: [
    {
      domain: 'Art',
      subdomain: 'aesthetics_and_visual_design',
      name: 'Aesthetics & Visual Design',
      skills: [
        { skill: 'Creativity & Design Thinking', level: 'Moderate', xp: 75 },
        { skill: 'Technical Literacy', level: 'Minimal', xp: 50 },
      ],
    },
    {
      domain: 'Art',
      subdomain: 'animation_and_effects',
      name: 'Animation & Effects',
      skills: [
        { skill: 'Technical Literacy', level: 'Moderate', xp: 75 },
        { skill: 'Problem Solving', level: 'Minimal', xp: 50 },
      ],
    },
  ] as Reward[],
  description:
    'Replace the placeholder characters in your StoryQuest with your own. Design at least one character that fits your story, draw it in the template’s pixel size, and swap it into your scenes.',
  criteria: [
    'At least one original character that fits your StoryQuest',
    'Idle and walk animations, 4 frames or more each',
    'The new sprites replace the placeholders in every scene',
    'Pushed the changes to a branch. Submitted a pull request for review.',
  ],
}

/** One line in the task's history. Every change of state and every message is an entry, in time order. */
export type EntryKind =
  | 'wip' // the learner shared work in progress: visible to facilitators, no XP, not gradable
  | 'help' // the learner asked for help
  | 'submission' // submitted for completion: a numbered version, the only kind that can be graded
  | 'unsubmit' // the learner took a submission back before review
  | 'comment' // a message from either side, with no change of state
  | 'changes' // the facilitator sent the work back
  | 'approved'
  | 'grade' // a grade set or changed on a submission
  | 'xp' // XP granted, pending or withdrawn

export interface Entry {
  id: number
  kind: EntryKind
  by: Role | 'system'
  at: string
  text?: string
  links?: string[]
  version?: number
  grade?: Grade
  previousGrade?: Grade
  xp?: 'granted' | 'pending' | 'withdrawn'
  /** Unread by the learner: feedback they haven't opened yet. */
  unread?: boolean
  /** Screenshots, clips and files posted with the message. */
  attachments?: Attachment[]
}

export interface Attachment {
  name: string
  kind: 'image' | 'video' | 'file'
  url?: string
  size?: string
}

/**
 * Parental consent for a digital youth (13 to 17 by default; Ben is 15), from k-ID. Without it, sharing to the
 * community waits. `pending` is a request sent to a trusted adult and not answered yet.
 */
export type Consent = 'granted' | 'missing' | 'pending'

export interface Scenario {
  status: Status
  policy: XpPolicy
  xp: XpState
  helpOpen: boolean
  entries: Entry[]
  draft?: string
  grade?: Grade
  consent: Consent
  /** Posted to the Threadbare community after approval. */
  shared?: boolean
}

const img = (name: string, url: string, size: string): Attachment => ({ name, kind: 'image', url, size })
const SKETCH = img('pip-sketch.png', pipSketch, '84 KB')
const IDLE = img('pip-idle.png', pipIdle, '112 KB')
const WALK = img('pip-walk-sheet.png', pipWalk, '96 KB')
const MOTH = img('moth.png', moth, '101 KB')
const CLIP: Attachment = { name: 'pip-walk.mp4', kind: 'video', size: '2.4 MB' }

const WIP_1 =
  'First pass at my main character, Pip the lantern keeper.\nI drew the idle animation but the walk cycle looks stiff. Is 4 frames enough?\nSketches: https://github.com/bencarter/lantern-quest/pull/7'
const SUB_1 =
  'Pip now has idle and walk animations (6 frames each) and replaces the placeholder in all three scenes.\nPull request: https://github.com/bencarter/lantern-quest/pull/9\nClip: https://studio.endlessstudios.com/clips/pip-walk'
const SUB_2 =
  'Fixed the walk cycle so Pip’s feet don’t slide, and added the second character, the moth.\nPull request: https://github.com/bencarter/lantern-quest/pull/11'
const FEEDBACK_WIP =
  'What I like about your work is how Pip’s lantern glows in the idle loop.\nI think you could improve the walk by adding a frame where the body dips: it’ll feel less stiff.\nThis guide helps: https://docs.godotengine.org/en/stable/tutorials/2d/2d_sprite_animation.html'
const CHANGES =
  'Pip looks great in scenes 1 and 2, but scene 3 still shows the placeholder.\nCan you swap it there and resubmit? Everything else meets the criteria.'
const HELP = 'My sprite shows up huge in scene 2 and I can’t find where to change its size.'

let next = 1
const e = (entry: Omit<Entry, 'id'>): Entry => ({ id: next++, ...entry })

const wipShared = () => [e({ kind: 'wip', by: 'learner', at: 'Nov 24, 4:10 pm', text: WIP_1, attachments: [SKETCH] })]
const wipFeedback = (unread = false) => [
  ...wipShared(),
  e({ kind: 'comment', by: 'facilitator', at: 'Nov 25, 9:32 am', text: FEEDBACK_WIP, unread }),
]
const firstSubmission = (policy: XpPolicy) => [
  ...wipFeedback(),
  e({ kind: 'comment', by: 'learner', at: 'Nov 25, 3:05 pm', text: 'Thanks! Trying 6 frames.' }),
  e({ kind: 'submission', by: 'learner', at: 'Nov 30, 5:48 pm', text: SUB_1, version: 1, attachments: [IDLE, WALK, CLIP] }),
  e({ kind: 'xp', by: 'system', at: 'Nov 30, 5:48 pm', xp: policy === 'on_submission' ? 'granted' : 'pending' }),
]

/** The scenarios the named states open on. */
export const scenarios = {
  notStarted: (): Scenario => ({ status: 'not_started', policy: 'on_approval', xp: 'none', helpOpen: false, consent: 'missing', entries: [] }),
  wip: (): Scenario => ({ status: 'in_progress', policy: 'on_approval', xp: 'none', helpOpen: false, consent: 'missing', entries: wipShared() }),
  help: (): Scenario => ({
    status: 'in_progress',
    policy: 'on_approval',
    xp: 'none',
    helpOpen: true,
    consent: 'missing',
    entries: [...wipFeedback(), e({ kind: 'help', by: 'learner', at: 'Dec 1, 7:20 pm', text: HELP })],
  }),
  feedbackUnread: (): Scenario => ({
    status: 'in_progress',
    policy: 'on_approval',
    xp: 'none',
    helpOpen: false,
    consent: 'missing',
    entries: wipFeedback(true),
  }),
  inReviewOnApproval: (): Scenario => ({ status: 'in_review', policy: 'on_approval', xp: 'pending', helpOpen: false, consent: 'missing', entries: firstSubmission('on_approval') }),
  inReviewOnSubmission: (): Scenario => ({ status: 'in_review', policy: 'on_submission', xp: 'granted', helpOpen: false, consent: 'missing', entries: firstSubmission('on_submission') }),
  changesRequested: (unread = true): Scenario => ({
    status: 'changes_requested',
    policy: 'on_approval',
    xp: 'none',
    helpOpen: false,
    consent: 'missing',
    entries: [
      ...firstSubmission('on_approval'),
      e({ kind: 'changes', by: 'facilitator', at: 'Dec 1, 10:15 am', text: CHANGES, unread }),
      e({ kind: 'xp', by: 'system', at: 'Dec 1, 10:15 am', xp: 'withdrawn' }),
    ],
  }),
  resubmitted: (): Scenario => ({
    status: 'in_review',
    policy: 'on_approval',
    xp: 'pending',
    helpOpen: false,
    consent: 'missing',
    entries: [
      ...changesRequestedEntries(),
      e({ kind: 'submission', by: 'learner', at: 'Dec 1, 8:02 pm', text: SUB_2, version: 2, attachments: [MOTH, IDLE] }),
      e({ kind: 'xp', by: 'system', at: 'Dec 1, 8:02 pm', xp: 'pending' }),
    ],
  }),
  approved: (consent: Consent = 'granted'): Scenario => ({
    status: 'approved',
    policy: 'on_approval',
    xp: 'granted',
    helpOpen: false,
    consent,
    grade: 'Exceeds',
    entries: [
      ...changesRequestedEntries(),
      e({ kind: 'submission', by: 'learner', at: 'Dec 1, 8:02 pm', text: SUB_2, version: 2, attachments: [MOTH, IDLE] }),
      e({ kind: 'xp', by: 'system', at: 'Dec 1, 8:02 pm', xp: 'pending' }),
      e({ kind: 'approved', by: 'facilitator', at: 'Dec 2, 9:00 am', text: 'The moth is a lovely surprise. Approved!', unread: true }),
      e({ kind: 'xp', by: 'system', at: 'Dec 2, 9:00 am', xp: 'granted' }),
      e({ kind: 'grade', by: 'facilitator', at: 'Dec 2, 9:01 am', grade: 'Meets', version: 2 }),
      e({ kind: 'grade', by: 'facilitator', at: 'Dec 2, 9:04 am', grade: 'Exceeds', previousGrade: 'Meets', version: 2, text: 'Raised: the second character goes beyond the criteria.' }),
    ],
  }),
  approvedNoConsent: (): Scenario => scenarios.approved('missing'),
}

function changesRequestedEntries() {
  return scenarios.changesRequested(false).entries
}

export type ScenarioName = keyof typeof scenarios

/** The facilitator's queue: everything waiting on someone in Evelyn's cohorts, and what she has already decided. */
export type Waiting = 'decision' | 'help' | 'wip' | 'done'

export interface QueueRow {
  learner: string
  initials: string
  task: string
  cohort: string
  waiting: Waiting
  label: string
  since: string
  /** Days waiting, to sort by and to flag anything older than a week. */
  days: number
  xp: XpState
  grade?: Grade
  decidedBy?: string
  /** The submission view's named state this row opens. */
  opens?: string
}

export const queue: QueueRow[] = [
  { learner: 'Ben Carter', initials: 'BC', task: TASK.title, cohort: COHORT, waiting: 'decision', label: 'Resubmitted · version 2', since: '14 hours', days: 0, xp: 'pending', opens: 'Resubmitted' },
  { learner: 'Maya Singh', initials: 'MS', task: 'Add narrative text', cohort: COHORT, waiting: 'decision', label: 'Submitted · version 1', since: '2 days', days: 2, xp: 'pending', opens: 'Ready for review' },
  { learner: 'Leo Martins', initials: 'LM', task: 'Redesign placeholder tilemap', cohort: COHORT, waiting: 'decision', label: 'Submitted · version 1', since: '9 days', days: 9, xp: 'pending', opens: 'Ready for review' },
  { learner: 'Ava Nguyen', initials: 'AN', task: TASK.title, cohort: COHORT, waiting: 'help', label: 'Asked for help', since: '3 hours', days: 0, xp: 'none', opens: 'Help request' },
  { learner: 'Sam Okafor', initials: 'SO', task: 'Connect scene-to-scene', cohort: 'Maple Ridge · Afterschool club', waiting: 'help', label: 'Asked for help', since: '1 day', days: 1, xp: 'none', opens: 'Help request' },
  { learner: 'Zoe Park', initials: 'ZP', task: TASK.title, cohort: COHORT, waiting: 'wip', label: 'Shared work in progress', since: '5 hours', days: 0, xp: 'none', opens: 'Work in progress' },
  { learner: 'Theo Brown', initials: 'TB', task: 'Add music and/or sound effects', cohort: 'Maple Ridge · Afterschool club', waiting: 'wip', label: 'Shared work in progress', since: '2 days', days: 2, xp: 'none', opens: 'Work in progress' },
  { learner: 'Ines Duarte', initials: 'ID', task: 'Create and replace art assets', cohort: COHORT, waiting: 'done', label: 'Approved', since: 'Nov 28', days: 4, xp: 'granted', grade: 'Meets', decidedBy: 'You', opens: 'Approved and graded' },
  { learner: 'Kai Lopez', initials: 'KL', task: 'Add narrative text', cohort: COHORT, waiting: 'done', label: 'Changes requested', since: 'Nov 27', days: 5, xp: 'none', decidedBy: 'Justin Bourque' },
]

export const STATUS_LABEL: Record<Status, string> = {
  not_started: 'Not started',
  in_progress: 'In progress',
  in_review: 'In review',
  changes_requested: 'Changes requested',
  approved: 'Approved',
}

/** Find the links in a message so they show as links, keeping its line breaks. */
export function splitLinks(text: string): { text: string; href?: string }[] {
  const parts: { text: string; href?: string }[] = []
  const re = /https?:\/\/[^\s]+/g
  let last = 0
  for (const m of text.matchAll(re)) {
    if (m.index > last) parts.push({ text: text.slice(last, m.index) })
    parts.push({ text: m[0].replace(/^https?:\/\//, ''), href: m[0] })
    last = m.index + m[0].length
  }
  if (last < text.length) parts.push({ text: text.slice(last) })
  return parts
}

/**
 * A skill domain's palette, applied the app's way (getDomainStyle in its components/Profile/utils.ts): the primary
 * variables point at the domain's colour, so everything inside that uses primary comes out in the domain's colour.
 */
export const DOMAIN_PALETTE: Record<string, string> = {
  'Game Design': 'cyan',
  Art: 'purple',
  'Go to Market': 'green',
  Engineering: 'orange',
  'Management & Production': 'rose',
}
const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]
export function domainStyle(domain: string): Record<string, string> {
  const c = DOMAIN_PALETTE[domain] ?? 'slate'
  return Object.fromEntries([...SHADES.map((s) => [`--ui-color-primary-${s}`, `var(--color-${c}-${s})`]), ['--ui-primary', `var(--color-${c}-500)`]])
}
