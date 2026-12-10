// The facilitator training's content, copied from endlessm/program-guides
// (facilitator-training/index.html, main branch, 8 December 2026). Keep it in step with that page.

export type Lang = 'en' | 'es'
export type ProgramKey = 'explore-tb' | 'explore-godot' | 'core-tb'
export type SectionKey = 'introduction' | ProgramKey | 'wrap-explore' | 'wrap-core' | 'support'

type Video = { t: string; id: string; dur: string; task: number }

export const FINISH_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSe15FXcDnJlfwFEIBuhKi6GSFHjHwcgSLfuAp3pLkPap8k-Uw/viewform'

// One entry per video, in both languages (EN program 4043817, ES program 5386716).
export const MOD: Record<string, Record<Lang, Video>> = {
  intro: {
    en: { t: 'Intro: Who is Endless Access?', id: 'urEzL35f6Io', dur: '4:45', task: 5384326 },
    es: { t: 'Introducción: ¿Qué es Endless Access?', id: 'Zf3a850AEAQ', dur: '5:21', task: 5386738 },
  },
  m1: {
    en: { t: 'Episode 1: The Endless Learning Model', id: 'jesOj7CbKqI', dur: '4:11', task: 5384327 },
    es: { t: 'Episodio 1: Modelo de Aprendizaje de Endless Access', id: 'ymymk4wA8lo', dur: '4:15', task: 5386721 },
  },
  m2: {
    en: { t: 'Episode 2: What is Threadbare?', id: 'sqhOwVfE6b4', dur: '3:23', task: 5384328 },
    es: { t: 'Episodio 2: ¿Qué es Threadbare?', id: 'tCyxu5dNYzw', dur: '3:38', task: 5386723 },
  },
  m3a: {
    en: { t: 'Episode 3A: Explore: Threadbare Explained', id: 'fQieQbdeDLg', dur: '5:24', task: 5384329 },
    es: { t: 'Episodio 3A: Explore: Threadbare Explicado', id: 'w82d1M4EK9A', dur: '5:31', task: 5386724 },
  },
  m3b: {
    en: { t: 'Episode 3B: Explore: Godot Explained', id: '3gn41-unAWk', dur: '4:49', task: 5384330 },
    es: { t: 'Episodio 3B: Explore: Godot Explicado', id: 'C_Cv_-JAfLE', dur: '6:13', task: 5386725 },
  },
  m4: {
    en: { t: 'Episode 4: Platform Tour', id: 'ygRkptf6YqE', dur: '3:01', task: 5384331 },
    es: { t: 'Episodio 4: Recorrido por la Plataforma', id: 'x1yd_RJua9c', dur: '3:16', task: 5386722 },
  },
  m5a: {
    en: { t: 'Episode 5A: Session Anatomy for Explore: Threadbare', id: '0m1JCR9EQSM', dur: '6:02', task: 5384332 },
    es: { t: 'Episodio 5A: Anatomía de Sesión de Explore: Threadbare', id: 'QWtHXcNkTB0', dur: '7:04', task: 5386727 },
  },
  m5b: {
    en: { t: 'Episode 5B: Session Anatomy for Explore: Godot', id: 'vNOu5ibNLrc', dur: '4:57', task: 5384333 },
    es: { t: 'Episodio 5B: Anatomía de Sesión de Explore: Godot', id: 'hZihZswaHvI', dur: '6:06', task: 5386729 },
  },
  m6: {
    en: { t: 'Episode 6: Pedagogy in Practice', id: 'wLY7X_xAnqc', dur: '3:20', task: 5384334 },
    es: { t: 'Episodio 6: Pedagogía en la Práctica', id: 'eDjH_789L8E', dur: '3:15', task: 5386730 },
  },
  m7: {
    en: { t: 'Episode 7: Facilitating Skill Growth', id: '3mWxJlJrFXw', dur: '4:52', task: 5384335 },
    es: { t: 'Episodio 7: XP, Entregables y Retroalimentación', id: 'vWXGf4qJlFQ', dur: '4:15', task: 5386731 },
  },
  m8a: {
    en: { t: 'Episode 8A: Explore: Threadbare Deep-Dive', id: '9zo0MASz64g', dur: '14:37', task: 5384336 },
    es: { t: 'Episodio 8A: Análisis Profundo de Explore: Threadbare', id: '--Re91V8oFc', dur: '17:11', task: 5386732 },
  },
  m8b: {
    en: { t: 'Episode 8B: Explore: Godot Deep-Dive', id: 'cJd31Zhl1gs', dur: '11:40', task: 5384337 },
    es: { t: 'Episodio 8B: Análisis Profundo de Explore: Godot', id: 'mFZeB3N6Nn0', dur: '11:27', task: 5386733 },
  },
  m9: {
    en: { t: 'Episode 9: Godot Explainer', id: 'iWWWMMk0bbk', dur: '7:17', task: 5384338 },
    es: { t: 'Episodio 9: Explicación de Godot', id: 'JOQg22bM7OE', dur: '8:52', task: 5386734 },
  },
  m10: {
    en: { t: 'Episode 10: What Mentors Really Do', id: 'S5OMYO33o1A', dur: '3:42', task: 5384339 },
    es: { t: 'Episodio 10: El Objetivo de los Mentores', id: '73XWxIzxWh4', dur: '3:57', task: 5386728 },
  },
  m11: {
    en: { t: 'Episode 11: Getting Support', id: 'PUexxfRh63c', dur: '2:35', task: 5384340 },
    es: { t: 'Episodio 11: Obtener Apoyo', id: 'Fu4NzMmZvqU', dur: '3:11', task: 5386735 },
  },
  m12: {
    en: { t: 'Episode 12: Explore Wrap Up', id: 'z6tvB-98P_A', dur: '4:41', task: 5384341 },
    es: { t: 'Episodio 12: Cierre de Explore', id: '5nzZ4fCF9z0', dur: '4:46', task: 5386736 },
  },
}

