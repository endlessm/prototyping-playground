// The signed-in people of each version of the screens, for `system.user`. Built the way the system's write-sample-data
// skill does (references/users-by-role.md), from its demo cast: Noah Tremblay is its `firstRun` user, Evelyn Cho its
// `institutionAdmin`, and Ben Carter (BoldTapir441, 15, Maple Ridge) is in its background cast, a digital youth whose
// parent has consented. Only a youth's first name shows.

const ROLE = {
  institutionAdmin: { id: 20, name: 'Institution admin' },
  cohortMember: { id: 21, name: 'Cohort Member' },
  cohortAdmin: { id: 22, name: 'Cohort Admin' },
} as const

type Role = (typeof ROLE)[keyof typeof ROLE]
interface Person {
  id: number
  username: string
  first: string
  last: string
  age: number
  consent?: boolean
  roles?: Role[]
  metadata?: Record<string, unknown>
  [field: string]: unknown
}

function person({ id, username, first, last, age, consent = false, roles = [], metadata = {}, ...rest }: Person) {
  const adult = age >= 18
  const gate = adult || consent ? 'allowed' : 'parental_consent_required'
  return {
    id,
    username,
    email: `${username.toLowerCase()}@example.org`,
    first_name: first,
    last_name: last,
    full_name: adult ? `${first} ${last}` : first,
    verified: true,
    disabled: false,
    public: gate === 'allowed' ? true : null,
    age_category: adult ? 'adult' : 'digital_youth',
    has_parental_consent: consent,
    is_restricted_partner_account: false,
    location: null,
    auth_methods: ['password'],
    github_user: null,
    institutions: [] as { name: string }[],
    roles,
    role_ids: [] as number[],
    permissions: { profile_images: gate, change_username: gate, publish_profile: gate },
    created_at: '2026-03-02T15:00:00.000Z',
    joinedProjectsCount: 0,
    certificatesCount: 0,
    memberOfProjects: [],
    leaderForProjects: [],
    skill_progress: { total_xp: 0, domains: [] },
    ...rest,
    metadata: {
      image_url: null,
      cover_image_url: null,
      about_me: null,
      interests: [],
      viewed_info_modal: true,
      show_on_boarding_banner: false,
      onboarding_task_complete: true,
      preferred_lang_id: 'en',
      birthday: `${2026 - age}-06-15`,
      ...metadata,
    },
  }
}

const school = { name: 'Maple Ridge Secondary School' }

export const users = {
  /** Noah, 18, in no organization. */
  independent: person({ id: 301, username: 'CuriousHeron742', first: 'Noah', last: 'Tremblay', age: 18, location: 'CA-QC' }),
  /** Ben, 15, a learner at Maple Ridge, in Ms. Cho's class. */
  org: person({
    id: 309,
    username: 'BoldTapir441',
    first: 'Ben',
    last: 'Carter',
    age: 15,
    consent: true,
    location: 'CA-BC',
    roles: [ROLE.cohortMember],
    institutions: [school],
    skill_progress: { total_xp: 750, domains: [] },
  }),
  /** Evelyn, educator at Maple Ridge: Institution Admin and Cohort Admin today, Org Educator in the proposed roles. */
  educator: person({
    id: 205,
    username: 'evelyn',
    first: 'Evelyn',
    last: 'Cho',
    age: 41,
    location: 'CA-BC',
    roles: [ROLE.institutionAdmin, ROLE.cohortAdmin],
    institutions: [school],
    metadata: { about_me: 'Teacher at Maple Ridge Secondary. I run the game making club for my students.' },
  }),
}

/** What the app's frame asks for when someone is signed in: the unread notifications count in the sidebar and top bar. */
const unread = (n: number) => ({ queries: { NOTIFICATIONS_COUNT: { getUnreadNotificationsCount: { unread_notifications_count: n } } } })
export const samples = {
  independent: unread(0),
  org: unread(2),
  educator: unread(5),
}
