// Every new string in this prototype, in English and Spanish, from the English review in the doc
// "Copy and translations review" (English review tab: Joining, Onboarding, Roles and objects), 9 December 2026.
// Strings the app already has come from its locale files with $t() instead, as they are today.
import coreThreadbare from './art/core-threadbare.jpg'
import exploreThreadbare from './art/explore-threadbare.png'

export type Lang = 'en' | 'es'

/** Which case a dashboard shows: the proposed card after a code, or today's app. */
export type Stage = 'code' | 'today'

export type RoleKey =
  | 'learner'
  | 'member'
  | 'gameMember'
  | 'facilitator'
  | 'programManager'
  | 'programAdmin'
  | 'institutionAdmin'
  | 'gameLeader'
  | 'gameMentor'

export const LEADER_ROLES: RoleKey[] = ['facilitator', 'programManager', 'programAdmin', 'institutionAdmin', 'gameLeader', 'gameMentor']
export const isLeader = (role: RoleKey) => LEADER_ROLES.includes(role)

type Text = Record<Lang, string>

// Sample places. Names are proper names, so they stay the same in both languages.
export const PLACE = {
  program: {
    id: 1,
    name: 'Core: Threadbare',
    image: coreThreadbare,
    description: {
      en: 'Make your own StoryQuest for Threadbare, the community’s open-source game, and get it into the game for everyone to play.',
      es: 'Crea tu propia StoryQuest para Threadbare, el juego de código abierto de la comunidad, y súmala al juego para que todo el mundo la juegue.',
    } as Text,
  },
  otherProgram: {
    id: 2,
    name: 'Explore: Threadbare',
    image: exploreThreadbare,
    description: {
      en: 'Try art, design, engineering and playtesting, one hands-on session at a time.',
      es: 'Prueba el arte, el diseño, la ingeniería y el playtesting, una sesión práctica a la vez.',
    } as Text,
  },
  cohort: { id: 11, name: 'Rivera 2027' },
  institution: { id: 21, name: 'Colegio Rivera' },
  game: {
    id: 31,
    name: 'Lantern Keeper',
    description: {
      en: 'A cozy puzzle game about keeping a lighthouse lit through a long storm.',
      es: 'Un juego de puzles tranquilo sobre mantener encendido un faro durante una larga tormenta.',
    } as Text,
  },
}

const P = PLACE.program.name
const C = PLACE.cohort.name
const I = PLACE.institution.name
const G = PLACE.game.name

// Role names: full names, named after the place the role runs (Roles and objects). Two Spanish names are open.
export const ROLE_NAME: Record<RoleKey, Text> = {
  learner: { en: 'Learner', es: 'Estudiante' },
  member: { en: 'Institution member', es: 'Integrante de institución' },
  gameMember: { en: 'Game member', es: 'Integrante de juego' },
  facilitator: { en: 'Facilitator', es: 'Persona facilitadora' },
  programManager: { en: 'Program manager', es: 'Responsable de programa' },
  programAdmin: { en: 'Program admin', es: 'Admin de programa' },
  institutionAdmin: { en: 'Institution admin', es: 'Admin de institución' },
  gameLeader: { en: 'Game leader', es: 'Líder de juego' },
  gameMentor: { en: 'Game mentor', es: 'Mentor de juego' },
}

// The kind of place, shown under a name so "admin of Colegio Rivera" never has to guess.
export const KIND = {
  cohort: { en: `Cohort in ${P}`, es: `Cohorte de ${P}` },
  program: { en: 'Program', es: 'Programa' },
  institution: { en: 'Institution', es: 'Institución' },
  game: { en: 'Game', es: 'Juego' },
} satisfies Record<string, Text>

export type Result = {
  title: string
  kind: string
  body?: string
  primary: string
  secondary?: string
  cover: string | null
}

