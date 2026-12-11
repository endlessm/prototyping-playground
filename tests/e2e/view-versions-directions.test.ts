// View versions, ticket 04: directions and the Next card. Whoever may change
// the prototype writes a version's direction (what the version after it
// should change) and the Next direction (for the version not made yet), and
// makes the next version with New version: a copy of the picked version,
// opened at once, with the Next direction moved onto the version it came
// from. Everyone else, and the deployed site, reads them. The studio runs as
// Ada on a disposable copy of tests/fixtures/view-versions, plus Ben's copy
// of Card Explorations with permanent IDs of its own.
import {
  cpSync,
  existsSync,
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
import { afterAll, beforeAll, beforeEach, describe, expect, test } from 'vitest'
import { useBrowser } from './setup/browser'
import {
  startDevServer,
  startStaticSite,
  type RunningStudio,
} from './setup/studio'

const FIXTURE = 'tests/fixtures/view-versions'
const CARD_FOLDER = 'ada/card-explorations/Card'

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
const writing = (page: Page) =>
  page.getByRole('button', {
    name: /^(Edit direction|Write the direction for|New version)/,
  })
const stored = () =>
  JSON.parse(
    readFileSync(path.join(content, CARD_FOLDER, 'versions.json'), 'utf8'),
  ) as {
    order: string[]
    direction?: Record<string, string>
    next?: string
  }

/** Opens a direction's form, replaces its text and saves it. */
async function writeDirection(page: Page, button: string, text: string) {
  await page.getByRole('button', { name: button, exact: true }).click()
  const field = page.getByRole('dialog').getByRole('textbox')
  await field.waitFor(WAIT)
  await field.fill(text)
  await page.getByRole('button', { name: 'Save', exact: true }).click()
  await page.getByRole('dialog').waitFor({ state: 'detached', ...WAIT })
}

describe('view versions: directions and New version, on the dev server', () => {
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
  // Each scenario starts from the fixture's four versions.
  beforeEach(() => {
    const folder = path.join(content, CARD_FOLDER)
    for (const name of readdirSync(folder))
      if (!existsSync(path.join(FIXTURE, CARD_FOLDER, name)))
        rmSync(path.join(folder, name), { force: true })
    cpSync(
      path.join(FIXTURE, CARD_FOLDER, 'versions.json'),
      path.join(folder, 'versions.json'),
    )
  })
  async function open(page: Page, version: string) {
    await page.goto(address(studio, version))
    await nextText(page).toContain('v05 · Next')
  }

  test('[VER-30] writing the open version’s direction shows it on its card, and empty text removes it', async () => {
    const page = await newPage()
    await open(page, V04)
    expect(await note(page, 'v04').count()).toBe(0)
    await writeDirection(
      page,
      'Edit direction from v04',
      'Warmer rule, thinner line.',
    )
    await noteOf(page, 'v04').toBe(
      'Direction from v04: Warmer rule, thinner line.',
    )
    expect(stored().direction?.[V04]).toBe('Warmer rule, thinner line.')

    // The form opens with the saved text.
    await page
      .getByRole('button', { name: 'Edit direction from v04', exact: true })
      .click()
    const field = page.getByRole('dialog').getByRole('textbox')
    await expect
      .poll(() => field.inputValue(), WAIT)
      .toBe('Warmer rule, thinner line.')
    await field.fill('')
    await page.getByRole('button', { name: 'Save', exact: true }).click()
    await noteOf(page, 'v04').toBeNull()
    expect(stored().direction).not.toHaveProperty(V04)
  }, 180_000)

  test('[VER-31] the Next card’s direction is written in place', async () => {
    const page = await newPage()
    await open(page, V04)
    await nextText(page).toBe(`v05 · Next From v02 ${NEXT} New version`)
    // With a direction written, the button edits it.
    await writeDirection(page, 'Edit direction for v05', 'Round the corners.')
    await nextText(page).toContain('v05 · Next From v02 Round the corners.')
    expect(stored().next).toBe('Round the corners.')
    await writeDirection(page, 'Edit direction for v05', '')
    await nextText(page).toContain('No direction yet')
    expect(stored()).not.toHaveProperty('next')
    expect(
      await page
        .getByRole('button', { name: 'Write the direction for v05' })
        .count(),
    ).toBe(1)
  }, 180_000)

  test('[VER-32] New version copies the picked version, opens it and carries the Next direction', async () => {
    const page = await newPage()
    await open(page, V04)
    await page.getByRole('button', { name: 'New version', exact: true }).click()
    await expect
      .poll(
        () =>
          card(page, 'v05')
            .getByRole('link', { name: 'v05' })
            .getAttribute('aria-current'),
        WAIT,
      )
      .toBe('page')
    const created = stored().order.at(-1)!
    expect(page.url()).toBe(address(studio, created))
    await expect
      .poll(() => page.title(), WAIT)
      .toBe('Card Explorations — Card · v05 — Endless Prototyping Playground')
    // A copy of v02, the picked one.
    await expect
      .poll(
        () =>
          page
            .frameLocator('[data-preview-session] iframe[data-preview-frame]')
            .getByRole('heading', { name: 'Card v02' })
            .count(),
        WAIT,
      )
      .toBe(1)
    await noteOf(page, 'v02').toBe(`Direction from v02: ${NEXT}`)
    await nextText(page).toBe(
      'v06 · Next From v02 No direction yet New version',
    )
    expect(stored()).not.toHaveProperty('next')
    expect(
      readFileSync(path.join(content, CARD_FOLDER, 'v05.vue'), 'utf8'),
    ).toContain(`<!-- @studio-id ${created} -->`)
  }, 180_000)

  test('[VER-33] a direction or version that fails to save says why and changes nothing', async () => {
    const page = await newPage()
    await page.route('**/_studio/modules/prototypes/versions', (route) =>
      route.fulfill({
        status: 403,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'You may not change this prototype.' }),
      }),
    )
    await open(page, V04)
    const before = readFileSync(
      path.join(content, CARD_FOLDER, 'versions.json'),
      'utf8',
    )
    await page.getByRole('button', { name: 'New version', exact: true }).click()
    await expect
      .poll(
        () =>
          page
            .getByText('The version wasn’t created', { exact: true })
            .isVisible(),
        WAIT,
      )
      .toBe(true)
    await page
      .getByRole('button', { name: 'Edit direction for v05', exact: true })
      .click()
    await page.getByRole('dialog').getByRole('textbox').fill('Lost.')
    await page.getByRole('button', { name: 'Save', exact: true }).click()
    await expect
      .poll(
        () =>
          page
            .getByText('The direction wasn’t saved', { exact: true })
            .isVisible(),
        WAIT,
      )
      .toBe(true)
    // The form stays open with the text, to try again.
    expect(
      await page.getByRole('dialog').getByRole('textbox').inputValue(),
    ).toBe('Lost.')
    expect(
      readFileSync(path.join(content, CARD_FOLDER, 'versions.json'), 'utf8'),
    ).toBe(before)
    expect(existsSync(path.join(content, CARD_FOLDER, 'v05.vue'))).toBe(false)
  }, 180_000)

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
