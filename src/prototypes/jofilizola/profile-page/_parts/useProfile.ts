import { computed, inject, provide, reactive, ref, type InjectionKey } from 'vue'
import { credById, libraryKinds, personaById, stageOf, type HeldCred, type Persona, type Work } from './data'

export type Viewer = 'self' | 'public'

// One profile's state, shared by the page's parts through provide/inject: who is shown, who is looking, and what
// changes during the prototype (claiming a microcredential, a new avatar or cover, featured badges).
function createProfile(id: string, initialViewer: Viewer) {
  const persona: Persona = personaById(id)
  const viewer = ref<Viewer>(initialViewer)
  const isSelf = computed(() => viewer.value === 'self')
  const creds = reactive<HeldCred[]>(persona.creds.map((c) => ({ ...c })))
  const avatar = ref(persona.avatar)
  const cover = ref(persona.cover)
  const featured = ref<number[]>([...persona.featuredBadges])
  const stage = stageOf(persona)
  const isMinor = persona.account !== 'adult'
  /**
   * Parental consent through k-ID (Restricted Content, Figma lXBdHMBdq9hx3sjpu8zu90). A digital-youth account without
   * it is gated: no public profile, no avatar, username, bio, location or Discord changes, no cover upload, no library
   * submissions. Granting consent unlocks them; the profile then stays private until the learner makes it public.
   */
  const consent = ref<'none' | 'requested' | 'granted'>(persona.account === 'youth-limited' ? 'none' : 'granted')
  const gated = computed(() => consent.value !== 'granted')
  const isPublic = ref(persona.account !== 'youth-limited')
  /** Anyone else sees only a minimal card. */
  const isPrivate = computed(() => !isPublic.value)
  /** The portfolio, editable so the prototype can submit a project to the library. */
  const work = reactive<Work[]>(persona.work.map((w) => ({ ...w })))
  const canSubmit = (w: Work) => libraryKinds.includes(w.kind) && (!w.status || w.status === 'private')

  const claiming = ref<string | null>(null)
  const viewing = ref<string | null>(null)
  const studio = ref<null | 'avatar' | 'cover'>(null)
  /** The action a gated learner tried, which opens "Ask a trusted adult to help you". */
  const gate = ref<string | null>(null)
  const settings = ref(false)
  const submitting = ref<Work | null>(null)
  const confirmPublic = ref(false)

  const claimable = computed(() => creds.filter((c) => c.status === 'eligible' || c.status === 'guardian'))
  const issuedCount = computed(() => creds.filter((c) => c.status === 'issued').length + persona.certs.length)
  const visibleCreds = computed(() => (isSelf.value ? creds : creds.filter((c) => c.status === 'issued')))
  // Certificates that come with microcredentials: completing the program, or earning its XP, grants them.
  const ORDER: Record<HeldCred['status'], number> = { eligible: 0, guardian: 1, requested: 2, issued: 3, progress: 4 }
  const remaining = (c: HeldCred) => credById(c.id).threshold - (c.xp ?? 0)
  const sortCreds = (list: HeldCred[]) => [...list].sort((a, b) => ORDER[a.status] - ORDER[b.status] || remaining(a) - remaining(b))
  const certGroups = computed(() =>
    [...persona.certs].sort((a, b) => Date.parse(b.date) - Date.parse(a.date)).map((cert) => ({
      cert,
      creds: sortCreds(visibleCreds.value.filter((c) => cert.grants?.includes(c.id))),
    })),
  )
  const granted = new Set(persona.certs.flatMap((c) => c.grants ?? []))
  /** Microcredentials no certificate on the profile grants yet, nearest to done first. */
  const looseCreds = computed(() => sortCreds(visibleCreds.value.filter((c) => !granted.has(c.id) && !credById(c.id).comingSoon)))

  function setStatus(credId: string, patch: Partial<HeldCred>) {
    const held = creds.find((c) => c.id === credId)
    if (held) Object.assign(held, patch)
  }
  /** The prototype's stand-in for ASU issuing in CredID and the platform pulling it back (Iteration 2). */
  function simulateIssue(credId: string) {
    setStatus(credId, { status: 'issued', date: 'Dec 9, 2026', verifyId: `ASU-CID-${Math.random().toString(36).slice(2, 6).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}` })
  }

  /** Runs the action, or asks for a trusted adult first when the account is gated. */
  function guard(action: string, run: () => void) {
    if (gated.value) gate.value = action
    else run()
  }
  function submitToLibrary(w: Work) {
    w.status = 'submitted'
    w.privateToCohort = false
    w.date = 'Dec 9, 2026'
  }

  return { persona, viewer, isSelf, creds, avatar, cover, featured, stage, isMinor, isPrivate, isPublic, consent, gated, work, canSubmit, gate, settings, submitting, confirmPublic, guard, submitToLibrary, claiming, viewing, studio, claimable, issuedCount, visibleCreds, certGroups, looseCreds, sortCreds, setStatus, simulateIssue, credById }
}

export type Profile = ReturnType<typeof createProfile>
const KEY: InjectionKey<Profile> = Symbol('profile')

export function provideProfile(id: string, viewer: Viewer) {
  const profile = createProfile(id, viewer)
  provide(KEY, profile)
  return profile
}

export function useProfile() {
  const profile = inject(KEY)
  if (!profile) throw new Error('useProfile needs a ProfilePage above it')
  return profile
}