// The card after a code: one per role (Joining, "What each role sees after using a code").
// Staff never see Explore more programs or the learner description.
export const RESULT: Record<RoleKey, Record<Lang, Result>> = {
  learner: {
    en: { title: `You joined ${C}`, kind: KIND.cohort.en, body: PLACE.program.description.en, primary: 'Start learning', secondary: 'Explore more programs', cover: PLACE.program.image },
    es: { title: `Te uniste a ${C}`, kind: KIND.cohort.es, body: PLACE.program.description.es, primary: 'Empezar a aprender', secondary: 'Explorar más programas', cover: PLACE.program.image },
  },
  member: {
    en: { title: `You joined ${I}`, kind: KIND.institution.en, body: `You can now see and join ${I}’s programs.`, primary: 'See programs', cover: null },
    es: { title: `Te uniste a ${I}`, kind: KIND.institution.es, body: `Ahora puedes ver los programas de ${I} y unirte a ellos.`, primary: 'Ver programas', cover: null },
  },
  gameMember: {
    en: { title: `You joined ${G}`, kind: KIND.game.en, body: PLACE.game.description.en, primary: 'Go to game', secondary: 'Explore more games', cover: null },
    es: { title: `Te uniste a ${G}`, kind: KIND.game.es, body: PLACE.game.description.es, primary: 'Ir al juego', secondary: 'Explorar más juegos', cover: null },
  },
  facilitator: {
    en: { title: `You’re now a facilitator of ${C}`, kind: KIND.cohort.en, body: 'You can follow your learners’ progress, review their tasks and post to the cohort.', primary: 'Go to your cohort', cover: PLACE.program.image },
    es: { title: `Ahora eres persona facilitadora de ${C}`, kind: KIND.cohort.es, body: 'Puedes seguir el progreso de tus estudiantes, revisar sus tareas y publicar en la cohorte.', primary: 'Ir a tu cohorte', cover: PLACE.program.image },
  },
  programManager: {
    en: { title: `You’re now a program manager of ${P}`, kind: KIND.program.en, body: 'You create cohorts in this program and run them as their facilitator.', primary: 'Create your first cohort', cover: PLACE.program.image },
    es: { title: `Ahora eres responsable de ${P}`, kind: KIND.program.es, body: 'Puedes crear cohortes en este programa y facilitarlas.', primary: 'Crear tu primera cohorte', cover: PLACE.program.image },
  },
  programAdmin: {
    en: { title: `You’re now a program admin of ${P}`, kind: KIND.program.en, body: 'You can edit this program and manage its cohorts, codes, tasks and resources.', primary: 'Manage program', cover: PLACE.program.image },
    es: { title: `Ahora eres admin de ${P}`, kind: KIND.program.es, body: 'Puedes editar este programa y administrar sus cohortes, códigos, tareas y recursos.', primary: 'Administrar programa', cover: PLACE.program.image },
  },
  institutionAdmin: {
    en: { title: `You’re now an institution admin of ${I}`, kind: KIND.institution.en, body: 'You can manage this institution’s members, programs and codes.', primary: 'Manage institution', cover: null },
    es: { title: `Ahora eres admin de ${I}`, kind: KIND.institution.es, body: 'Puedes administrar sus integrantes, programas y códigos.', primary: 'Administrar institución', cover: null },
  },
  gameLeader: {
    en: { title: `You’re now a game leader of ${G}`, kind: KIND.game.en, primary: 'Manage game', cover: null },
    es: { title: `Ahora eres líder de ${G}`, kind: KIND.game.es, primary: 'Administrar juego', cover: null },
  },
  gameMentor: {
    en: { title: `You’re now a game mentor of ${G}`, kind: KIND.game.en, primary: 'Manage game', cover: null },
    es: { title: `Ahora haces mentoría en ${G}`, kind: KIND.game.es, primary: 'Administrar juego', cover: null },
  },
}

export type Welcome = { title: string; body?: string; button: string }

