// The Footer's links and legal text, written once for its three versions. Every address was opened on 2026-12-22
// (.scratch/marketing-home/notes/proof/14/links.json). Legal links and Help center are Joana's (Onboarding Flows
// `_parts/Footer.vue`); Safety and privacy is the public site's own page; the ASU lines are the Endless Access site's.
import { heroChoices, type HeroChoiceId } from '../_kit/tokens'

export interface FooterLink {
  label: string
  href: string
}

export const home: FooterLink = { label: 'Endless Studios', href: 'https://www.endlessstudios.com/' }

export const helpCenter: FooterLink = {
  label: 'Help center',
  href: 'https://endlessstudios.notion.site/Endless-Studios-Platform-Support-b6f491acb5e4448aa312e5c13de82bd3',
}
export const contact: FooterLink = { label: 'Contact us', href: 'https://endlessstudios.com/about/contact' }
export const help: FooterLink[] = [helpCenter, contact]

export const safety: FooterLink = { label: 'Safety and privacy', href: 'https://endlessstudios.com/safety' }
export const legal: FooterLink[] = [
  safety,
  { label: 'Terms of use', href: 'https://about.endlessstudios.com/terms' },
  { label: 'Privacy policy', href: 'https://about.endlessstudios.com/privacy' },
  {
    label: 'Code of conduct',
    href: 'https://github.com/Endless-Access-Community/.github/blob/main/CODE_OF_CONDUCT.md',
  },
]

// The four ways in, each with the page that says most about it.
export interface FooterColumn {
  id: HeroChoiceId
  label: string
  icon: string
  accent: string
  ink: string
  soft: string
  links: FooterLink[]
}

const linksFor: Record<HeroChoiceId, FooterLink[]> = {
  learn: [
    { label: 'Programs for learners', href: 'https://access.endlessstudios.com/learners' },
    { label: 'Workshop tools', href: 'https://access.endlessstudios.com/tools' },
    { label: 'Live streams', href: 'https://www.youtube.com/@EndlessAccess/streams' },
  ],
  teach: [
    { label: 'For educators', href: 'https://endlessstudios.com/educators' },
    { label: 'Program catalog', href: 'https://endlessstudios.com/educators/programs' },
    { label: 'Partner with us', href: 'https://endlessstudios.com/partners' },
  ],
  play: [
    { label: 'Play Threadbare', href: 'https://play.threadbare.game/' },
    { label: 'Endstar', href: 'https://endlessstudios.com/endstar' },
    { label: 'Community', href: 'https://endlessstudios.com/community' },
  ],
  contribute: [
    { label: 'Open bounties', href: 'https://contributions.endlessstudios.com/' },
    { label: 'Threadbare on GitHub', href: 'https://github.com/endlessm/threadbare' },
    { label: 'Discord', href: 'https://discord.com/invite/joinendless' },
  ],
}

export const columns: FooterColumn[] = heroChoices.map((choice) => ({ ...choice, links: linksFor[choice.id] }))

// One link per way in, for the footers with a single row.
export const waysIn: FooterLink[] = columns.map((column) => ({ label: column.label, href: column.links[0]!.href }))

// The credit Threadbare's art asks for (CC BY-SA 4.0, The Threadbare Authors), linking to the game's repository and the license.
// Proposed wording, for Bernardo to review.
export const credit = {
  before: 'Art from ',
  link: { label: 'Threadbare', href: 'https://github.com/endlessm/threadbare' } as FooterLink,
  middle: ' by The Threadbare Authors, under ',
  license: { label: 'CC BY-SA 4.0', href: 'https://creativecommons.org/licenses/by-sa/4.0/' } as FooterLink,
  after: '.',
}

// The ASU note: the microcredential line and the disclaimer, both word for word from access.endlessstudios.com.
export const asu = {
  line: 'Microcredentials developed with the ASU Endless Games and Learning Lab.',
  disclaimer:
    'Our collaboration with Arizona State University is not a formal academic program and does not confer academic credit.',
}

export const copyright = `© ${new Date().getFullYear()} Endless Studios`
