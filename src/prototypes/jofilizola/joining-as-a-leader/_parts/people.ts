// Sample people, one per role, shaped like the app's User as the system's sample users are (runtime/auth.ts).
// Role ids follow the app's UserRole enum; 22 is CohortRole.COHORT_ADMIN (facilitator).
import type { RoleKey } from './copy'

const base = {
  verified: true,
  disabled: false,
  public: true,
  age_category: 'adult',
  is_restricted_partner_account: false,
  created_at: '2026-11-02T10:00:00Z',
  permissions: { change_username: 'allowed' },
  auth_methods: ['password'],
  github_user: null,
  memberOfProjects: [],
  leaderForProjects: [],
  institutions: [],
  joinedProjectsCount: 0,
  certificatesCount: 0,
  metadata: { image_url: null, interests: [] },
}

const MEMBER = { id: 2, name: 'Member' }

function person(id: number, username: string, first: string, last: string, roles: { id: number; name: string }[]) {
  return { ...base, id, username, first_name: first, last_name: last, email: `${username}@example.org`, roles: [MEMBER, ...roles] }
}

const rosa = person(201, 'rosa.mendez', 'Rosa', 'Méndez', [{ id: 22, name: 'Facilitator' }])

export const USER: Record<RoleKey | 'several', unknown> = {
  learner: 'learner',
  member: 'learner',
  gameMember: 'learner',
  facilitator: rosa,
  programManager: person(202, 'tomas.silva', 'Tomás', 'Silva', [{ id: 23, name: 'Program manager' }]),
  programAdmin: person(203, 'lena.ortiz', 'Lena', 'Ortiz', [{ id: 14, name: 'Program admin' }]),
  institutionAdmin: person(204, 'priya.nair', 'Priya', 'Nair', [{ id: 20, name: 'Institution admin' }]),
  gameLeader: person(205, 'kai.moreno', 'Kai', 'Moreno', [{ id: 3, name: 'Game leader' }]),
  gameMentor: 'mentor',
  several: { ...rosa, roles: [MEMBER, { id: 22, name: 'Facilitator' }, { id: 23, name: 'Program manager' }, { id: 20, name: 'Institution admin' }, { id: 5, name: 'Game mentor' }] },
}

// GraphQL samples the app's frame asks for.
export const SAMPLE = { queries: { NOTIFICATIONS_COUNT: { getUnreadNotificationsCount: { unread_notifications_count: 0 } } } }
