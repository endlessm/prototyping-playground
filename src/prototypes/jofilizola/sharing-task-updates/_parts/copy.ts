// Every string in this prototype, in English and Spanish. It merges two proposals from the doc "Copy and
// translations review" (English review tab): posting task updates on the group's feed, and sending work back
// (What matters most, "Sending work back is hidden"; Tasks and feedback, "One set of status labels" and "Terms for
// tasks and feedback"), 9 December 2026. The form's two buttons, Share progress and Submit for completion, are new.
// Copy rules from the doc: people who act are named by username (Words for people), the cohort is "cohort" and
// "cohorte" (Object names), the feed is "feed", feedback stays "feedback" in Spanish, and Submitted for completion is
// "Enviada como completada" (Spanish tab). The Spanish for send back has no settled word yet: Devolver / Devuelta
// are drafts.
import programArt from './art/core-threadbare.jpg'

export type Lang = 'en' | 'es'
type Text = Record<Lang, string>

export const SAMPLE = {
  program: 'Core: Threadbare',
  programImage: programArt,
  group: 'Rivera 2027',
  // People are named by username, never by their full name (doc: Words for people; Notifications, The pattern).
  learner: 'lucia.ferreira',
  learnerFirst: 'lucia.ferreira',
  facilitator: 'rosa.mendez',
  // Task titles aren't translated today (studio#82), so the task keeps its English name in both languages.
  task: 'Redesign the placeholder tilemap',
  file: 'tilemap-forest-v2.png',
}
const G = SAMPLE.group
const F = SAMPLE.facilitator
const L = SAMPLE.learner
const LF = SAMPLE.learnerFirst
const TASK = SAMPLE.task

/** The task's status, the same labels for learners and facilitators (doc: "One set of status labels"). */
export type Status = 'inprogress' | 'inreview' | 'sentback' | 'complete'
export const STATUS: Record<Status, Text> = {
  inprogress: { en: 'In progress', es: 'En progreso' },
  inreview: { en: 'Submitted for completion', es: 'Enviada como completada' },
  sentback: { en: 'Sent back', es: 'Devuelta' },
  complete: { en: 'Completed', es: 'Completada' },
}
// The badge for feedback that didn't change the status.
export const NEW_FEEDBACK: Text = { en: 'New feedback', es: 'Nuevo feedback' }

// History events: what happened, not the status (doc: "The history shows events, not statuses").
export const EVENT = {
  progress: { en: 'Shared progress', es: 'Avance compartido' },
  final: { en: 'Submitted for completion', es: 'Enviada como completada' },
  feedback: { en: 'Feedback sent', es: 'Feedback enviado' },
  sentback: { en: 'Sent back', es: 'Devuelta' },
  approved: { en: 'Approved', es: 'Aprobada' },
} satisfies Record<string, Text>

