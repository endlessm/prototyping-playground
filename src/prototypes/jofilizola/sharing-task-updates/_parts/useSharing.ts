// One task for the whole prototype, kept in sessionStorage so what happens in one view shows in the others: the
// learner sends an update, the facilitator answers it, the learner sees the answer; removing a post in the feed
// changes the task's history. A named state passes a preset, which starts the prototype over from it.
//
// An update is work in progress (Share progress) or a final submission (Submit for completion). A facilitator
// answers work in progress with feedback, which leaves the status alone. A final submission is approved or sent back
// with feedback.
import { reactive, watch, type Ref } from 'vue'
import type { MsgKey, Status } from './copy'

export type Kind = 'progress' | 'final'
export type Reply = { id: number; kind: 'feedback' | 'sentback' | 'approved'; day: number; msg?: MsgKey; text?: string; unread?: boolean }
export type Update = {
  id: number
  kind: Kind
  day: number
  msg?: MsgKey
  text?: string
  file: boolean
  posted: boolean
  reactions: number
  replies: Reply[]
}
export type State = { status: Status; updates: Update[]; lang: 'en' | 'es' }

const KEY = 'sharing-task-updates-v2'

// Work in progress from a week ago, answered with feedback and kept between the learner and their facilitators.
export const EARLIER: Update = {
  id: 1,
  kind: 'progress',
  day: 3,
  msg: 'earlier',
  file: false,
  posted: false,
  reactions: 0,
  replies: [{ id: 11, kind: 'feedback', day: 3, msg: 'earlierReply' }],
}
// A final submission posted on the feed, which the group reacted to.
export const POSTED: Update = { id: 2, kind: 'final', day: 8, msg: 'final', file: true, posted: true, reactions: 4, replies: [] }
// Work in progress with a question, waiting for feedback.
export const PROGRESS: Update = { id: 3, kind: 'progress', day: 8, msg: 'progress', file: false, posted: false, reactions: 0, replies: [] }

const fresh = (): State => ({ status: 'inprogress', updates: [EARLIER], lang: 'en' })

function load(): State {
  try {
    const raw = sessionStorage.getItem(KEY)
    if (raw) return { ...fresh(), ...JSON.parse(raw) }
  } catch {
    // No storage in this document: start fresh.
  }
  return fresh()
}

let store: State | null = null

/** The shared state. */
export function useSharing() {
  if (!store) {
    store = reactive(load())
    watch(store, (s) => sessionStorage.setItem(KEY, JSON.stringify(s)), { deep: true })
  }
  return store
}

/**
 * A view's setup. A named state passes a preset, which starts the prototype over from it in the state's language.
 * A link to the bare view keeps the live state, and its language: links don't carry the locale.
 */
export function useView(preset: Partial<State> | undefined, locale: Ref<string>) {
  const s = useSharing()
  if (preset) Object.assign(s, fresh(), JSON.parse(JSON.stringify(preset)), { lang: locale.value === 'es' ? 'es' : 'en' })
  else if (s.lang !== locale.value) locale.value = s.lang
  return s
}

const nextId = (s: State) => Math.max(0, ...s.updates.flatMap((u) => [u.id, ...u.replies.map((r) => r.id)])) + 1

/** The learner sends an update. Sending marks the feedback they've seen as read. */
export function addUpdate(s: State, u: Pick<Update, 'kind' | 'text' | 'file' | 'posted'>) {
  markRead(s)
  s.updates.push({ ...u, id: nextId(s), day: 9, reactions: 0, replies: [] })
  s.status = u.kind === 'final' ? 'inreview' : 'inprogress'
}

/** The facilitator answers the newest update. Sending back and approving change the status; feedback doesn't. */
export function answer(s: State, kind: Reply['kind'], text: string) {
  const u = s.updates.at(-1)
  if (!u) return
  u.replies.push({ id: nextId(s), kind, day: 9, text: text || undefined, unread: true })
  if (kind === 'sentback') s.status = 'sentback'
  if (kind === 'approved') s.status = 'complete'
}

export function markRead(s: State) {
  s.updates.forEach((u) => u.replies.forEach((r) => (r.unread = false)))
}

export const hasUnread = (s: State) => s.updates.some((u) => u.replies.some((r) => r.unread))

/**
 * What the list's Status column shows for one update, like today's list: work in progress is In progress, or New
 * feedback while its feedback is unread; a submission is Submitted for completion until it's sent back or approved.
 */
export function updateStatus(u: Update): Status | 'newfeedback' {
  const last = u.replies.at(-1)
  if (u.kind === 'progress') return u.replies.some((r) => r.unread) ? 'newfeedback' : 'inprogress'
  if (last?.kind === 'sentback') return 'sentback'
  if (last?.kind === 'approved') return 'complete'
  return 'inreview'
}
