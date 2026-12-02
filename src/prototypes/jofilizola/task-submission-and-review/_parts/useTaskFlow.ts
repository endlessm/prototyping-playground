import { computed, reactive } from 'vue'
import { scenarios, type Attachment, type Entry, type Grade, type Role, type ScenarioName } from './data'

const NOW = 'Just now'

/**
 * The task's state for one learner, seen by either side. Each action appends to one history instead of overwriting a
 * status, so feedback, decisions, grades and XP all keep their record. XP follows the cohort's policy: granted on
 * submission, or held as pending until approval; sending work back or unsubmitting withdraws it either way.
 */
export function useTaskFlow(start: ScenarioName) {
  const s = reactive(scenarios[start]())
  let id = 1000

  const add = (entry: Omit<Entry, 'id' | 'at'>) => s.entries.push({ id: id++, at: NOW, ...entry })
  const xp = (state: 'granted' | 'pending' | 'withdrawn') => {
    if (state === 'withdrawn' && s.xp === 'none') return
    add({ kind: 'xp', by: 'system', xp: state })
    s.xp = state === 'withdrawn' ? 'none' : state
  }

  const submissions = computed(() => s.entries.filter((e) => e.kind === 'submission'))
  const latest = computed(() => submissions.value.at(-1))
  const unread = computed(() => s.entries.filter((e) => e.unread).length)
  /** Unsubmitting is allowed until a facilitator has acted on the submission. */
  const canUnsubmit = computed(() => {
    if (s.status !== 'in_review' || !latest.value) return false
    const after = s.entries.slice(s.entries.indexOf(latest.value) + 1)
    return !after.some((e) => e.by === 'facilitator')
  })

  return {
    s,
    submissions,
    latest,
    unread,
    canUnsubmit,
    markRead: () => s.entries.forEach((e) => (e.unread = false)),

    shareWip(text: string, attachments?: Attachment[]) {
      add({ kind: 'wip', by: 'learner', text, attachments })
      if (s.status === 'not_started' || s.status === 'changes_requested') s.status = 'in_progress'
    },
    askHelp(text: string, attachments?: Attachment[]) {
      add({ kind: 'help', by: 'learner', text, attachments })
      s.helpOpen = true
      if (s.status === 'not_started') s.status = 'in_progress'
    },
    submit(text: string, attachments?: Attachment[]) {
      add({ kind: 'submission', by: 'learner', text, attachments, version: submissions.value.length + 1 })
      s.status = 'in_review'
      xp(s.policy === 'on_submission' ? 'granted' : 'pending')
    },
    unsubmit() {
      add({ kind: 'unsubmit', by: 'learner' })
      s.status = 'in_progress'
      xp('withdrawn')
    },
    comment(by: Role, text: string, attachments?: Attachment[]) {
      add({ kind: 'comment', by, text, attachments })
      if (by === 'facilitator') s.helpOpen = false
    },
    requestChanges(text: string) {
      add({ kind: 'changes', by: 'facilitator', text })
      s.status = 'changes_requested'
      s.helpOpen = false
      xp('withdrawn')
    },
    approve(text?: string) {
      add({ kind: 'approved', by: 'facilitator', text })
      s.status = 'approved'
      s.helpOpen = false
      if (s.xp !== 'granted') xp('granted')
    },
    /** Posts the approved work to the Threadbare community. Waits on parental consent for a digital youth. */
    share() {
      if (s.consent === 'granted') s.shared = true
    },
    requestConsent() {
      s.consent = 'pending'
    },
    /** Stands in for the trusted adult finishing k-ID's approval. */
    grantConsent() {
      s.consent = 'granted'
    },
    setGrade(grade: Grade, note?: string) {
      if (grade === s.grade) return
      add({ kind: 'grade', by: 'facilitator', grade, previousGrade: s.grade, version: latest.value?.version, text: note || undefined })
      s.grade = grade
    },
  }
}

export type TaskFlow = ReturnType<typeof useTaskFlow>
