import heroVersions from '../Elements/Hero/versions.json'
import sidebarVersions from '../Elements/Sidebar/versions.json'

// What each version in Elements changes in the shared hero and sidebar, by its permanent ID. The version's own view and
// the page read the same entry. The newest Soft Curves shows whichever version is picked, so a new version needs its
// entry here before it can go into the page.
export interface HeroLook {
  backdrop: 'quiet' | 'wrap'
  learn: 'lesson' | 'lanes'
  // The featured games first in Play, with See All Games as its one button.
  featured: boolean
  // The larger headline, its second line in a gradient.
  bright: boolean
  // The strength of the background's shapes, in percent, and their grey.
  opacity: number
  grey: string
}

export const heroLooks = {
  '696516v19hs662g2': { backdrop: 'quiet', learn: 'lesson', featured: false, bright: false, opacity: 100, grey: 'rgb(234 239 245)' },
  and67yj90y35j413: { backdrop: 'wrap', learn: 'lesson', featured: false, bright: false, opacity: 48, grey: 'var(--color-slate-200)' },
  f8rkws4kcm1yn4dn: { backdrop: 'wrap', learn: 'lanes', featured: true, bright: true, opacity: 48, grey: 'var(--color-slate-200)' },
} satisfies Record<string, HeroLook>

// `user` is who the screen around the sidebar is for: the sample learner, or null for a guest.
export interface SidebarLook {
  peek: boolean
  user: 'learner' | null
}

export const sidebarLooks = {
  xw421zdmq6wyq2jz: { peek: false, user: 'learner' },
  d43ky6j177ebfm2m: { peek: true, user: null },
} satisfies Record<string, SidebarLook>

// With nothing picked, or a pick with no entry above, the page keeps the last version known to be approved.
function pickedLook<Look>(name: string, status: Record<string, string> | undefined, looks: Record<string, Look>, last: Look) {
  const id = Object.entries(status ?? {}).find(([, value]) => value === 'picked')?.[0]
  if (id && looks[id]) return looks[id]
  console.warn(`${name}: ${id ? `the picked version ${id} has no entry in _home/picked.ts` : 'no version is picked'}`)
  return last
}

export const pickedHero = pickedLook<HeroLook>('Hero', heroVersions.status, heroLooks, heroLooks.f8rkws4kcm1yn4dn)
export const pickedSidebar = pickedLook<SidebarLook>('Sidebar', sidebarVersions.status, sidebarLooks, sidebarLooks.d43ky6j177ebfm2m)