// The dashboard card on a leader's first visit, one per role (Onboarding, "Leaders: proposed first run").
export const WELCOME: Partial<Record<RoleKey, Record<Lang, Welcome>>> = {
  facilitator: {
    en: { title: `You’re a facilitator of ${C}`, body: 'You can follow your learners’ progress, review their tasks and post to the cohort.', button: 'Go to your cohort' },
    es: { title: `Eres persona facilitadora de ${C}`, body: 'Puedes seguir el progreso de tus estudiantes, revisar sus tareas y publicar en la cohorte.', button: 'Ir a tu cohorte' },
  },
  programManager: {
    en: { title: `You’re a program manager of ${P}`, body: 'You create cohorts in it and run them as their facilitator.', button: 'Create a cohort' },
    es: { title: `Eres responsable de ${P}`, body: 'Puedes crear cohortes en este programa y facilitarlas.', button: 'Crear una cohorte' },
  },
  programAdmin: {
    en: { title: `You’re a program admin of ${P}`, body: 'You can edit the program and manage its cohorts, codes, tasks and resources.', button: 'Manage program' },
    es: { title: `Eres admin de ${P}`, body: 'Puedes editar el programa y administrar sus cohortes, códigos, tareas y recursos.', button: 'Administrar programa' },
  },
  institutionAdmin: {
    en: { title: `You’re an institution admin of ${I}`, body: 'You can manage this institution’s members, programs and codes.', button: 'Manage institution' },
    es: { title: `Eres admin de ${I}`, body: 'Puedes administrar sus integrantes, programas y códigos.', button: 'Administrar institución' },
  },
  gameLeader: {
    en: { title: `You’re a game leader of ${G}`, button: 'Manage game' },
    es: { title: `Eres líder de ${G}`, button: 'Administrar juego' },
  },
  gameMentor: {
    en: { title: `You’re a game mentor of ${G}`, button: 'Manage game' },
    es: { title: `Haces mentoría en ${G}`, button: 'Administrar juego' },
  },
}

// The program admin's setup checklist.
export const SETUP = {
  title: { en: 'Set up your program', es: 'Prepara tu programa' },
  progress: { en: (d: number, n: number) => `${d} of ${n} steps`, es: (d: number, n: number) => `${d} de ${n} pasos` },
  steps: [
    { en: 'Add content', es: 'Agregar contenido' },
    { en: 'Create tasks', es: 'Crear tareas' },
    { en: 'Write a quiz', es: 'Escribir un cuestionario' },
    { en: 'Create a cohort', es: 'Crear una cohorte' },
    { en: 'Share access codes', es: 'Compartir códigos de acceso' },
    { en: 'Turn on the dashboard', es: 'Activar el panel' },
  ] as Text[],
}

export type ManagedItem = { role: RoleKey; icon: string; name: string; kind: Text; meta: Text }

const ITEM: Partial<Record<RoleKey, ManagedItem>> = {
  facilitator: { role: 'facilitator', icon: 'i-lucide-users', name: C, kind: KIND.cohort, meta: { en: '18 learners', es: '18 estudiantes' } },
  programManager: { role: 'programManager', icon: 'i-lucide-book-open', name: P, kind: KIND.program, meta: { en: '3 cohorts', es: '3 cohortes' } },
  programAdmin: { role: 'programAdmin', icon: 'i-lucide-book-open', name: P, kind: KIND.program, meta: { en: '3 cohorts', es: '3 cohortes' } },
  institutionAdmin: { role: 'institutionAdmin', icon: 'i-lucide-school', name: I, kind: KIND.institution, meta: { en: '240 members', es: '240 integrantes' } },
  gameLeader: { role: 'gameLeader', icon: 'i-lucide-gamepad-2', name: G, kind: KIND.game, meta: { en: '6 members', es: '6 integrantes' } },
  gameMentor: { role: 'gameMentor', icon: 'i-lucide-gamepad-2', name: G, kind: KIND.game, meta: { en: '6 members', es: '6 integrantes' } },
}

/** What a person with this role manages; 'several' is someone who leads in four places. */
export function managedBy(role: RoleKey | 'several'): ManagedItem[] {
  if (role === 'several') return (['facilitator', 'programManager', 'institutionAdmin', 'gameMentor'] as RoleKey[]).map((r) => ITEM[r]!)
  const item = ITEM[role]
  return item ? [item] : []
}

// The access code card on the proposed dashboard (Joining, "Strings to rewrite": access_code_if_you_are_part_of_a_program,
// i_have_a_code). The doc has no Spanish for these; Enter a code matches the Learner First Run prototype's draft.
export const ACCESS_CODE = {
  title: { en: 'Access code', es: 'Código de acceso' },
  description: {
    en: 'Got a code from a facilitator or game leader? Enter it to join.',
    es: '¿Te dio un código una persona facilitadora o líder de juego? Ingrésalo para unirte.',
  },
  button: { en: 'Enter a code', es: 'Ingresar un código' },
} satisfies Record<string, Text>

export const DASH = {
  manage: { en: 'What you manage', es: 'Lo que administras' },
  open: { en: 'Open', es: 'Abrir' },
  programs: { en: 'Current programs', es: 'Programas actuales' },
}
