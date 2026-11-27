/**
 * A single task progress row as rendered by ProgressList. The list is shared
 * between the cohort and project task progress pages, whose queries return
 * either a user task instance or a group task instance, so both are optional.
 */
export interface TaskProgressUser {
  username: string
  full_name: string | null
  metadata: { image_url: string | null }
}

export interface TaskProgressItem {
  id: number
  created_at: string
  user_task_status_id?: string | null
  feedback_user_task_status_id?: string | null
  showing_user_or_group_name?: string | null
  signup_code?: string | null
  task_instance?: {
    id?: number
    user_task_status_id?: string | null
    task?: { name?: string | null } | null
    user?: TaskProgressUser | null
  } | null
  group_task_instance?: {
    id?: number
    group_id?: number | null
    task_id?: number | null
    group_task_id_status_id?: string | null
    task?: { name?: string | null } | null
    group?: {
      name?: string | null
      members?: Array<{ user?: TaskProgressUser | null } | null> | null
    } | null
  } | null
}

/**
 * The statuses behind each label the progress table offers. "In progress"
 * covers three, so anything counting progress reads this rather than
 * listing statuses of its own.
 */
export const TASK_PROGRESS_STATUS_FILTERS = {
  in_progress: ['inprogress', 'inreview', 'needhelp'],
  new: ['assigned'],
  completed: ['complete'],
  abandoned: ['unassigned'],
  need_help: ['needhelp'],
  all: [
    'inprogress',
    'inreview',
    'needhelp',
    'assigned',
    'complete',
    'unassigned',
  ],
} as const
