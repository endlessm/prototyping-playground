// A learner who has just signed up: a generated username, no picture, no bio, no interests and no program yet.
// The teen is a digital youth account (k-ID) whose trusted adult hasn't given permission yet.
const base = {
  id: 301,
  username: 'BraveBadger426',
  first_name: 'Ana',
  last_name: 'García',
  email: 'ana.garcia@example.org',
  roles: [{ id: 2, name: 'Member' }],
  verified: true,
  disabled: false,
  public: true,
  is_restricted_partner_account: false,
  created_at: '2026-12-09T10:00:00Z',
  auth_methods: ['password'],
  github_user: null,
  memberOfProjects: [],
  leaderForProjects: [],
  institutions: [],
  joinedProjectsCount: 0,
  certificatesCount: 0,
  metadata: { image_url: null, about_me: '', interests: [] },
}

export const NEW_ADULT = { ...base, age_category: 'adult', permissions: { change_username: 'allowed' } }

export const NEW_TEEN = {
  ...base,
  id: 302,
  username: 'QuietOtter518',
  public: false,
  age_category: 'digital_youth',
  permissions: { change_username: 'parental_consent_required' },
}

// What the app around the screen knows: its frame, and one upcoming event (Loom Lounge, a sample) for the events card.
const sample = {
  queries: {
    NOTIFICATIONS_COUNT: { getUnreadNotificationsCount: { unread_notifications_count: 0 } },
    UpcomingEventInstances: {
      upcomingEventInstances: [{ id: 1, title: 'When to stop tweaking and show the world your game', start: '2026-12-16T15:00:00Z', event: { id: 9 } }],
    },
  },
}
export const ADULT = { shell: true, user: NEW_ADULT, sample }
export const TEEN = { shell: true, user: NEW_TEEN, sample }
export const ADULT_ES = { ...ADULT, locale: 'es' }
export const TEEN_ES = { ...TEEN, locale: 'es' }

// After the pop-up: the same learner with the interests the views pick (Game design, Art, Adventure, Puzzle), for the
// Today states, whose profile card is the app's own and reads them from the signed-in user.
const saved = { image_url: null, about_me: '', interests: [{ id: 'design', name: 'Game design' }, { id: 'art', name: 'Art' }, { id: 'adventure', name: 'Adventure' }, { id: 'puzzle', name: 'Puzzle' }] }
export const ADULT_SAVED = { ...ADULT, user: { ...NEW_ADULT, metadata: saved } }
export const TEEN_SAVED = { ...TEEN, user: { ...NEW_TEEN, metadata: saved } }
