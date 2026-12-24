import { skills } from './pieces'
import { domainPaper, papers, type Paper, type PaperId } from '../_kit2/tokens'
import { domains, type DomainId } from '../_kit/tokens'

// The second look's words and the 13 skills, each with its domain's name and paper.
export const title = 'Make your own learning path'
export const lede = 'You can specialize in something or you can branch out and pursue multiple domains.'

export interface Skill {
  id: string
  name: string
  makes: string
  art: string
  domain: DomainId
  domainLabel: string
  paper: Paper
  paperId: PaperId
}

const paperOf: Record<DomainId, PaperId> = {
  'game-design': 'lagoon',
  art: 'plum',
  'go-to-market': 'leaf',
  engineering: 'tangerine',
  'management-production': 'berry',
}

export const skillList: Skill[] = skills.map((piece) => {
  const domain = piece.domain as DomainId
  return {
    id: piece.id,
    name: piece.name,
    makes: piece.makes,
    art: piece.art as string,
    domain,
    domainLabel: domains[domain].label,
    paper: papers[paperOf[domain]],
    paperId: paperOf[domain],
  }
})

// The same skills dealt so that neighbours rarely share a domain: one from each domain in turn.
export const mixed: Skill[] = (() => {
  const groups = Object.keys(domainPaper).map((d) => skillList.filter((s) => s.domain === d))
  const out: Skill[] = []
  for (let i = 0; out.length < skillList.length; i++) {
    for (const group of groups) if (group[i]) out.push(group[i])
  }
  return out
})()
