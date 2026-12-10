// The sample learner and facilitator, shaped like the app's User (runtime/auth.ts), and the GraphQL samples the app's
// frame asks for: the bell's unread count and its notification list, which carries the notification this state shows.
import { NOTIFY, SAMPLE, TODAY, type Lang } from './copy'

const user = (id: number, username: string, first: string, last: string, roles: { id: number; name: string }[]) => ({
  id,
  username,
  first_name: first,
  last_name: last,
  full_name: `${first} ${last}`,
  email: `${username}@example.org`,
  verified: true,
  disabled: false,
  public: true,
  age_category: 'adult',
  is_restricted_partner_account: false,
  created_at: '2026-10-01T10:00:00Z',
  permissions: { change_username: 'allowed' },
  auth_methods: ['password'],
  github_user: null,
  memberOfProjects: [],
  leaderForProjects: [],
  institutions: [],
  joinedProjectsCount: 1,
  certificatesCount: 0,
  roles,
  metadata: { image_url: null, interests: [] },
})

export const LEARNER = user(301, 'lucia.ferreira', 'Lucía', 'Ferreira', [{ id: 21, name: 'Cohort Member' }])
export const FACILITATOR = user(401, 'rosa.mendez', 'Rosa', 'Méndez', [{ id: 22, name: 'Cohort Admin' }])

export type NotifKind = 'sentback' | 'feedback' | 'today'

const ago = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString()

/** The learner's notifications, newest first: this state's one, unseen, above an older approval. */
export function notifications(kind: NotifKind, lang: Lang) {
  const latest =
    kind === 'today'
      ? { type: 'newfeedbacktotaskupdate', title: TODAY.notifTitle[lang], message: TODAY.notifMessage[lang] }
      : kind === 'sentback'
        ? // A type of its own. The app has no icon for it yet, so the tile shows its fallback.
          { type: 'tasksentback', title: NOTIFY.sentback.title[lang], message: NOTIFY.where }
        : { type: 'newfeedbacktotaskupdate', title: NOTIFY.feedback.title[lang], message: NOTIFY.where }
  return [
    {
      id: 9602,
      user_id: LEARNER.id,
      notification_id: 9612,
      seen: false,
      created_at: ago(4),
      notification: {
        id: 9612,
        object_id: 9401,
        object_type_id: 'task',
        notification_type_id: latest.type,
        title: latest.title,
        message: latest.message,
        // No link: the view opens the task itself.
        redirect_url: null,
        image_url: SAMPLE.programImage,
      },
    },
    {
      id: 9601,
      user_id: LEARNER.id,
      notification_id: 9611,
      seen: true,
      created_at: ago(60 * 24 * 6),
      notification: {
        id: 9611,
        object_id: 9400,
        object_type_id: 'task',
        notification_type_id: 'taskapproved',
        title: lang === 'es' ? 'Tu tarea fue aprobada' : 'Your task has been approved',
        message: lang === 'es' ? 'Tu tarea "Draw your first character" fue aprobada' : 'Your task "Draw your first character" has been approved',
        redirect_url: null,
        image_url: SAMPLE.programImage,
      },
    },
  ]
}

/** The app frame's samples for a state: the bell's count and list, and the store actions a tile dispatches. */
export function sampleFor(kind: NotifKind | null, lang: Lang) {
  const list = kind ? notifications(kind, lang) : []
  return {
    queries: {
      NOTIFICATIONS_COUNT: { getUnreadNotificationsCount: { unread_notifications_count: list.filter((n) => !n.seen).length } },
      NOTIFICATIONS_LIST: { getUserNotifications: list },
      SET_NOTIFICATION_SEEN: null,
    },
    actions: { openModal: () => undefined, closeModal: () => undefined },
  }
}
