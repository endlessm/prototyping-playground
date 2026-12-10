// Every string in this prototype, in English and Spanish. The send-back strings are the fix proposed in the doc
// "Copy and translations review" (English review tab: What matters most, "Sending work back is hidden"; Tasks and
// feedback, "One set of status labels" and "Terms for tasks and feedback"), 9 December 2026. The Spanish for send
// back has no settled word yet: Devolver / Devuelta are drafts. TODAY holds what prod says (8 December 2026).
import programArt from './art/core-threadbare.jpg'

export type Lang = 'en' | 'es'
type Text = Record<Lang, string>

export const SAMPLE = {
  program: 'Core: Threadbare',
  programImage: programArt,
  group: 'Rivera 2027',
  learnerFirst: 'Lucía',
  learner: 'Lucía Ferreira',
  facilitator: 'Rosa Méndez',
  // Task titles aren't translated today (studio#82), so the task keeps its English name in both languages.
  task: 'Redesign the placeholder tilemap',
  file: 'tilemap-forest-v2.png',
  xp: 50,
}
const L = SAMPLE.learner
const LF = SAMPLE.learnerFirst
const F = SAMPLE.facilitator
const TASK = SAMPLE.task
const XP = SAMPLE.xp

/** Status ids as the app has them, plus the new one. */
export type Status = 'inprogress' | 'needhelp' | 'inreview' | 'sentback' | 'complete'

// One set of labels, the same for learners and leaders (doc: "Both, proposed").
export const STATUS: Record<Status, Text> = {
  inprogress: { en: 'In progress', es: 'En progreso' },
  needhelp: { en: 'Help requested', es: 'Ayuda pedida' },
  inreview: { en: 'Submitted for completion', es: 'Enviada como completada' },
  sentback: { en: 'Sent back', es: 'Devuelta' },
  complete: { en: 'Completed', es: 'Completada' },
}

// The badge on a task with feedback but no change of status (UI only).
export const NEW_FEEDBACK: Text = { en: 'New feedback', es: 'Nuevo feedback' }

// History events: what happened, not the status (doc: "The history shows events, not statuses").
export const EVENT = {
  progress: { en: 'Shared progress', es: 'Avance compartido' },
  submitted: { en: 'Submitted for completion', es: 'Enviada como completada' },
  help: { en: 'Asked for help', es: 'Pidió ayuda' },
  sentback: { en: 'Sent back', es: 'Devuelta' },
  feedback: { en: 'Feedback sent', es: 'Feedback enviado' },
  approved: { en: 'Approved', es: 'Aprobada' },
} satisfies Record<string, Text>

