// Ana's sample notifications: the unread count beside the sidebar's bell and the list its panel opens. A view passes
// them in `system.sample.queries`.
const HOUR = 60
const DAY = 24 * HOUR

const notification = (
  id: number,
  seen: boolean,
  minutes: number,
  type: string,
  title: string,
  message: string,
) => ({
  id: 8800 + id,
  seen,
  created_at: new Date(Date.now() - minutes * 60_000).toISOString(),
  notification: {
    id: 500 + id,
    object_id: 3100 + id,
    object_type_id: 'task',
    notification_type_id: type,
    title,
    message,
    redirect_url: `/tasks/${3100 + id}`,
    image_url: null,
  },
})

const list = [
  notification(
    1,
    false,
    4,
    'newfeedbacktotaskupdate',
    'New feedback on your task',
    'Marco Lima left feedback on "Design your first level". Take a look and keep going!',
  ),
  notification(
    2,
    false,
    52,
    'taskapproved',
    'Task approved',
    'Your task "Sketch the main character" was approved. You earned 50 XP.',
  ),
  notification(
    3,
    false,
    5 * HOUR,
    'taskdeadline',
    'Task due soon',
    '"Playtest with a friend" is due tomorrow.',
  ),
  notification(
    4,
    true,
    6 * DAY,
    'newtask',
    'New task',
    'A new task is waiting for you in "Pixel art basics": "Pick a palette".',
  ),
]

export const notificationQueries = {
  NOTIFICATIONS_COUNT: {
    getUnreadNotificationsCount: {
      unread_notifications_count: list.filter((item) => !item.seen).length,
    },
  },
  NOTIFICATIONS_LIST: { getUserNotifications: list },
}