// Introduction (shared, watch once), then the program's own videos, then the Closing: the program's wrap-up and
// Getting Support (shared, watch once).
export const SECTIONS: Record<SectionKey, string[]> = {
  introduction: ['intro', 'm1', 'm2', 'm4', 'm6', 'm7', 'm10'],
  'explore-tb': ['m3a', 'm5a', 'm8a'],
  'explore-godot': ['m3b', 'm5b', 'm8b', 'm9'],
  'core-tb': [],
  'wrap-explore': ['m12'],
  'wrap-core': [],
  support: ['m11'],
}
export const PROGRAM_WRAP: Record<ProgramKey, SectionKey> = {
  'explore-tb': 'wrap-explore',
  'explore-godot': 'wrap-explore',
  'core-tb': 'wrap-core',
}
export const PROGRAM_ORDER: ProgramKey[] = ['explore-tb', 'explore-godot', 'core-tb']
export const PROGRAM_NAME: Record<ProgramKey, string> = {
  'explore-tb': 'Explore: Threadbare',
  'explore-godot': 'Explore: Godot',
  'core-tb': 'Core: Threadbare',
}
export const PLAYLIST: Record<Lang, string> = { en: 'PLPreEGKe1OCI', es: 'PLLQKouhHTXwI' }
export const PREVIEW_CODE: Partial<Record<ProgramKey, Record<Lang, string>>> = {
  'explore-tb': { en: 'PreviewETB26en', es: 'PreviewETB26es' },
  'explore-godot': { en: 'PreviewEGO26en', es: 'PreviewEGO26es' },
}
const REFLECT_PROG: Record<Lang, string> = { en: '4043817', es: '5386716' }

