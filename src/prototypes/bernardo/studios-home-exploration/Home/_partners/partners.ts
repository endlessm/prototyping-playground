import abuDhabi from './logos/abu-dhabi-university.png'
import anima from './logos/anima.png'
import asu from './logos/arizona-state-university.png'
import asuLab from './logos/asu-endless-games-learning-lab.png'
import blackGirlsCode from './logos/black-girls-code.png'
import bric from './logos/bric.png'
import champlain from './logos/champlain-college.png'
import eLine from './logos/e-line-media.png'
import gamesForChange from './logos/games-for-change.png'
import girlsMakeGames from './logos/girls-make-games.png'
import globalGameJam from './logos/global-game-jam.png'
import hct from './logos/higher-colleges-of-technology.png'
import kipp from './logos/kipp-nyc.png'
import maliyo from './logos/maliyo-games.png'
import maysalward from './logos/maysalward.png'
import mEducation from './logos/meducation-alliance.png'
import nyu from './logos/new-york-university.png'
import smash from './logos/smash.svg'
import usv from './logos/university-of-silicon-valley.png'
import uopeople from './logos/university-of-the-people.png'
import urbanArts from './logos/urban-arts.png'
import utp from './logos/utp.png'
import wpi from './logos/worcester-polytechnic-institute.png'

// The 23 partners published on endlessstudios.com (home) and endlessaccess.org (Partners), saved 2026-12-21.
// Names are the sites' own alt text. The files are those logos turned into one-colour masks (trimmed, background
// removed), so a version paints them in any colour with `mask-image`.
export type PartnerKind = 'university' | 'school' | 'industry'

export interface Partner {
  name: string
  kind: PartnerKind
  logo: string
  // The trimmed logo's width over its height.
  ratio: number
  // How much ink the logo carries: below 1 for heavy, solid marks, above 1 for thin ones, so they look the same
  // size side by side.
  ink?: number
}

export const kinds: Record<PartnerKind, { label: string; short: string }> = {
  university: { label: 'Universities', short: 'Universities' },
  school: { label: 'Schools and nonprofits', short: 'Schools and nonprofits' },
  industry: { label: 'Games industry', short: 'Games industry' },
}

export const partners: Partner[] = [
  { name: 'Arizona State University', kind: 'university', logo: asu, ratio: 476 / 200, ink: 0.86 },
  { name: 'ASU Endless Games and Learning Lab', kind: 'university', logo: asuLab, ratio: 221 / 200 },
  { name: 'New York University', kind: 'university', logo: nyu, ratio: 138 / 200, ink: 0.92 },
  { name: 'Worcester Polytechnic Institute', kind: 'university', logo: wpi, ratio: 328 / 104 },
  { name: 'Universidad Tecnológica del Perú', kind: 'university', logo: utp, ratio: 349 / 77, ink: 0.95 },
  { name: 'Abu Dhabi University', kind: 'university', logo: abuDhabi, ratio: 289 / 200, ink: 1.08 },
  { name: 'Higher Colleges of Technology', kind: 'university', logo: hct, ratio: 322 / 118, ink: 1.1 },
  { name: 'University of Silicon Valley', kind: 'university', logo: usv, ratio: 306 / 108, ink: 1.06 },
  { name: 'Champlain College', kind: 'university', logo: champlain, ratio: 324 / 121, ink: 1.1 },
  { name: 'University of the People', kind: 'university', logo: uopeople, ratio: 508 / 120, ink: 1.08 },
  { name: 'Black Girls Code', kind: 'school', logo: blackGirlsCode, ratio: 254 / 200 },
  { name: 'Girls Make Games', kind: 'school', logo: girlsMakeGames, ratio: 199 / 200, ink: 0.92 },
  { name: 'KIPP NYC Public Schools', kind: 'school', logo: kipp, ratio: 520 / 124 },
  { name: 'Urban Arts', kind: 'school', logo: urbanArts, ratio: 199 / 200, ink: 0.9 },
  { name: 'SMASH', kind: 'school', logo: smash, ratio: 232.01 / 36.39, ink: 0.78 },
  { name: 'Black River Innovation Campus', kind: 'school', logo: bric, ratio: 520 / 173, ink: 0.92 },
  { name: 'mEducation Alliance', kind: 'school', logo: mEducation, ratio: 520 / 180 },
  { name: 'ÁNIMA Formación Dual', kind: 'school', logo: anima, ratio: 376 / 200 },
  { name: 'E-Line Media', kind: 'industry', logo: eLine, ratio: 314 / 138 },
  { name: 'Maliyo Games', kind: 'industry', logo: maliyo, ratio: 520 / 171, ink: 0.9 },
  { name: 'Maysalward', kind: 'industry', logo: maysalward, ratio: 520 / 150 },
  { name: 'Games for Change', kind: 'industry', logo: gamesForChange, ratio: 154 / 200, ink: 0.9 },
  { name: 'Global Game Jam', kind: 'industry', logo: globalGameJam, ratio: 1, ink: 0.95 },
]

// A logo's height as a share of a square logo's, balanced by eye: wide wordmarks get shorter, tall marks taller,
// heavy marks a little smaller. Multiply by the version's base height.
export const heightFactor = (partner: Partner) =>
  Number((partner.ratio ** -0.34 * (partner.ink ?? 1)).toFixed(3))

// A mixed order for versions that don't group by kind, so no row is all universities.
export const mixed: Partner[] = (() => {
  const byKind = (kind: PartnerKind) => partners.filter((p) => p.kind === kind)
  const lists = [byKind('university'), byKind('school'), byKind('industry')]
  const out: Partner[] = []
  const pattern: number[] = [0, 1, 0, 2, 1, 0, 1, 2]
  while (out.length < partners.length)
    for (const index of pattern) {
      const next = lists[index]!.shift()
      if (next) out.push(next)
      else {
        const rest = lists.find((list) => list.length)?.shift()
        if (rest) out.push(rest)
      }
    }
  return out.slice(0, partners.length)
})()
