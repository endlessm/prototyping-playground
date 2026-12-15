import { computed, reactive, watch } from 'vue'
import { CHECKLISTS, CODES, type Code, type Flow, type HomeIntent, type Persona } from './data'

// One person's journey through the spine: guest → commitment → wall → back to the committed action → checklist →
// first win. Every view reads and writes this one state, so the entry context survives the sign-up round trip, and a
// checklist ticked on the program page is ticked on home too (one component, one state, two places). It's kept in
// sessionStorage so moving between views keeps it; named states replace it with a preset.

export type Account = 'adult' | 'youth' | 'restricted'

/** The action that hit the wall. After sign-up the person goes straight back to it. */
export type Commitment =
  | { kind: 'direct' }
  | { kind: 'join'; programId: string; cohortId: string }
  | { kind: 'code'; code: Code }
  | { kind: 'comment'; gameId: string; draft: string }
  | { kind: 'educator'; programId: string }
  | { kind: 'contribute'; taskId?: number }

export interface Comment {
  who: string
  avatar: string | null
  text: string
  mine?: boolean
}

export interface State {
  signedIn: boolean
  name: string
  account: Account
  /** Verifiable parental consent (VPC) cleared. Always true for adults. */
  consent: boolean
  /** Entry context from a guest's card tap, before the wall. */
  intent: Persona | null
  flow: Flow | null
  done: string[]
  celebrated: boolean
  /** Lifecycle once activated: inside the program, or finished with nothing scheduled. */
  phase: 'active' | 'complete'
  avatar: string | null
  programId: string
  cohortName: string
  org: string | null
  gameId: string
  gameTab: 'comments' | 'contribute' | 'roadmap' | 'bounties'
  /** Who the hero's "I want to" switcher says you are: it sets the hero, the first step and what Home shows. */
  who: HomeIntent
  /** The lesson open on the Lesson view, and the lessons done (the first course's progress reads these). */
  lessonId: string
  lessonsDone: string[]
  /** The Lessons view's skill filter. */
  lessonSkill: string
  /** Which games collection the Collection view shows. */
  collection: 'goty' | 'g4c'
  waitlisted: string[]
  draft: string
  composerOpen: boolean
  comments: Comment[]
  feed: { who: string; avatar: string | null; text: string; kind: 'intro' | 'task' }[]
  githubConnected: boolean
  claimed: number | null
  /** M5: "Have you made a game before?" */
  experience: 'no' | 'little' | 'yes' | null
  recDismissed: boolean
  portfolioPublished: boolean
  wall: Commitment | null
  /** Which hero and which "What brings you here?" design Home shows, while Joana picks one. */
  /** The first task's place in the task flow (Task submission and review's statuses). */
  taskStatus: 'not_started' | 'in_progress' | 'in_review' | 'approved'
  /** The learner's XP, which the Threadbare roadmap reads to suggest issues. */
  xp: number
  /** The program task open on the Task view. */
  taskId: string
  /** The program page's tab. */
  programTab: 'home' | 'tasks' | 'sessions' | 'resources' | 'members'
}

const KEY = 'onboarding-flows:state:v3'

export const fresh = (): State => ({
  signedIn: false,
  name: 'Sofia',
  account: 'adult',
  consent: true,
  intent: null,
  flow: null,
  done: [],
  celebrated: false,
  phase: 'active',
  avatar: null,
  programId: 'core-threadbare',
  cohortName: 'January cohort',
  org: null,
  gameId: 'threadbare',
  gameTab: 'comments',
  collection: 'goty',
  who: 'learn',
  lessonId: 'q1',
  lessonsDone: [],
  lessonSkill: 'All',
  waitlisted: [],
  draft: '',
  composerOpen: false,
  comments: [
    { who: 'BrightFox', avatar: null, text: 'The sheep chase in the mill is so good. How did you make them flock?' },
    { who: 'arizagadd', avatar: null, text: 'Played the whole Void quest twice. The new art is beautiful.' },
  ],
  feed: [
    { who: 'luna_builds', avatar: null, text: 'Hi! I’m Luna. I want to make a game about a cat who runs a bakery.', kind: 'intro' },
    { who: 'mateo.k', avatar: null, text: 'Hey cohort 👋 Mateo here. Platformers forever.', kind: 'intro' },
  ],
  githubConnected: false,
  claimed: null,
  experience: null,
  recDismissed: false,
  portfolioPublished: false,
  wall: null,
  taskStatus: 'not_started',
  xp: 0,
  taskId: 'play-threadbare',
  programTab: 'home',
})

