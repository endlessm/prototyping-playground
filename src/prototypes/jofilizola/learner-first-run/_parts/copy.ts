// Strings the prototype adds. Today's copy is not here: Today renders the app's own keys with $t (the system's copy of
// frontend/i18n/locales, the same as the prod branch for every key these screens use, checked 9 December 2026).
// PROPOSED is the doc's "Learners: proposed first run" table (Copy and translations review, English review tab) in
// English, and a draft in Spanish: the doc has no Spanish for these rows. notes.ts says what else is drafted.
export type L = { en: string; es: string }
export type Mode = 'today' | 'proposed'
export type Step = 'welcome' | 'learn' | 'games' | 'limits'
export type Interest = { id: string; name: L }

export const pick = (s: L, lang: string): string => (lang === 'es' ? s.es : s.en)

export const PROPOSED = {
  // 1. Welcome: a first step in the interests pop-up, before its questions.
  welcomeTitle: { en: 'Welcome to the Workshop!', es: '¡Te damos la bienvenida al Workshop!' },
  welcomeText: {
    en: 'Here you join programs, make games with others and get feedback on your work. First, tell us what you’re into.',
    es: 'Aquí te unes a programas, creas juegos con otras personas y recibes feedback sobre tu trabajo. Primero, cuéntanos qué te interesa.',
  },
  // 2. Interests. Skip and Next stay the app's keys; the last button is Save interests.
  learnQuestion: { en: 'What do you want to learn?', es: '¿Qué quieres aprender?' },
  learnHint: {
    en: 'Pick one or more topics you’d like to learn more about.',
    es: 'Elige uno o más temas que te gustaría aprender.',
  },
  gamesQuestion: { en: 'What kinds of games do you like?', es: '¿Qué tipos de juegos te gustan?' },
  // From the doc's strings table (pick_one_or_more_game_type).
  gamesHint: {
    en: 'Pick one or more types of games you’d like to make.',
    es: 'Elige uno o más tipos de juegos que te gustaría crear.',
  },
  // 3. Teens only: a last step in the same pop-up.
  limits: {
    en: 'Some features are limited for now. To change your username or profile picture, or join a game’s Discord, you’ll need permission from a trusted adult. We’ll show you how when you get there.',
    es: 'Algunas funciones están limitadas por ahora. Para cambiar tu nombre de usuario o tu foto de perfil, o unirte al Discord de un juego, necesitas el permiso de una persona adulta de confianza. Te mostraremos cómo cuando llegue el momento.',
  },
  limitsTitle: { en: 'Some features are limited for now', es: 'Algunas funciones están limitadas por ahora' },
  saveInterests: { en: 'Save interests', es: 'Guardar intereses' },
  continue: { en: 'Continue', es: 'Continuar' },
  // 4. Dashboard welcome card.
  cardTitle: { en: 'Welcome to the Workshop!', es: '¡Te damos la bienvenida al Workshop!' },
  cardText: {
    en: 'Join a program to start making games with others. Find one that fits you, or enter a code if you have one.',
    es: 'Únete a un programa para empezar a crear juegos con otras personas. Encuentra uno a tu medida o ingresa un código si tienes uno.',
  },
  explorePrograms: { en: 'Explore programs', es: 'Explorar programas' },
  enterCode: { en: 'Enter a code', es: 'Ingresar un código' },
  // The Access Code card beside it, in sentence case, with the welcome card's button.
  accessTitle: { en: 'Access code', es: 'Código de acceso' },
  accessText: {
    en: 'If you are part of a program or a game, you can access it here.',
    es: 'Si eres parte de un programa o un juego, puedes acceder aquí.',
  },
  // 5. Profile card.
  setUpProfile: { en: 'Set up your profile', es: 'Configurar tu perfil' },
  // The profile editor it opens: the app's strings in sentence case. The picture button uses edit_profile_pic's
  // words, so it matches the teen step's "profile picture".
  editorTitle: { en: 'Edit profile', es: 'Editar perfil' },
  editPicture: { en: 'Edit profile picture', es: 'Editar foto de perfil' },
  yourAccounts: { en: 'Your accounts', es: 'Tus cuentas' },
  noGithub: { en: 'No GitHub account connected', es: 'No hay ninguna cuenta de GitHub conectada' },
  noDiscord: { en: 'No Discord account connected', es: 'No hay ninguna cuenta de Discord conectada' },
  publicProfile: { en: 'Public profile', es: 'Perfil público' },
  saveProfile: { en: 'Save profile', es: 'Guardar perfil' },
  // The gated button's tooltip, for learners: permission, not parental consent; select, not click.
  needsPermission: {
    en: 'You need a trusted adult’s permission. Select to learn more.',
    es: 'Necesitas el permiso de una persona adulta de confianza. Selecciona para saber más.',
  },
} satisfies Record<string, L>

// Sample interests. The real lists come from the server (getInterests, learningfields and gametypes), so these names
// are stand-ins, in both languages.
export const LEARN: Interest[] = [
  { id: 'design', name: { en: 'Game design', es: 'Diseño de juegos' } },
  { id: 'code', name: { en: 'Programming', es: 'Programación' } },
  { id: 'art', name: { en: 'Art', es: 'Arte' } },
  { id: 'sound', name: { en: 'Music and sound', es: 'Música y sonido' } },
  { id: 'story', name: { en: 'Storytelling', es: 'Narrativa' } },
  { id: 'marketing', name: { en: 'Marketing', es: 'Marketing' } },
]
export const GAMES: Interest[] = [
  { id: 'adventure', name: { en: 'Adventure', es: 'Aventura' } },
  { id: 'puzzle', name: { en: 'Puzzle', es: 'Rompecabezas' } },
  { id: 'platformer', name: { en: 'Platformer', es: 'Plataformas' } },
  { id: 'racing', name: { en: 'Racing', es: 'Carreras' } },
  { id: 'rpg', name: { en: 'Role-playing', es: 'Rol' } },
  { id: 'strategy', name: { en: 'Strategy', es: 'Estrategia' } },
]
