// The prototype's notes, shared by the flask button on each screen and the Overview: who each screen is for, what
// the platform does today and what's still open. Not part of the design.

export type ViewKey = 'learner' | 'review' | 'notify' | 'feed'
export type Role = 'learner' | 'facilitator'

/** Whose screen each view shows. */
export const ROLE_OF: Record<ViewKey, Role> = { learner: 'learner', review: 'facilitator', notify: 'learner', feed: 'learner' }

// Each role has a colour of its own, used only by the prototype's controls and the Overview, never by the design.
// Violet and teal stay clear of the app's orange and of the status colours. White on violet-700 and on teal-700 is
// above WCAG AA, and so is violet-800 on violet-100 and teal-800 on teal-100.
export const ROLE: Record<Role, { label: string; who: string; icon: string; button: string; chip: string; ring: string; text: string }> = {
  learner: {
    label: 'Learner view',
    who: 'This is lucia.ferreira’s screen: a learner in the Rivera 2027 cohort, who sends updates on a task.',
    icon: 'i-lucide-graduation-cap',
    button: 'bg-violet-700 text-white hover:bg-violet-800 active:bg-violet-800 focus-visible:outline-violet-700',
    chip: 'bg-violet-100 text-violet-800',
    ring: 'ring-violet-300',
    text: 'text-violet-800',
  },
  facilitator: {
    label: 'Facilitator view',
    who: 'This is rosa.mendez’s screen: a facilitator of the Rivera 2027 cohort, who reviews its learners’ tasks.',
    icon: 'i-lucide-clipboard-check',
    button: 'bg-teal-700 text-white hover:bg-teal-800 active:bg-teal-800 focus-visible:outline-teal-700',
    chip: 'bg-teal-100 text-teal-800',
    ring: 'ring-teal-300',
    text: 'text-teal-800',
  },
}

// What the platform does today (8 and 9 December 2026).
export const TODAY: Record<ViewKey, string> = {
  learner:
    'The form asks “What do you want to do?”: Submit for completion or Ask for help. There’s no way to share work in progress. Every update, help requests included, is posted on the cohort’s feed as “Assignment Update: {task}”, with its files, and the form never says so. When work is sent back the learner sees a Feedback chip (Comentarios) and a New feedback notice; nothing says the work went back or that the XP was removed.',
  review:
    'The leader opens the same side panel (TaskProgressModal): a Progress tab lists updates, one update opens its details, and FeedBack/Approval opens a form with Back, Feedback and Approve. Feedback (Comentarios) on a submission puts it back in progress and removes the XP the learner got on submit, without saying so. An empty field shows “Feedback can’t be empty”, hardcoded in English.',
  notify:
    'Every piece of feedback sends the same notification, sent back or not: “New feedback to your task update” and “New feedback for task "…"”. Email subject: “New feedback added for task …!”; button Go To Task.',
  feed: 'Every update is posted on the cohort’s feed as “Assignment Update: {task}”, with its files. The learner can’t remove it. The cohort feed is open to restricted accounts too (Task.resolvers.ts, skipRestrictedPartnerCheck).',
}
export const OPEN = [
  'Asking for help is now part of Share progress: a work-in-progress update can carry a question. Is a separate help request still needed?',
  'XP: today it’s granted on submit and removed when the work is sent back. Does sharing progress give XP? Does XP come on submit or on approval?',
  'Spanish has no settled word for send back. Drafted here: Devolver (button), Devuelta (status and history), “{name} devolvió tu tarea” (notification). Other options: Pedir cambios / Cambios pedidos, Regresar.',
  'Must the facilitator write feedback to send work back? Here yes, since the notification and email promise feedback.',
  'Can a learner take back a submission before it’s reviewed?',
  'What happens to reactions and comments when a post leaves the feed: hidden, or deleted?',
  'Game tasks post on the game’s feed, where leaders and members see them. Same question, worded for the game?',
  'Team tasks: who gets the sent-back notification? The sent-back notification also needs a type and an icon of its own.',
]
export const DRAFTED =
  'Not in the doc, drafted here: Share progress, the line above the buttons, the toasts, the facilitator’s hints, field label and placeholder, “Task approved.”, the learner’s banners, the feedback-only email body, the reviewer’s panel subtitle, and the Spanish for Share progress, Dejar esta tarea and the field hint.'
export const DOC = 'https://claude.ai/artifact/NkQtxRB4y7qY7JW1YA4gDY'