export const T = {
  // Task panel and program page
  overview: { en: 'Overview', es: 'Resumen' },
  updates: { en: 'Updates', es: 'Actualizaciones' },
  addUpdate: { en: 'Add an update', es: 'Agregar una actualización' },
  taskIn: { en: `Task in ${SAMPLE.program}`, es: `Tarea de ${SAMPLE.program}` },
  learnerIn: { en: `${G} · ${SAMPLE.program}`, es: `${G} · ${SAMPLE.program}` },
  due: { en: 'Due Dec 19, 2026', es: 'Vence el 19 de dic. de 2026' },
  taskMenu: { en: 'Task options', es: 'Opciones de la tarea' },
  // Replaces Abandon Task (doc: Strings to rewrite, learners, abandon_task). The Spanish is drafted here.
  stopTask: { en: 'Stop this task', es: 'Dejar esta tarea' },
  tasks: { en: 'Your tasks', es: 'Tus tareas' },
  brief: {
    en: 'Swap the grey placeholder tiles in the first level for a tile set of your own, and add a screenshot of the finished tilemap.',
    es: 'Cambia los tiles grises provisionales del primer nivel por tu propio set y sube una captura del tilemap terminado.',
  },
  you: { en: 'You', es: 'Tú' },
  newBadge: { en: 'New', es: 'Nuevo' },

  // The update form
  yourUpdate: { en: 'Your update', es: 'Tu actualización' },
  placeholder: { en: 'Describe what you did, or what you need help with.', es: 'Cuenta qué hiciste o con qué necesitas ayuda.' },
  filesHint: { en: 'Add a file or paste a link to your work.', es: 'Agrega un archivo o pega un enlace a tu trabajo.' },
  addFile: { en: 'Add file', es: 'Agregar archivo' },
  removeFile: { en: 'Remove file', es: 'Quitar archivo' },
  howToSend: {
    en: 'Share your progress to get feedback. When the task is done, submit it for completion.',
    es: 'Comparte tu avance para recibir feedback. Cuando termines la tarea, envíala como completada.',
  },
  shareProgress: { en: 'Share progress', es: 'Compartir avance' },
  submit: { en: 'Submit for completion', es: 'Enviar como completada' },
  cancel: { en: 'Cancel', es: 'Cancelar' },
  // Toasts, from the doc (progress_uploaded, your_update_has_been_sent and the line after it).
  progressShared: { en: 'Update sent.', es: 'Actualización enviada.' },
  submitted: { en: 'You submitted your task!', es: '¡Enviaste tu tarea!' },
  submittedNext: {
    en: 'Next, someone will review it. You’ll get a notification when it’s approved or when there’s feedback for you.',
    es: 'Ahora alguien la va a revisar. Te llegará una notificación cuando la aprueben o cuando haya feedback para ti.',
  },
  postedToo: { en: `Posted on ${G}’s feed too.`, es: `También se publicó en el feed de ${G}.` },
  writeSomething: { en: 'Write your update.', es: 'Escribe tu actualización.' },

  // Posting on the feed: one checkbox, off until the learner turns it on, so nothing is posted without asking.
  postToFeed: { en: `Also post it on ${G}’s feed`, es: `Publicarla también en el feed de ${G}` },
  postHint: {
    en: 'Your cohort can see it, react and comment. Your facilitators see it either way.',
    es: 'Tu cohorte puede verla, reaccionar y comentar. Tus personas facilitadoras la ven de todos modos.',
  },

  // The Updates tab: a list of updates, then one update's details (as today: Task/Tabs/ProgressTab.vue and
  // ProgressITem.vue). The column heads are today's keys type, your_notes and status.
  typeCol: { en: 'Type', es: 'Tipo' },
  yourNotesCol: { en: 'Your notes', es: 'Tus notas' },
  notesCol: { en: 'Notes', es: 'Notas' },
  statusCol: { en: 'Status', es: 'Estado' },
  backToUpdates: { en: 'Back to updates', es: 'Volver a las actualizaciones' },
  openUpdate: { en: 'Open this update', es: 'Abrir esta actualización' },
  files: { en: (n: number) => (n === 1 ? '1 file' : `${n} files`), es: (n: number) => (n === 1 ? '1 archivo' : `${n} archivos`) },
  onFeedShort: { en: 'On the feed', es: 'En el feed' },

  // An update in the history
  onFeed: { en: `Posted on ${G}’s feed`, es: `Publicada en el feed de ${G}` },
  onlyFacilitators: { en: 'Only facilitators', es: 'Solo personas facilitadoras' },
  removeFromFeed: { en: 'Remove from the feed', es: 'Quitar del feed' },
  postOnFeed: { en: 'Post on the feed', es: 'Publicar en el feed' },
  reactions: {
    en: (n: number) => (n === 1 ? 'Its reaction stays hidden while it’s off the feed.' : `Its ${n} reactions stay hidden while it’s off the feed.`),
    es: (n: number) => (n === 1 ? 'Su reacción queda oculta mientras no esté en el feed.' : `Sus ${n} reacciones quedan ocultas mientras no esté en el feed.`),
  },

  // What the learner sees after a facilitator answers
  sentBackTitle: { en: `${F} sent back your task`, es: `${F} devolvió tu tarea` },
  sentBackBody: {
    en: 'Read the feedback, update your work and submit the task again.',
    es: 'Lee el feedback, actualiza tu trabajo y vuelve a enviar la tarea.',
  },
  submitAgain: { en: 'Submit again', es: 'Volver a enviar' },
  feedbackTitle: { en: `${F} gave feedback on your task`, es: `${F} te dio feedback sobre tu tarea` },
  approvedTitle: { en: `${F} approved your task`, es: `${F} aprobó tu tarea` },

  // The facilitator's review
  toReview: { en: 'To review', es: 'Por revisar' },
  yourFeedback: { en: 'Your feedback', es: 'Tu feedback' },
  feedbackPlaceholder: { en: 'Say what works and what to change next.', es: 'Cuenta qué funciona y qué cambiar después.' },
  sendFeedback: { en: 'Send feedback', es: 'Enviar feedback' },
  sendBack: { en: 'Send back', es: 'Devolver' },
  approve: { en: 'Approve', es: 'Aprobar' },
  feedbackHint: { en: `Work in progress: ${LF} gets your feedback and keeps working.`, es: `Trabajo en progreso: ${LF} recibe tu feedback y sigue trabajando.` },
  decideHint: {
    en: `Submitted for completion: approve it, or send it back with feedback for ${LF} to change and submit again.`,
    es: `Enviada como completada: apruébala o devuélvela con feedback para que ${LF} haga cambios y la vuelva a enviar.`,
  },
  // The feedback field's hint on a submission (doc: Strings to rewrite, reviewers, feedback hint).
  feedbackFieldHint: { en: 'Optional when you approve. Needed when you send the work back.', es: 'Opcional si apruebas. Obligatorio si devuelves el trabajo.' },
  // The empty-field error, the same for Send feedback and Send back (doc: Feedback can't be empty).
  writeFeedback: { en: 'Write your feedback before you send it.', es: 'Escribe tu feedback antes de enviarlo.' },
  writeFirst: { en: 'Write your feedback before you send it.', es: 'Escribe tu feedback antes de enviarlo.' },
  feedbackSentToast: { en: 'Feedback sent.', es: 'Feedback enviado.' },
  sentBackToast: { en: 'Sent back with your feedback.', es: 'Devuelta con tu feedback.' },
  approvedToast: { en: 'Task approved.', es: 'Tarea aprobada.' },
  waiting: { en: `Waiting for ${LF} to submit again.`, es: `Esperando a que ${LF} vuelva a enviar la tarea.` },
  // To the learner, from the doc (feedback_for_your_update); to the facilitator, drafted here.
  feedbackOnYours: { en: 'Feedback on your update', es: 'Feedback sobre tu actualización' },
  feedbackOn: { en: 'Feedback on this update', es: 'Feedback sobre esta actualización' },
  // The review panel's title names whose work it is (doc: learner in review modal).
  reviewTitle: { en: `${L}: ${TASK}`, es: `${L}: ${TASK}` },

  // The feed
  feedTitle: { en: `${G} feed`, es: `Feed de ${G}` },
  taskUpdate: { en: `Task update: ${TASK}`, es: `Actualización de tarea: ${TASK}` },
  postMenu: { en: 'Post options', es: 'Opciones de la publicación' },
  goToTask: { en: 'Open the task', es: 'Abrir la tarea' },
  removedTitle: { en: 'Removed from the feed', es: 'Se quitó del feed' },
  removedBody: {
    en: 'Your update is still in your task, where your facilitators see it. You can post it again from there.',
    es: 'Tu actualización sigue en tu tarea, donde la ven tus personas facilitadoras. Puedes volver a publicarla desde ahí.',
  },

  // Notifications
  inApp: { en: 'In the Workshop', es: 'En el Workshop' },
  email: { en: 'Email', es: 'Correo' },
  notifications: { en: 'Notifications', es: 'Notificaciones' },
  from: { en: 'From', es: 'De' },
  subject: { en: 'Subject', es: 'Asunto' },
  viewFeedback: { en: 'View feedback', es: 'Ver feedback' },
} satisfies Record<string, Text | Record<Lang, (n: number) => string>>