function load(): State {
  try {
    const raw = sessionStorage.getItem(KEY)
    if (raw) return { ...fresh(), ...JSON.parse(raw) }
  } catch {
    // Private windows and blocked storage: start fresh.
  }
  return fresh()
}

let shared: State | null = null

function store(): State {
  if (!shared) {
    shared = reactive(load()) as State
    watch(
      shared,
      (s) => {
        try {
          sessionStorage.setItem(KEY, JSON.stringify(s))
        } catch {
          // Not persisting is fine: the state still lives for this page.
        }
      },
      { deep: true, flush: 'sync' },
    )
  }
  return shared
}

/** Replace the whole state with a named state's preset. */
export function applyPreset(preset: Partial<State>) {
  const st = store()
  Object.assign(st, fresh(), preset)
}

// The app's real frame (`shell: true`) reads who is signed in from the system's `user` option, which is fixed when a
// screen mounts. Signing up behind the wall changes that, so the page reloads (as the app does after its account
// service) or moves to the view the commitment leads to. RESUME marks that reload, so a named state keeps the live
// session instead of applying its preset again.
const RESUME = 'onboarding-flows:resume'
const peekResume = () => {
  try {
    return sessionStorage.getItem(RESUME) === '1'
  } catch {
    return false
  }
}
/** Reload the view on screen and keep the live session in it. */
export function reloadKeepingSession() {
  try {
    sessionStorage.setItem(RESUME, '1')
  } catch {
    // Without storage the reload starts from the view's own state.
  }
  location.reload()
}
/** A view's setup: apply its named state's preset, unless the page just reloaded to keep the session. */
export function usePreset(preset?: Partial<State>) {
  const resumed = peekResume()
  try {
    sessionStorage.removeItem(RESUME)
  } catch {
    // Nothing to clear.
  }
  if (preset && !resumed) applyPreset(preset)
}

/** The person in the app's `User` shape, for the frame's sidebar and top bar. Signed out is `null`. */
export function userFor(s: State) {
  if (!s.signedIn) return null
  const youth = s.account !== 'adult'
  const consentRule = youth && !s.consent ? 'parental_consent_required' : 'allowed'
  return {
    id: 901,
    username: s.name,
    first_name: s.name,
    last_name: '',
    email: 'sofia@example.com',
    roles: [{ id: 2, name: 'Member' }],
    verified: true,
    disabled: false,
    public: !youth || s.consent,
    age_category: youth ? 'digital_youth' : 'adult',
    has_parental_consent: youth && s.consent,
    is_restricted_partner_account: s.account === 'restricted',
    created_at: '2026-12-02T10:00:00Z',
    permissions: { change_username: consentRule, profile_images: consentRule, publish_profile: consentRule },
    auth_methods: ['password'],
    github_user: null,
    memberOfProjects: [],
    leaderForProjects: [],
    institutions: s.org ? [{ id: 31, name: s.org }] : [],
    joinedProjectsCount: s.flow ? 1 : 0,
    certificatesCount: 0,
    metadata: { image_url: s.avatar, interests: [] },
  }
}

/** The one event the home page's Upcoming Events card lists (Loom Lounge, a sample); a new account has no unread notifications. */
const SAMPLE = {
  queries: {
    NOTIFICATIONS_COUNT: { getUnreadNotificationsCount: { unread_notifications_count: 0 } },
    UpcomingEventInstances: {
      upcomingEventInstances: [{ id: 1, title: 'When to stop tweaking and show the world your game', start: '2026-12-04T15:00:00Z', event: { id: 9 } }],
    },
  },
}

