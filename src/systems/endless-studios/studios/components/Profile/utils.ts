import type { CSSProperties } from 'vue'
import {
  ContributionType,
  SkillDomain,
  SkillSubdomain,
  SkillType,
} from './types'
import type { Project, SkillProgressDomain } from '~/types/user.js'

export const LEVEL_XP_THRESHOLD = 1000

export function getDomainFromName(name: string): SkillDomain | undefined {
  switch (name) {
    case 'Game Design':
      return SkillDomain.GAME_DESIGN
    case 'Art':
      return SkillDomain.ART
    case 'Go to Market':
      return SkillDomain.GO_TO_MARKET
    case 'Engineering':
      return SkillDomain.ENGINEERING
    case 'Management & Production':
      return SkillDomain.MANAGEMENT_AND_PRODUCTION
  }
  return undefined
}

export function getSubdomainFromName(name: string): SkillSubdomain | undefined {
  switch (name) {
    case 'Core Gameplay & Mechanics':
      return SkillSubdomain.CORE_GAMEPLAY_AND_MECHANICS
    case 'Game Feel & UX':
      return SkillSubdomain.GAME_FEEL_AND_UX
    case 'Narrative & Storytelling':
      return SkillSubdomain.NARRATIVE_AND_STORYTELLING
    case 'Progression & Motivation':
      return SkillSubdomain.PROGRESSION_AND_MOTIVATION
    case 'Animation & Effects':
      return SkillSubdomain.ANIMATION_AND_EFFECTS
    case 'Aesthetics & Visual Design':
      return SkillSubdomain.AESTHETICS_AND_VISUAL_DESIGN
    case 'Music & Sound':
      return SkillSubdomain.MUSIC_AND_SOUND
    case 'Marketing':
      return SkillSubdomain.MARKETING
    case 'Publishing & Distribution':
      return SkillSubdomain.PUBLISHING_AND_DISTRIBUTION
    case 'Gameplay & Systems Programming':
      return SkillSubdomain.GAMEPLAY_AND_SYSTEMS_PROGRAMMING
    case 'Optimization & Performance':
      return SkillSubdomain.OPTIMIZATION_AND_PERFORMANCE
    case 'Quality Assurance & Playtesting':
      return SkillSubdomain.QUALITY_ASSURANCE_AND_PLAYTESTING
    case 'Project & Workflow Management':
      return SkillSubdomain.PROJECT_AND_WORKFLOW_MANAGEMENT
  }
  return undefined
}

export function getSkillFromName(name: string): SkillType | undefined {
  switch (name) {
    case 'Problem Solving':
      return SkillType.PROBLEM_SOLVING
    case 'Creativity & Design Thinking':
      return SkillType.CREATIVITY_AND_DESIGN_THINKING
    case 'Technical Literacy':
      return SkillType.TECHNICAL_LITERACY
  }
  return undefined
}

/**
 * Games where the user is a member and/or leader, deduped by project id.
 * Sorted by project creation date `created_at` (to sort by join time, but the join time is not available in the API yet).
 * TODO: Sort by join time once the join date is available in the API.
 */
export function mergeUserProfileGames(
  memberOfProjects: Project[],
  leaderForProjects: Project[],
): Project[] {
  const byId = new Map<number, Project>()

  const consider = (p: Project) => {
    const existing = byId.get(p.id)
    byId.set(p.id, existing ? { ...existing, ...p } : { ...p })
  }

  for (const p of leaderForProjects) {
    consider(p)
  }
  for (const p of memberOfProjects) {
    consider(p)
  }

  return [...byId.values()].sort(
    (a, b) => Date.parse(b.created_at) - Date.parse(a.created_at),
  )
}

export function getTopSkills(domains: SkillProgressDomain[]): Array<{
  domain: SkillDomain
  subdomain: SkillSubdomain
  total_xp: number
}> {
  // Flatten all subdomains with their domain information
  const allSubdomains = domains.flatMap((domain) =>
    domain.subdomains.map((subdomain) => ({
      domain: domain.domain,
      subdomain: subdomain.subdomain,
      total_xp: subdomain.total_xp,
    })),
  )

  // Map to types, filter out unrecognized domains/subdomains,
  // sort by XP descending, and take top 3
  return allSubdomains
    .map((item) => ({
      domain: getDomainFromName(item.domain),
      subdomain: getSubdomainFromName(item.subdomain),
      total_xp: item.total_xp,
    }))
    .filter((item) => item.domain !== undefined && item.subdomain !== undefined)
    .sort((a, b) => b.total_xp - a.total_xp)
    .slice(0, 3) as Array<{
    domain: SkillDomain
    subdomain: SkillSubdomain
    total_xp: number
  }>
}

function buildColorStyle(color: string): CSSProperties {
  return {
    '--ui-color-primary-50': `var(--color-${color}-50)`,
    '--ui-color-primary-100': `var(--color-${color}-100)`,
    '--ui-color-primary-200': `var(--color-${color}-200)`,
    '--ui-color-primary-300': `var(--color-${color}-300)`,
    '--ui-color-primary-400': `var(--color-${color}-400)`,
    '--ui-color-primary-500': `var(--color-${color}-500)`,
    '--ui-color-primary-600': `var(--color-${color}-600)`,
    '--ui-color-primary-700': `var(--color-${color}-700)`,
    '--ui-color-primary-800': `var(--color-${color}-800)`,
    '--ui-color-primary-900': `var(--color-${color}-900)`,
    '--ui-color-primary-950': `var(--color-${color}-950)`,
    '--ui-primary': `var(--color-${color}-500)`,
  }
}

export function getDomainColor(domain: SkillDomain): string | undefined {
  if (domain === SkillDomain.GAME_DESIGN) return 'cyan'
  if (domain === SkillDomain.ART) return 'purple'
  if (domain === SkillDomain.GO_TO_MARKET) return 'green'
  if (domain === SkillDomain.ENGINEERING) return 'orange'
  if (domain === SkillDomain.MANAGEMENT_AND_PRODUCTION) return 'rose'
  return undefined
}

export function getDomainStyle(domain: SkillDomain): CSSProperties {
  const color = getDomainColor(domain)
  return color ? buildColorStyle(color) : {}
}

export function getContributionTypeColor(
  type: ContributionType,
): string | undefined {
  if (type === ContributionType.GAME_DESIGN) return 'cyan'
  if (type === ContributionType.ART_AND_SOUND) return 'purple'
  if (type === ContributionType.GO_TO_MARKET) return 'green'
  if (type === ContributionType.ENGINEERING) return 'orange'
  if (type === ContributionType.MANAGEMENT_AND_PRODUCTION) return 'rose'
  return undefined
}

export function getContributionTypeStyle(
  type: ContributionType,
): CSSProperties {
  const color = getContributionTypeColor(type)
  return color ? buildColorStyle(color) : {}
}
