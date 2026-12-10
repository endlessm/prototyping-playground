// Prototype notes, shown in the flask button's popover. Not part of the design.
export type ViewKey = 'review' | 'learner' | 'notify'
export type Role = 'learner' | 'facilitator'

// Each role has a colour of its own, used only by the Overview, never by the design (as in Sharing Task Updates).
// White on violet-700 and teal-700, violet-800 on violet-100 and teal-800 on teal-100 are all above WCAG AA.
export const ROLE: Record<Role, { label: string; who: string; icon: string; button: string; chip: string; ring: string; text: string }> = {
  learner: {
    label: 'Learner',
    who: 'lucia.ferreira, a learner in the Rivera 2027 cohort, who sends updates on a task.',
    icon: 'i-lucide-graduation-cap',
    button: 'bg-violet-700 text-white',
    chip: 'bg-violet-100 text-violet-800',
    ring: 'ring-violet-300',
    text: 'text-violet-800',
  },
  facilitator: {
    label: 'Facilitator',
    who: 'rosa.mendez, a facilitator of the Rivera 2027 cohort, who reviews its learners’ tasks.',
    icon: 'i-lucide-clipboard-check',
    button: 'bg-teal-700 text-white',
    chip: 'bg-teal-100 text-teal-800',
    ring: 'ring-teal-300',
    text: 'text-teal-800',
  },
}
export const DOC = 'https://claude.ai/artifact/NkQtxRB4y7qY7JW1YA4gDY'

// What prod does today (8 December 2026).
export const TODAY: Record<ViewKey, string> = {
  review:
    'The leader opens the same side panel (TaskProgressModal): a Progress tab lists updates, one update opens its details, and FeedBack/Approval opens a form with Back, Feedback and Approve. Here the reply box sits on the update instead, so the Today state shows only Feedback and Approve. Feedback (key feedback: Feedback / Comentarios) puts a submission back in progress and removes the XP the learner got on submit. Its toast says Feedback Sent / Comentario agregado. An empty field shows “Feedback can’t be empty”, hardcoded in English.',
  learner:
    'The learner sees a Feedback chip (task_status_List.feedback: Feedback / Comentarios) and a New feedback notice. Nothing says the work went back or that the XP was removed; the task page only says Rewards. The Today state here approximates that look. The update form offers only Submit for completion or Ask for help, so there’s no way to share work in progress.',
  notify:
    'Every piece of feedback sends the same notification, sent back or not. In the app: “New feedback to your task update” and “New feedback for task "…"”. Email subject: “New feedback added for task …!”; body “It seems that the task you are working on has new feedback…”; button Go To Task.',
}

export const KEYS =
  'Splits the key feedback in two: Send back (on a submission) and Send feedback (everything else). The toast splits too: Sent back with your feedback. / Feedback sent. (today feedback_added). Other strings follow the doc’s Strings to rewrite: the feedback hint, type_your_feedback, the empty-feedback error, Task approved., {name}: {task} on the review panel, Feedback on your update, the submit milestone and the XP hint.'

export const OPEN = [
  'Give feedback or Send feedback? The doc’s terms table makes Give feedback (Dar feedback) the reviewer’s button; its reviewer strings make Send feedback the button on anything but a submission. Here the reply box sits on the update, so there is no button that opens a form, and the send button says Send feedback (Enviar feedback).',
  'Spanish has no settled word for send back. Drafted here: Devolver (button), Devuelta (status and history), “{name} devolvió tu tarea” (notification). Other options: Pedir cambios / Cambios pedidos, Regresar.',
  'XP: today it’s granted on submit and removed when the work is sent back, and the learner now sees both. Whether sending back should remove XP, and whether it comes back on the next submit, is open. So is the rest of the XP timing (on submit or on approval; see Task Submission and Review).',
  'Does feedback on a help request close it? Here the status stays Help requested and the learner sees New feedback.',
  'Must the reviewer write feedback to send work back? Here yes, since the notification and email promise feedback.',
  'Team tasks: who gets the sent-back notification? Not covered.',
  'The sent-back notification needs a type and an icon of its own. Here the tile shows the app’s fallback icon.',
]

export const DRAFTED =
  'Not in the doc, drafted here: Share progress and the work-in-progress hint (both from Sharing Task Updates), the reviewer’s field label, the hint on feedback-only updates, the XP sentence after the send-back hint, the learner’s banner and XP lines, the feedback-only email body, and the Spanish for the new strings and for the statuses other than Sent back and Submitted for completion (Enviada como completada, as the Spanish tab says).'
