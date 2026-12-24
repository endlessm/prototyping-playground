import aesthetics from './origami-flat/aesthetics.webp'
import animation from './origami-flat/animation.webp'
import core from './origami-flat/core.webp'
import gameFeel from './origami-flat/game-feel.webp'
import marketing from './origami-flat/marketing.webp'
import music from './origami-flat/music.webp'
import narrative from './origami-flat/narrative.webp'
import optimization from './origami-flat/optimization.webp'
import progression from './origami-flat/progression.webp'
import project from './origami-flat/project.webp'
import publishing from './origami-flat/publishing.webp'
import qa from './origami-flat/qa.webp'
import systems from './origami-flat/systems.webp'
import { intents, type Offer } from './offers'

// The Origami set from Subdomain Illustrations: the version picked for each skill, cut out with no shadow.
const folded: Record<string, string> = {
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

export const origamiSkills: Offer[] = intents.learn.offers.map((skill) => ({
  ...skill,
  art: folded[skill.id] ?? skill.art,
}))