// The email's first line.
export const GREET = { en: `Hi ${LF},`, es: `Hola, ${LF}:` }

// The notification: one event line is both the in-app title and the email subject (doc: Notifications).
export const NOTIFY = {
  sentback: {
    title: { en: `${F} sent back your task`, es: `${F} devolvió tu tarea` },
    body: {
      en: `${F} sent back your task “${TASK}” with feedback. Read it, update your work and submit the task again.`,
      es: `${F} devolvió tu tarea “${TASK}” con feedback. Léelo, actualiza tu trabajo y vuelve a enviar la tarea.`,
    },
  },
  feedback: {
    title: { en: `${F} gave feedback on your task`, es: `${F} te dio feedback sobre tu tarea` },
    // Drafted here: the doc gives only the event line for this one.
    body: {
      en: `${F} gave feedback on your task “${TASK}”. Read it on your task.`,
      es: `${F} te dio feedback sobre tu tarea “${TASK}”. Léelo en tu tarea.`,
    },
  },
  // The second line in the app: task · program.
  where: `${TASK} · ${SAMPLE.program}`,
}

// Sample messages on the task: the learner's updates and the facilitator's answers.
export const MSG = {
  earlier: {
    en: 'The water tiles flicker at the edges. I tried changing the tile size, but it didn’t help.',
    es: 'Los tiles de agua parpadean en los bordes. Probé cambiar el tamaño de los tiles, pero no sirvió.',
  },
  earlierReply: {
    en: 'Check that every water tile uses the same size as the TileSet. One that’s a pixel off makes the edges flicker.',
    es: 'Revisa que todos los tiles de agua tengan el mismo tamaño que el TileSet. Si uno está corrido un píxel, los bordes parpadean.',
  },
  progress: {
    en: 'The trees on the top layer cover the player when they walk behind them. How do I fix the layer order?',
    es: 'Los árboles de la capa de arriba tapan al personaje cuando camina detrás. ¿Cómo arreglo el orden de las capas?',
  },
  progressReply: {
    en: 'Put the treetops on a layer above the player and the trunks on a layer below. Then the player walks behind the leaves.',
    es: 'Pon las copas de los árboles en una capa sobre el personaje y los troncos en una capa debajo. Así el personaje pasa por detrás de las hojas.',
  },
  final: {
    en: 'I swapped the grey placeholder tiles for a forest set: grass, dirt paths and two kinds of trees. The tilemap now matches the sketch from session 2.',
    es: 'Cambié los tiles grises provisionales por un set de bosque: pasto, caminos de tierra y dos tipos de árboles. El tilemap ya coincide con el boceto de la sesión 2.',
  },
  sendBack: {
    en: 'The grass and paths look great! The right side of the map still has grey placeholder tiles. Swap those, add a new screenshot and submit again.',
    es: '¡El pasto y los caminos se ven muy bien! El lado derecho del mapa todavía tiene tiles grises provisionales. Cámbialos, sube una captura nueva y vuelve a enviar.',
  },
} satisfies Record<string, Text>
export type MsgKey = keyof typeof MSG

/** A day in December 2026; the 9th is today. */
export const dayLabel = (d: number, lang: Lang) => (d === 9 ? (lang === 'es' ? 'Hoy' : 'Today') : lang === 'es' ? `${d} de dic.` : `Dec ${d}`)
