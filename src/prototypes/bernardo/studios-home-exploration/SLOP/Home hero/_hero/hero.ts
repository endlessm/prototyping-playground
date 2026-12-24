import { onBeforeUnmount, onMounted, ref } from 'vue'

export interface HeroArt {
  id: string
  label: string
  src: string
}

export interface HeroBeam {
  from: [number, number]
  to: [number, number]
  color: string
}

export const skills = {
  core: 'Core Gameplay',
  animation: 'Animation & FX',
  music: 'Music & Sound',
  optimization: 'Optimization',
  publishing: 'Publishing',
  qa: 'QA & Playtesting',
  gameFeel: 'Game Feel & UX',
  aesthetics: 'Aesthetics',
  systems: 'Systems Programming',
  marketing: 'Marketing',
  progression: 'Progression',
  narrative: 'Narrative',
  project: 'Project & Workflow',
}

export type Skill = keyof typeof skills

// A style draws only some skills; its set keeps the hero's order and skips the rest.
export function heroSet(sources: Partial<Record<Skill, string>>): HeroArt[] {
  return (Object.keys(skills) as Skill[])
    .filter((id) => sources[id])
    .map((id) => ({ id, label: skills[id], src: sources[id]! }))
}

export const beamColors = {
  violet: '#9810fa',
  orange: '#ff6900',
  teal: '#4ea2a8',
  rose: '#ec003f',
}

// Every measure is a pixel of the 1216px Figma frame, so the hero scales with its stage.
export const u = (pixels: number) => `calc(var(--u) * ${pixels})`

export const pad = (value: number) => String(value).padStart(2, '0')

export function useWaves(count: number, interval = 6500) {
  const wave = ref(0)
  const paused = ref(false)
  let timer: number | undefined

  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    timer = window.setInterval(() => {
      if (!paused.value) wave.value = (wave.value + 1) % count
    }, interval)
  })
  onBeforeUnmount(() => window.clearInterval(timer))

  return { wave, paused }
}