export const T = {
  // Shared
  you: { en: 'You', es: 'Tú' },
  overview: { en: 'Overview', es: 'Resumen' },
  history: { en: 'History', es: 'Historial' },
  taskIn: { en: `Task in ${SAMPLE.program}`, es: `Tarea de ${SAMPLE.program}` },
  xpReward: { en: 'XP reward', es: 'Recompensa de XP' },
  xpAmount: { en: `${XP} XP`, es: `${XP} XP` },
  brief: {
    en: 'Swap the grey placeholder tiles in the first level for a tile set of your own, and add a screenshot of the finished tilemap.',
    es: 'Cambia los tiles grises provisionales del primer nivel por tu propio set y sube una captura del tilemap terminado.',
  },

  // XP lines in the history (open question: see notes)
  xpGranted: { en: `+${XP} XP for submitting`, es: `+${XP} XP por enviar la tarea` },
  xpRemoved: { en: `−${XP} XP: the work was sent back`, es: `−${XP} XP: el trabajo fue devuelto` },
  openQuestion: { en: 'Open question', es: 'Pregunta abierta' },

  // Reviewer
  toReview: { en: 'To review', es: 'Por revisar' },
  // The review panel names whose work it is (doc: "(missing) learner in review modal": {name}: {task}).
  reviewTitle: { en: `${L}: ${TASK}`, es: `${L}: ${TASK}` },
  yourFeedback: { en: 'Your feedback', es: 'Tu feedback' },
  feedbackPlaceholder: { en: 'Say what works and what to change next.', es: 'Cuenta qué funciona y qué cambiar a continuación.' },
  sendBack: { en: 'Send back', es: 'Devolver' },
  sendFeedback: { en: 'Send feedback', es: 'Enviar feedback' },
  approve: { en: 'Approve', es: 'Aprobar' },
  sentBackToast: { en: 'Sent back with your feedback.', es: 'Devuelta con tu feedback.' },
  feedbackSentToast: { en: 'Feedback sent.', es: 'Feedback enviado.' },
  approvedToast: { en: 'Task approved.', es: 'Tarea aprobada.' },
  writeFeedback: { en: 'Write your feedback before you send it.', es: 'Escribe tu feedback antes de enviarlo.' },
  // The doc's feedback hint, then the XP it costs (open question).
  sendBackHint: {
    en: `Optional when you approve. Needed when you send the work back. Sending it back removes the ${XP} XP ${LF} got for submitting.`,
    es: `Opcional si apruebas. Obligatorio si devuelves el trabajo. Al devolverlo, ${LF} pierde los ${XP} XP que ganó al enviarlo.`,
  },
  progressHint: {
    en: `Work in progress: ${LF} gets your feedback and keeps working.`,
    es: `Trabajo en progreso: ${LF} recibe tu feedback y sigue trabajando.`,
  },
  feedbackHint: {
    en: `${LF} gets your feedback. The task stays as it is.`,
    es: `${LF} recibe tu feedback. La tarea sigue igual.`,
  },
  waiting: { en: `Waiting for ${LF} to submit again.`, es: `Esperando a que ${LF} vuelva a enviar la tarea.` },

  // Learner
  tasks: { en: 'Your tasks', es: 'Tus tareas' },
  sentBackTitle: { en: `${F} sent back your task`, es: `${F} devolvió tu tarea` },
  sentBackBody: {
    en: 'Read the feedback, update your work and submit the task again.',
    es: 'Lee el feedback, actualiza tu trabajo y vuelve a enviar la tarea.',
  },
  xpBanner: {
    en: `The ${XP} XP you got for submitting is removed. You get it back when you submit again.`,
    es: `Se quitaron los ${XP} XP que ganaste al enviar la tarea. Los recuperas cuando la vuelvas a enviar.`,
  },
  feedbackTitle: { en: `${F} gave feedback on your task`, es: `${F} te dio feedback sobre tu tarea` },
  submitAgain: { en: 'Submit again', es: 'Volver a enviar' },
  yourUpdate: { en: 'Your update', es: 'Tu actualización' },
  updatePlaceholder: { en: 'Describe what you changed.', es: 'Cuenta qué cambiaste.' },
  submitForCompletion: { en: 'Submit for completion', es: 'Enviar como completada' },
  cancel: { en: 'Cancel', es: 'Cancelar' },
  updateSent: { en: 'Update sent.', es: 'Actualización enviada.' },
  submitted: { en: 'You submitted your task!', es: '¡Enviaste tu tarea!' },
  submittedNext: {
    en: 'Next, someone will review it. You’ll get a notification when it’s approved or when there’s feedback for you.',
    es: 'Ahora alguien la va a revisar. Te llegará una notificación cuando la aprueben o cuando haya feedback para ti.',
  },
  xpHint: { en: 'You get this XP when you submit the task for completion.', es: 'Ganas estos XP cuando envías la tarea como completada.' },
  writeUpdate: { en: 'Write your update.', es: 'Escribe tu actualización.' },

  // Task panel, as in Sharing Task Updates (the platform's Task/RightSlideModal.vue layout)
  updates: { en: 'Updates', es: 'Actualizaciones' },
  addUpdate: { en: 'Add an update', es: 'Agregar una actualización' },
  due: { en: 'Due Dec 19', es: 'Vence el 19 de dic.' },
  taskMenu: { en: 'Task options', es: 'Opciones de la tarea' },
  learnerIn: { en: `${L} · ${SAMPLE.group}`, es: `${L} · ${SAMPLE.group}` },
  whatToDo: { en: 'What do you want to do?', es: '¿Qué quieres hacer?' },
  // From Sharing Task Updates: today the form offers only Submit for completion and Ask for help.
  shareProgress: { en: 'Share progress', es: 'Compartir avance' },
  askHelp: { en: 'Ask for help', es: 'Pedir ayuda' },
  placeholder: { en: 'Describe what you did, or what you need help with.', es: 'Cuenta qué hiciste o con qué necesitas ayuda.' },
  filesHint: { en: 'Add a file or paste a link to your work.', es: 'Agrega un archivo o pega un enlace a tu trabajo.' },
  addFile: { en: 'Add file', es: 'Agregar archivo' },
  removeFile: { en: 'Remove file', es: 'Quitar archivo' },
  send: { en: 'Send update', es: 'Enviar actualización' },
  feedbackOn: { en: 'Feedback on this update', es: 'Feedback sobre esta actualización' },
  feedbackOnYours: { en: 'Feedback on your update', es: 'Feedback sobre tu actualización' },
  reply: { en: 'Give feedback', es: 'Dar feedback' },
  noUpdates: { en: 'No updates yet.', es: 'Todavía no hay actualizaciones.' },

  // Notifications
  inApp: { en: 'In the Workshop', es: 'En el Workshop' },
  email: { en: 'Email', es: 'Correo' },
  notifications: { en: 'Notifications', es: 'Notificaciones' },
  from: { en: 'From', es: 'De' },
  subject: { en: 'Subject', es: 'Asunto' },
  viewFeedback: { en: 'View feedback', es: 'Ver feedback' },
  // The email footer (doc: Notifications, The pattern; setting name from Settings page).
  emailFooter: {
    en: 'You’re getting this because notifications for Feedback on your tasks are on.',
    es: 'Recibes este correo porque tienes activadas las notificaciones de Feedback sobre tus tareas.',
  },
  turnOff: { en: 'Turn them off', es: 'Desactivarlas' },
  notificationSettings: { en: 'Notification settings', es: 'Configuración de notificaciones' },
} satisfies Record<string, Text>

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
  // The second line in the app: task · program (or game).
  where: `${TASK} · ${SAMPLE.program}`,
}