/**
 * A view's or named state's system options: the app's frame and who is signed in. A named state passes its preset,
 * so the frame matches it from the first paint; a view without one follows the live session. `user` is a getter
 * because the preview reads the options each time the screen mounts.
 */
export function frame(preset?: Partial<State>) {
  return {
    // The frame is drawn by Screen (Frame.vue): the app's own top bar and footer around a proposed sidebar.
    shell: false,
    sample: SAMPLE,
    get user() {
      return userFor(preset && !peekResume() ? { ...fresh(), ...preset } : load())
    },
  }
}

/** A youth is a learner under 18; a youth without consent is gated at every boundary (M2b). */
export const isGated = (s: State) => s.account === 'youth' && !s.consent

export function useOnboarding() {
  const s = store()

  const items = computed(() => (s.flow ? CHECKLISTS[s.flow] : []))
  const doneCount = computed(() => items.value.filter((i) => s.done.includes(i.id)).length)
  const complete = computed(() => items.value.length > 0 && doneCount.value === items.value.length)
  const next = computed(() => items.value.find((i) => !s.done.includes(i.id)))
  const gated = computed(() => isGated(s))
  const cohortFlow = computed(() => s.flow === 'restricted' || s.flow === 'closed' || s.flow === 'open')

  /**
   * The What's Next slot, a state machine with one true state at a time, in the spec's order of precedence.
   * Signed-in people without entry context keep the intent cards until onboarding actions are done.
   */
  const slot = computed<'guest' | 'choose' | 'checklist' | 'program' | 'vacuum' | 'recommendation'>(() => {
    if (!s.signedIn) return 'guest'
    if (!s.flow) return 'choose'
    if (!complete.value || !s.celebrated) return 'checklist'
    if (s.experience && !s.recDismissed) return 'recommendation'
    if ((cohortFlow.value || s.flow === 'educator' || s.flow === 'contributor') && s.phase === 'active') return 'program'
    return 'vacuum'
  })

  function tick(id: string) {
    if (!s.done.includes(id)) s.done.push(id)
  }

  function startFlow(flow: Flow) {
    s.flow = flow
    s.done = ['account']
    s.celebrated = false
    s.phase = 'active'
  }

  /** Sign the person in after the wall (M1), then run the action that hit it. Returns the view to go back to. */
  function finishSignUp(account: Account, name: string, consent = false): string {
    s.signedIn = true
    s.account = account
    s.name = name
    s.consent = account === 'adult' || consent
    const c = s.wall ?? { kind: 'direct' }
    s.wall = null
    return resume(c)
  }

  function resume(c: Commitment): string {
    switch (c.kind) {
      case 'join':
        s.programId = c.programId
        s.cohortName = c.cohortId === 'feb' ? 'February cohort' : 'January cohort'
        s.org = null
        startFlow('open')
        return 'Cohort'
      case 'code': {
        const code = CODES[c.code]
        s.programId = code.programId
        s.cohortName = code.cohort
        s.org = code.org
        startFlow(code.kind)
        return 'Cohort'
      }
      case 'comment':
        s.gameId = c.gameId
        s.draft = c.draft
        s.composerOpen = true
        s.gameTab = 'comments'
        startFlow('comment')
        return 'Game'
      case 'educator':
        s.programId = c.programId
        startFlow('educator')
        return 'Educator cohort'
      case 'contribute':
        s.gameId = 'threadbare'
        s.gameTab = 'contribute'
        startFlow('contributor')
        return 'Game'
      default:
        s.flow = null
        s.done = []
        return 'Home'
    }
  }

  /** A restricted partner learner is pre-provisioned: the code is the wall and no sign-up form shows. */
  function joinRestricted(code: Code) {
    const c = CODES[code]
    s.signedIn = true
    s.account = 'restricted'
    s.consent = false
    s.name = 'sun-otter-17'
    s.programId = c.programId
    s.cohortName = c.cohort
    s.org = c.org
    startFlow('restricted')
  }

  function reset() {
    applyPreset({})
  }

  return { s, items, doneCount, complete, next, gated, cohortFlow, slot, tick, startFlow, finishSignUp, resume, joinRestricted, reset }
}