export const T = {
  en: {
    kicker: 'Endless Access',
    title: 'Facilitator Training',
    lede: 'Pick your program. Watch the Introduction once, complete your program’s videos and the reflections, then the Closing.',
    step: 'Step',
    step1: 'Select your program',
    step2: 'Work through your sections',
    step3: 'Let us know you finished',
    reflectHint: 'Each Reflect opens in a new tab - close that tab to come back here and keep your place.',
    introName: 'Introduction',
    wrapName: 'Closing',
    sharedTag: 'Shared · watch once',
    watch: 'Watch',
    rewatch: 'Rewatch',
    close: 'Close',
    reflect: 'Reflect',
    markDone: 'Mark complete',
    playlist: 'Open the full playlist on YouTube',
    finishH: 'Done with your training?',
    finishP: 'Once you have watched the videos and completed each reflection, let us know and we will send your certificate.',
    finishB: 'Complete the form',
    previewLabel: (p: string) => `${p} Preview Access Code`,
    copy: 'Copy code',
    copied: 'Code copied',
    previewHint: 'Before you start Step 2, use this code to join the program preview. You’ll need access to its content for your reflections.',
    soonCore: 'The Core: Threadbare training videos have not been created yet. They will appear here once they are ready.',
    soon: 'Coming soon',
    videos: (n: number) => `${n} videos`,
  },
  es: {
    kicker: 'Endless Access',
    title: 'Facilitadores de Endless Access',
    lede: 'Elige tu programa. Mira la Introducción una vez, completa los videos y las reflexiones, y luego el Cierre.',
    step: 'Paso',
    step1: 'Elige tu programa',
    step2: 'Avanza por tus secciones',
    step3: 'Avísanos que terminaste',
    reflectHint: 'Cada Reflexiona se abre en una pestaña nueva - ciérrala para volver aquí y continuar donde quedaste.',
    introName: 'Introducción',
    wrapName: 'Cierre',
    sharedTag: 'Común · ver una vez',
    watch: 'Ver',
    rewatch: 'Ver de nuevo',
    close: 'Cerrar',
    reflect: 'Reflexiona',
    markDone: 'Marcar como completado',
    playlist: 'Abrir la lista completa en YouTube',
    finishH: '¿Terminaste tu capacitación?',
    finishP: 'Cuando hayas visto los videos y completado cada reflexión, avísanos y te enviaremos tu certificado.',
    finishB: 'Completar el formulario',
    previewLabel: (p: string) => `Código de acceso a la vista previa de ${p}`,
    copy: 'Copiar código',
    copied: 'Código copiado',
    previewHint: 'Antes de empezar el Paso 2, usa este código para unirte a la vista previa del programa. Necesitarás acceder a su contenido para hacer tus reflexiones.',
    soonCore: 'Los videos de capacitación de Core: Threadbare aún no se han creado. Aparecerán aquí cuando estén listos.',
    soon: 'Próximamente',
    videos: (n: number) => `${n} videos`,
  },
} satisfies Record<Lang, Record<string, unknown>>

export type VideoRow = { key: string; title: string; id: string; dur: string; reflect: string; section: SectionKey }

export function videosFor(section: SectionKey, lang: Lang): VideoRow[] {
  return SECTIONS[section].map((key) => {
    const d = MOD[key]![lang]
    return {
      key,
      section,
      title: d.t,
      id: d.id,
      dur: d.dur,
      reflect: `https://studio.endlessstudios.com/programs/${REFLECT_PROG[lang]}/?progTab=Tasks&t=${d.task}&ut=0`,
    }
  })
}

export function journeyLength(p: ProgramKey): number | null {
  if (!SECTIONS[p].length) return null
  return SECTIONS.introduction.length + SECTIONS[p].length + SECTIONS[PROGRAM_WRAP[p]].length + SECTIONS.support.length
}

// Splits a title so the view can set "Threadbare" in italics, as the guide does.
export function titleParts(s: string): { text: string; em: boolean }[] {
  return s.split(/(Threadbare)/).filter(Boolean).map((text) => ({ text, em: text === 'Threadbare' }))
}