// What prod says today, with its own English and Spanish (frontend/i18n/locales, backend constants and templates).
export const TODAY = {
  feedbackButton: { en: 'Feedback', es: 'Comentarios' },
  back: { en: 'Back', es: 'Volver' },
  yourFeedback: { en: 'Your Feedback', es: 'Tu comentario' },
  placeholder: { en: 'Type Your Feedback', es: 'Ingresa tu comentario' },
  toast: { en: 'Feedback Sent', es: 'Comentario agregado' },
  emptyError: { en: 'Feedback can’t be empty', es: 'Feedback can’t be empty' },
  chip: { en: 'Feedback', es: 'Comentarios' },
  inprogress: { en: 'In Progress', es: 'En progreso' },
  inreview: { en: 'In Review', es: 'En revisión' },
  rewards: { en: 'Rewards', es: 'Recompensas' },
  notifTitle: { en: 'New feedback to your task update', es: 'Nuevo feedback para tu actualización de tarea' },
  notifMessage: { en: `New feedback for task "${TASK}"`, es: `Nuevo feedback para la tarea "${TASK}"` },
  emailSubject: { en: `New feedback added for task ${TASK}!`, es: `¡Nuevo feedback añadido para la tarea ${TASK}!` },
  emailBody: {
    en: `It seems that the task you are working on has new feedback. Take a look at the feedback for task "${TASK}" and enjoy the game making process.`,
    es: `Parece que la tarea en la que estás trabajando tiene un nuevo feedback. Echa un vistazo al feedback de la tarea "${TASK}" y disfruta del proceso de creación de juegos.`,
  },
  emailGreet: { en: `Hi ${LF} 👋!`, es: `¡Hola ${LF} 👋!` },
  emailButton: { en: 'Go To Task', es: 'Ir a la Tarea' },
} satisfies Record<string, Text>

// Sample messages on the task.
export const MSG = {
  help: {
    en: 'The tiles don’t line up at the edges of the cliff. Is there a setting for that?',
    es: 'Los tiles no encajan en los bordes del acantilado. ¿Hay algún ajuste para eso?',
  },
  helpReply: {
    en: 'Turn on Terrain in the TileSet panel and paint with the terrain brush. The edges will match.',
    es: 'Activa Terrain en el panel TileSet y pinta con el pincel de terreno. Los bordes van a encajar.',
  },
  progress: {
    en: 'Here’s the forest so far. The grass and water tiles are done, and I’m starting on the cliffs.',
    es: 'Así va el bosque. Ya terminé los tiles de pasto y agua, y estoy empezando con los acantilados.',
  },
  submit: {
    en: 'Here’s the forest tilemap. I made the grass, cliffs and water tiles and replaced the first level.',
    es: 'Aquí está el tilemap del bosque. Hice los tiles de pasto, acantilados y agua y cambié el primer nivel.',
  },
  sendBack: {
    en: 'The grass and water look great! The cliff edges still show the grey placeholder tiles on the right side. Swap those, add a new screenshot and submit again.',
    es: '¡El pasto y el agua se ven muy bien! Los bordes del acantilado todavía muestran los tiles grises en el lado derecho. Cámbialos, sube una captura nueva y vuelve a enviar.',
  },
  feedback: {
    en: 'Nice progress. Try a darker shade for the cliff tops so they read as higher than the grass.',
    es: 'Buen avance. Prueba un tono más oscuro en la parte de arriba del acantilado para que se vea más alto que el pasto.',
  },
  resubmit: {
    en: 'I replaced the cliff edges on the right and added a new screenshot.',
    es: 'Cambié los bordes del acantilado de la derecha y subí una captura nueva.',
  },
} satisfies Record<string, Text>

/** "2 days ago" in either language. */
export function dayLabel(daysAgo: number, lang: Lang) {
  if (daysAgo <= 0) return lang === 'es' ? 'Hoy' : 'Today'
  if (daysAgo === 1) return lang === 'es' ? 'Ayer' : 'Yesterday'
  return lang === 'es' ? `Hace ${daysAgo} días` : `${daysAgo} days ago`
}
