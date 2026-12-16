// Status lookups, as the app colours records (app conventions, "Status lookups"): one typed map per kind of record,
// a `neutral` fallback, shown as a soft badge.

type BadgeColor = 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'error' | 'neutral'

export type ProgramStatus = 'draft' | 'notstarted' | 'inprogress' | 'completed' | 'hidden' | 'archived'
const programColors: Partial<Record<ProgramStatus, BadgeColor>> = {
  draft: 'warning',
  notstarted: 'info',
  inprogress: 'success',
}
export const programStatusColor = (status: ProgramStatus): BadgeColor => programColors[status] ?? 'neutral'

export type CohortStatus = 'not_started' | 'in_progress' | 'completed'
const cohortColors: Partial<Record<CohortStatus, BadgeColor>> = {
  not_started: 'info',
  in_progress: 'success',
}
export const cohortStatusColor = (status: CohortStatus): BadgeColor => cohortColors[status] ?? 'neutral'
/** The app's own strings for a cohort's status. */
export const cohortStatusKey: Record<CohortStatus, string> = {
  not_started: 'upcoming',
  in_progress: 'in_progress',
  completed: 'program_status.completed',
}

/** A live group's seats: open with seats is `success`, full is `neutral`. */
export const seatsColor = (full: boolean | undefined): BadgeColor => (full ? 'neutral' : 'success')
