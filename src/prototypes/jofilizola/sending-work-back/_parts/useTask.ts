// One learner's task, seen by either side, shaped as the platform keeps it: a list of updates (work in progress, a
// submission or a help request), each with the reviewer's feedback on it. Sending back is feedback on a submission that also changes
// the status. XP follows today's rule: granted on submit, removed when the work is sent back (an open question, see
// the notes). In "today" mode the reviewer's Feedback does what prod's does: it puts a submission back in progress
// and removes the XP, and nothing says so.
import { reactive } from 'vue'
import { SAMPLE, type Status } from './copy'

export type Mode = 'proposed' | 'today'
export type MsgKey = 'help' | 'helpReply' | 'progress' | 'submit' | 'sendBack' | 'feedback' | 'resubmit'

/** What the reviewer wrote on an update, and what it did. */
export type Reply = { id: number; kind: 'feedback' | 'sentback' | 'approved'; day: number; msg?: MsgKey; text?: string; unread?: boolean }
export type Update = {
  id: number
  kind: 'progress' | 'submit' | 'help'
  day: number
  msg?: MsgKey
  text?: string
  file?: boolean
  replies: Reply[]
  /** XP changes this update caused: +50 on submit, −50 when sent back. */
  xp: number[]
}
export type Scenario = 'progress' | 'progressFeedback' | 'submitted' | 'help' | 'sentback' | 'feedback' | 'today'
export type TaskState = { status: Status; mode: Mode; xp: boolean; updates: Update[] }

const XP = SAMPLE.xp

const helpUpdate = (day: number, replies: Reply[] = []): Update => ({ id: 1, kind: 'help', day, msg: 'help', replies, xp: [] })
const EARLIER_HELP = () => helpUpdate(6, [{ id: 11, kind: 'feedback', day: 6, msg: 'helpReply' }])
// Work in progress, shared for feedback (Share progress, as in Sharing Task Updates). It never changes the status.
const progressUpdate = (day: number, replies: Reply[] = []): Update => ({ id: 3, kind: 'progress', day, msg: 'progress', file: true, replies, xp: [] })
const SUBMISSION = (replies: Reply[] = [], xp: number[] = [XP]): Update => ({ id: 2, kind: 'submit', day: 1, msg: 'submit', file: true, replies, xp })

const SCENARIOS: Record<Scenario, () => TaskState> = {
  // Work in progress waiting for feedback: nothing to approve or send back.
  progress: () => ({ status: 'inprogress', mode: 'proposed', xp: false, updates: [EARLIER_HELP(), progressUpdate(0)] }),
  // The facilitator gave feedback on the work in progress: no change of status, so the learner sees New feedback.
  progressFeedback: () => ({
    status: 'inprogress',
    mode: 'proposed',
    xp: false,
    updates: [EARLIER_HELP(), progressUpdate(1, [{ id: 31, kind: 'feedback', day: 0, msg: 'feedback', unread: true }])],
  }),
  // A submission waiting for review.
  submitted: () => ({ status: 'inreview', mode: 'proposed', xp: true, updates: [EARLIER_HELP(), SUBMISSION()] }),
  // A help request: there's nothing to approve or send back, only feedback to give.
  help: () => ({ status: 'needhelp', mode: 'proposed', xp: false, updates: [helpUpdate(0)] }),
  // The reviewer sent the submission back with feedback.
  sentback: () => ({
    status: 'sentback',
    mode: 'proposed',
    xp: false,
    updates: [EARLIER_HELP(), SUBMISSION([{ id: 21, kind: 'sentback', day: 0, msg: 'sendBack', unread: true }], [XP, -XP])],
  }),
  // Feedback on a help request: no change of status.
  feedback: () => ({
    status: 'needhelp',
    mode: 'proposed',
    xp: false,
    updates: [helpUpdate(1, [{ id: 11, kind: 'feedback', day: 0, msg: 'feedback', unread: true }])],
  }),
  // Today's app: the submission was answered with Feedback, which put it back in progress and removed the XP.
  today: () => ({
    status: 'inprogress',
    mode: 'today',
    xp: false,
    updates: [EARLIER_HELP(), SUBMISSION([{ id: 21, kind: 'feedback', day: 0, msg: 'sendBack', unread: true }], [])],
  }),
}

export function useTask(scenario: Scenario, mode?: Mode) {
  const s = reactive({ ...SCENARIOS[scenario](), ...(mode ? { mode } : {}) }) as TaskState
  let id = 100
  const latest = () => s.updates.at(-1)!
  const reply = (u: Update, kind: Reply['kind'], text: string) => u.replies.push({ id: id++, kind, day: 0, text: text || undefined })

  return {
    s,
    latest,
    sendBack(text: string) {
      const u = latest()
      reply(u, 'sentback', text)
      s.status = 'sentback'
      if (s.xp) {
        s.xp = false
        u.xp.push(-XP)
      }
    },
    sendFeedback(text: string) {
      const u = latest()
      reply(u, 'feedback', text)
      // Today the reviewer's Feedback also sends a submission back, silently: the XP goes and nothing records it.
      if (s.mode === 'today' && s.status === 'inreview') {
        s.status = 'inprogress'
        s.xp = false
      }
    },
    approve(text: string) {
      reply(latest(), 'approved', text)
      s.status = 'complete'
    },
    addUpdate(kind: Update['kind'], text: string, file: boolean) {
      const submitting = kind === 'submit'
      s.updates.push({ id: id++, kind, day: 0, text, file, replies: [], xp: submitting && !s.xp ? [XP] : [] })
      // Sharing progress keeps the task in progress, or Sent back while the learner works on the changes.
      if (submitting) s.status = 'inreview'
      else if (kind === 'help') s.status = 'needhelp'
      else if (s.status !== 'sentback') s.status = 'inprogress'
      if (submitting) s.xp = true
    },
    markRead() {
      s.updates.forEach((u) => u.replies.forEach((r) => (r.unread = false)))
    },
  }
}

export type TaskFlow = ReturnType<typeof useTask>
