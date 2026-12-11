// View versions, ticket 04: directions and the Next card, read in the strip.
// Agents and `yarn studio versions` write directions and make versions (the
// handler and the command have their own tests); the page only shows them,
// to everyone, the deployed site included. The studio runs as Ada on a
// disposable copy of tests/fixtures/view-versions, plus Ben's copy of Card
// Explorations with permanent IDs of its own.
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import path from 'node:path'
import type { Locator, Page } from 'playwright'
import { afterAll, beforeAll, describe, expect, test } from 'vitest'
import { useBrowser } from './setup/browser'
import {
  startDevServer,
  startStaticSite,
  type RunningStudio,
} from './setup/studio'

const FIXTURE = 'tests/fixtures/view-versions'

mkdirSync('.e2e', { recursive: true })
const content = mkdtempSync(path.join('.e2e', 'versions-directions-'))
cpSync(FIXTURE, content, { recursive: true })
afterAll(() => {
  rmSync(content, { recursive: true, force: true })
})

// Ben's copy: every permanent ID starts with `vv` in the fixture, so `wd`
// gives the copy IDs nothing else holds. Comments stay behind.
function copyForBen(from: string, to: string) {
  mkdirSync(to, { recursive: true })
  for (const name of readdirSync(from)) {
    if (name.startsWith('.')) continue
    const source = path.join(from, name)
    const target = path.join(to, name)
    if (statSync(source).isDirectory()) copyForBen(source, target)
    else
      writeFileSync(
        target,
        readFileSync(source, 'utf8').replace(/\bvv([a-z0-9]{14})\b/g, 'wd$1'),
      )
  }
}
copyForBen(
  path.join(FIXTURE, 'ada/card-explorations'),
  path.join(content, 'ben/card-explorations'),
)
const benMeta = path.join(content, 'ben/card-explorations/meta.json')
writeFileSync(
  benMeta,
  `${JSON.stringify(
    {
      ...JSON.parse(readFileSync(benMeta, 'utf8')),
      title: 'Ben’s cards',
      ownerContributorId: 'ben0000000000002',
    },
    null,
    2,
  )}\n`,
)

const env = {
  STUDIO_PROTOTYPES: content.split(path.sep).join('/'),
  STUDIO_CONTRIBUTORS: 'tests/fixtures/contributors',
  GIT_CONFIG_COUNT: '2',
  GIT_CONFIG_KEY_0: 'user.name',
  GIT_CONFIG_VALUE_0: 'Ada Lovelace',
  GIT_CONFIG_KEY_1: 'user.email',
  GIT_CONFIG_VALUE_1: 'ada@endless.example',
  STUDIO_GITHUB: '',
}

const PROTOTYPE = 'vv00000000000001'
const BENS = 'wd00000000000001'
const V04 = 'vvc4000000000001'
const NEXT = "Move the rule over the card's bottom edge, inset from its sides."
const WAIT = { timeout: 60_000 }

const address = (
  studio: RunningStudio,
  artifact: string,
  prototype = PROTOTYPE,
) => `${studio.url}prototypes/${prototype}/artifacts/${artifact}`
const strip = (page: Page) => page.getByRole('region', { name: /^Versions/ })
const card = (page: Page, name: string): Locator =>
  strip(page).locator(`[data-version="${name}"]`)
const nextCard = (page: Page) => card(page, 'next')
const note = (page: Page, name: string) =>
  card(page, name).getByRole('button', { name: /^Direction from / })
const noteOf = (page: Page, name: string) =>
  expect.poll(async () => {
    const found = note(page, name)
    return (await found.count()) ? found.getAttribute('aria-label') : null
  }, WAIT)
const nextText = (page: Page) =>
  expect.poll(
    async () => (await nextCard(page).innerText()).replace(/\s+/g, ' ').trim(),
    WAIT,
  )
// The controls an earlier round had for writing directions and making a
// version; none is left.
const writing = (page: Page) =>
  page.getByRole('button', {
    name: /^(Edit direction|Write the direction for|New version)/,
  })

describe('view versions: directions on the dev server', () => {
  const browserPage = useBrowser()
  // Nuxt DevTools' button floats over the bottom of the window, where the
  // strip's controls sit at this size; it isn't the studio's.
  const newPage = async () => {
    const page = await browserPage()
    await page.addInitScript(() => {
      addEventListener('DOMContentLoaded', () => {
        const style = document.createElement('style')
        style.textContent = '#nuxt-devtools-container { display: none }'
        document.head.append(style)
      })
    })
    return page
  }
  let studio: RunningStudio
  beforeAll(async () => {
    studio = await startDevServer(env)
  })
  afterAll(async () => {
    await studio?.stop()
  })

  test('[VER-34] someone who may not change the prototype reads the directions without the controls', async () => {
    const page = await newPage()
    await page.goto(address(studio, 'wdc4000000000001', BENS))
    await nextText(page).toBe(`v05 · Next From v02 ${NEXT}`)
    await noteOf(page, 'v01').toBe('Direction from v01: Make the art bigger.')
    expect(await writing(page).count()).toBe(0)
  }, 180_000)
})

describe('view versions: directions in the static build', () => {
  const newPage = useBrowser()
  let site: RunningStudio
  beforeAll(async () => {
    site = await startStaticSite('/studio-versions-directions/', env)
  })
  afterAll(async () => {
    await site?.stop()
  })

  test('[VER-35] the built site shows the directions and the Next card read-only', async () => {
    const page = await newPage()
    await page.goto(address(site, V04))
    await nextText(page).toBe(`v05 · Next From v02 ${NEXT}`)
    await noteOf(page, 'v01').toBe('Direction from v01: Make the art bigger.')
    expect(await writing(page).count()).toBe(0)
  }, 180_000)
})
