import aesthetics from './subdomains-flat/aesthetics.webp'
import animation from './subdomains-flat/animation.webp'
import core from './subdomains-flat/core.webp'
import gameFeel from './subdomains-flat/game-feel.webp'
import marketing from './subdomains-flat/marketing.webp'
import music from './subdomains-flat/music.webp'
import narrative from './subdomains-flat/narrative.webp'
import optimization from './subdomains-flat/optimization.webp'
import progression from './subdomains-flat/progression.webp'
import project from './subdomains-flat/project.webp'
import publishing from './subdomains-flat/publishing.webp'
import qa from './subdomains-flat/qa.webp'
import systems from './subdomains-flat/systems.webp'
import { intents, type Offer } from './offers'

// The art picked for each subdomain in Subdomain Illustrations (Clay Morphism), cut out of its white ground.
const picked: Record<string, string> = {
  aesthetics,
  animation,
  music,
  systems,
  optimization,
  narrative,
  core,
  gameFeel,
  progression,
  marketing,
  publishing,
  project,
  qa,
}

export const skills: Offer[] = intents.learn.offers.map((skill) => ({
  ...skill,
  art: picked[skill.id] ?? skill.art,
}))
