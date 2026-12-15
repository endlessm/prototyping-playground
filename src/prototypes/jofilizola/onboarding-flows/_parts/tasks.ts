// Core: Threadbare's milestones and tasks, as the program page publishes them (system Programs context: 18 sessions in
// 5 milestones, the task names per milestone, acceptance criteria as the only assessment). The task kinds are this
// prototype's grouping. XP follows the app's rule (up to three subdomains, each Minimal 50, Moderate 75 or Extensive
// 150; Skills and recognition); which subdomains and amounts each task awards is made up, as in Task Submission and
// Review. Dates are samples for the January cohort.

export type TaskKind = 'play' | 'setup' | 'build' | 'deliverable' | 'playtest' | 'share'

export const KIND: Record<TaskKind, { label: string; icon: string; hint: string }> = {
  play: { label: 'Play & reflect', icon: 'i-lucide-gamepad-2', hint: 'Play something, then post what you noticed.' },
  setup: { label: 'Set up', icon: 'i-lucide-wrench', hint: 'Get a tool or account ready. Quick, and done once.' },
  build: { label: 'Build · pull request', icon: 'i-lucide-git-pull-request-arrow', hint: 'Change your StoryQuest, push a branch and open a pull request.' },
  deliverable: { label: 'Milestone deliverable', icon: 'i-lucide-flag', hint: 'The piece that closes a milestone. Reviewed by your facilitator.' },
  playtest: { label: 'Playtest', icon: 'i-lucide-users', hint: 'Watch others play, take notes, change what you learn.' },
  share: { label: 'Share & present', icon: 'i-lucide-megaphone', hint: 'Show your work to your group or the world.' },
}

export interface Reward {
  subdomain: string
  xp: number
}
export interface ProgramTask {
  id: string
  title: string
  kind: TaskKind
  milestone: number
  optional?: boolean
  rewards: Reward[]
  /** Filled in for the tasks a learner can open in this prototype. */
  what?: string
  criteria?: string[]
  due?: string
}
const t = (id: string, title: string, kind: TaskKind, milestone: number, rewards: Reward[], extra: Partial<ProgramTask> = {}): ProgramTask => ({ id, title, kind, milestone, rewards, ...extra })
const r = (subdomain: string, xp: number): Reward => ({ subdomain, xp })

export const MILESTONES = [
  { n: 1, name: 'Ideation', sessions: '1–3', makes: 'A one-page concept, an initial task list, the repository running locally' },
  { n: 2, name: 'Intro & Outro', sessions: '4–5', makes: 'A playable start-to-finish flow and a short clip' },
  { n: 3, name: 'Mini-game', sessions: '6–13', makes: 'A playable mini-game with clear success or failure feedback' },
  { n: 4, name: 'Playtesting & Iteration', sessions: '14–16', makes: 'Playtest notes, before and after, closed issues' },
  { n: 5, name: 'Production & Launch', sessions: '17–18', makes: 'A release, a README and credits, a showcase clip' },
]

export const TASKS: ProgramTask[] = [
  t('play-threadbare', 'Play Threadbare', 'play', 1, [r('Core Gameplay & Mechanics', 50), r('Narrative & Storytelling', 50)], {
    due: 'Thu, Jan 14',
    what: 'Play the first StoryQuest in Threadbare, in your browser. Notice how the quest starts, what you do, and how it ends: that’s the shape your own StoryQuest will have. Then share a screenshot and one thing you loved, or one thing you’d change.',
    criteria: ['Played at least one StoryQuest to the end', 'Posted a screenshot from the game', 'Wrote one thing you loved, or one thing you’d change, and why'],
  }),
  t('team', 'Create a Team', 'setup', 1, [r('Project & Workflow Management', 50)], { optional: true }),
  t('brainstorm', 'Brainstorm StoryQuest Ideas', 'play', 1, [r('Narrative & Storytelling', 75), r('Core Gameplay & Mechanics', 50)], {
    due: 'Tue, Jan 19',
    what: 'Use the Whispering Well or your journal to come up with three StoryQuest ideas: who, where, and what the player does. Pick the one you’d most like to play.',
    criteria: ['Three ideas, each with a who, a where and a what', 'One picked, with a sentence on why'],
  }),
  t('gdd', 'Complete the StoryQuest GDD', 'deliverable', 1, [r('Narrative & Storytelling', 150), r('Project & Workflow Management', 75)]),
  t('github', 'Set Up a GitHub Account', 'setup', 2, [r('Project & Workflow Management', 50)]),
  t('godot', 'Download and Install Godot', 'setup', 2, [r('Gameplay & Systems Programming', 50)]),
  t('git', 'Set up Git', 'setup', 2, [r('Project & Workflow Management', 50)]),
  t('clone', 'Clone the forked repository', 'setup', 2, [r('Gameplay & Systems Programming', 50)]),
  t('import', 'Import Threadbare into Godot and run the game', 'build', 2, [r('Gameplay & Systems Programming', 75)]),
  t('tilemap-2', 'Redesign placeholder tilemap', 'build', 2, [r('Aesthetics & Visual Design', 150)]),
  t('scene-2', 'Connect scene to scene', 'build', 2, [r('Gameplay & Systems Programming', 150)]),
  t('characters', 'Design and replace character(s)', 'build', 3, [r('Aesthetics & Visual Design', 125), r('Animation & Effects', 125)]),
  t('narrative', 'Add narrative text', 'build', 3, [r('Narrative & Storytelling', 150)]),
  t('assets', 'Create and replace art assets', 'build', 3, [r('Aesthetics & Visual Design', 150)]),
  t('sound', 'Add music and/or sound effects', 'build', 3, [r('Music & Sound', 150)], { optional: true }),
  t('minigame', 'Your playable mini-game', 'deliverable', 3, [r('Core Gameplay & Mechanics', 150), r('Game Feel & UX', 75)]),
  t('playtest', 'Conduct playtesting sessions', 'playtest', 4, [r('QA & Playtesting', 150)]),
  t('feedback', 'Gather and reflect on player feedback', 'playtest', 4, [r('QA & Playtesting', 75), r('Game Feel & UX', 75)]),
  t('refine', 'Refine your game', 'build', 4, [r('Game Feel & UX', 150)]),
  t('pitch', 'Create your game pitch deck', 'share', 5, [r('Marketing', 150)]),
  t('present', 'Present your StoryQuest', 'share', 5, [r('Marketing', 75), r('Publishing & Distribution', 75)]),
  t('publish', 'Publish your StoryQuest', 'deliverable', 5, [r('Publishing & Distribution', 150)]),
]
export const taskXp = (task: ProgramTask) => task.rewards.reduce((n, x) => n + x.xp, 0)
export const taskById = (id: string) => TASKS.find((x) => x.id === id) ?? TASKS[0]!
export const PROGRAM_XP = TASKS.reduce((n, x) => n + taskXp(x), 0)

/** The January cohort's first live sessions (samples). */
export const LIVE = [
  { n: 1, title: 'Welcome to Threadbare', when: 'Tue, Jan 12 · 4:00 pm', opens: 'Tue, Jan 12 · 3:50 pm', inDays: 28, with: 'Ms. Rivera' },
  { n: 2, title: 'What makes a StoryQuest', when: 'Thu, Jan 14 · 4:00 pm', opens: 'Thu, Jan 14 · 3:50 pm', inDays: 30, with: 'Ms. Rivera' },
  { n: 3, title: 'Your Game Design Document', when: 'Tue, Jan 19 · 4:00 pm', opens: 'Tue, Jan 19 · 3:50 pm', inDays: 35, with: 'Ms. Rivera' },
]
