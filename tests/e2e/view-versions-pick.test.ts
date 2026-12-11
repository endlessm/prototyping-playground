// View versions, ticket 03: Pick, Reject and back to the running on the open
// version's card, saved to the view's versions.json through the Prototypes
// module's handler. The studio runs as Ada on a disposable copy of
// tests/fixtures/view-versions: Card Explorations (Ada's), whose Card has
// four versions (v02 picked, v03 rejected), plus Ben's copy of it with
// permanent IDs of its own, for someone who may not change a prototype.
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
const content = mkdtempSync(path.join('.e2e', 'versions-pick-'))
cpSync(FIXTURE, content, { recursive: true })
afterAll(() => {
  rmSync(content, { recursive: true, force: true })
})

// Ben's copy: every permanent ID starts with `vv` in the fixture, so `wb`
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
        readFileSync(source, 'utf8').replace(/\bvv([a-z0-9]{14})\b/g, 'wb$1'),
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
const BENS = 'wb00000000000001'
const CARD = {
  v01: 'vvc1000000000001',
  v02: 'vvc2000000000001',
  v03: 'vvc3000000000001',
  v04: 'vvc4000000000001',
}
const WAIT = { timeout: 60_000 }

const address = (
  studio: RunningStudio,
  artifact: string,
  prototype = PROTOTYPE,
) => `${studio.url}prototypes/${prototype}/artifacts/${artifact}`
const strip = (page: Page) => page.getByRole('region', { name: /^Versions/ })
const card = (page: Page, name: string): Locator =>
  strip(page).locator(`[data-version="${name}"]`)
const mark = (page: Page, name: string, status: string) =>
  expect
    .poll(
      () => card(page, name).getByRole('img', { name: status }).count(),
      WAIT,
    )
    .toBe(1)
const button = (page: Page, name: string, label: 'Pick' | 'Reject') =>
  card(page, name).getByRole('button', { name: label, exact: true })
const counts = (page: Page) =>
  expect.poll(
    async () =>
      (
        await strip(page)
          .getByRole('group', { name: 'Filter versions' })
          .getByRole('button')
          .allTextContents()
      ).map((text) => text.replace(/\s+/g, ' ').trim()),
    WAIT,
  )
const stored = () =>
  JSON.parse(
    readFileSync(path.join(content, CARD_FOLDER, 'versions.json'), 'utf8'),
  ) as { status?: Record<string, string> }
const statusControls = (page: Page) =>
  page.getByRole('button', { name: /^(Pick|Reject)$/ })

describe('view versions: Pick, Reject and back to the running, on the dev server', () => {
  const browserPage = useBrowser()
  // Nuxt DevTools' button floats over the bottom of the window, where the
  // open card's controls sit at this size; it isn't the studio's.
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
  // Each scenario starts from the fixture's statuses.
  beforeEach(() => {
    cpSync(
      path.join(FIXTURE, CARD_FOLDER, 'versions.json'),
      path.join(content, CARD_FOLDER, 'versions.json'),
    )
  })
  async function openAs(page: Page, version: string) {
    await page.goto(address(studio, version))
    await mark(page, 'v02', 'Picked')
    // Rejected and not open, v03 is a folded tab.
    await expect
      .poll(
        () =>
          card(page, 'v03').getByRole('button', { name: 'Unfold v03' }).count(),
        WAIT,
      )
      .toBe(1)
  }

  test('[VER-20] picking the open version puts the previous pick back in the running', async () => {
    const page = await newPage()
    await openAs(page, CARD.v04)
    const pick = button(page, 'v04', 'Pick')
    expect(await pick.getAttribute('aria-pressed')).toBe('false')
    expect(
      await button(page, 'v04', 'Reject').getAttribute('aria-pressed'),
    ).toBe('false')
    // Only the open card has them.
    expect(await statusControls(page).count()).toBe(2)
    await pick.click()
    await mark(page, 'v04', 'Picked')
    await mark(page, 'v02', 'In the running')
    await expect
      .poll(() => pick.getAttribute('aria-pressed'), WAIT)
      .toBe('true')
    await counts(page).toEqual(['In the running 2', 'Picked 1', 'Rejected 1'])
    // The strip changes before the file does.
    await expect
      .poll(() => stored().status, WAIT)
      .toEqual({
        [CARD.v03]: 'rejected',
        [CARD.v04]: 'picked',
      })
  }, 180_000)

  test('[VER-21] a picked version goes back to the running, and so does a rejected one', async () => {
    const page = await newPage()
    await openAs(page, CARD.v02)
    const pick = button(page, 'v02', 'Pick')
    // Pressed: pressing it again puts the version back in the running.
    expect(await pick.getAttribute('aria-pressed')).toBe('true')
    await pick.click()
    await mark(page, 'v02', 'In the running')
    await counts(page).toEqual(['In the running 3', 'Picked 0', 'Rejected 1'])

    await page.goto(address(studio, CARD.v03))
    const reject = button(page, 'v03', 'Reject')
    await expect
      .poll(() => reject.getAttribute('aria-pressed'), WAIT)
      .toBe('true')
    await reject.click()
    await mark(page, 'v03', 'In the running')
    await counts(page).toEqual(['In the running 4', 'Picked 0', 'Rejected 0'])
    await expect.poll(() => stored().status, WAIT).toBeUndefined()
  }, 180_000)

  test('[VER-22] rejecting a version folds it once another version is open', async () => {
    const page = await newPage()
    await openAs(page, CARD.v01)
    await button(page, 'v01', 'Reject').click()
    await mark(page, 'v01', 'Rejected')
    // The open card stays unfolded.
    expect(
      await card(page, 'v01')
        .getByRole('link', { name: 'v01' })
        .getAttribute('aria-current'),
    ).toBe('page')
    await counts(page).toEqual(['In the running 1', 'Picked 1', 'Rejected 2'])
    await card(page, 'v04').getByRole('link').click()
    await expect
      .poll(
        () =>
          card(page, 'v01').getByRole('button', { name: 'Unfold v01' }).count(),
        WAIT,
      )
      .toBe(1)
    // The strip changes before the file does.
    await expect
      .poll(() => stored().status, WAIT)
      .toEqual({
        [CARD.v01]: 'rejected',
        [CARD.v02]: 'picked',
        [CARD.v03]: 'rejected',
      })
  }, 180_000)

  test('[VER-23] a status that fails to save says why and changes nothing', async () => {
    const page = await newPage()
    await page.route('**/_studio/modules/prototypes/versions', (route) =>
      route.fulfill({
        status: 403,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'You may not change this prototype.' }),
      }),
    )
    await openAs(page, CARD.v04)
    await button(page, 'v04', 'Pick').click()
    await expect
      .poll(
        () =>
          page
            .getByText('The status wasn’t saved', { exact: true })
            .isVisible(),
        WAIT,
      )
      .toBe(true)
    expect(
      await page
        .getByText('You may not change this prototype.', { exact: true })
        .isVisible(),
    ).toBe(true)
    expect(await button(page, 'v04', 'Pick').getAttribute('aria-pressed')).toBe(
      'false',
    )
    await mark(page, 'v02', 'Picked')
    expect(stored().status?.[CARD.v02]).toBe('picked')
  }, 180_000)

  test('[VER-24] someone who may not change the prototype sees the statuses without the controls', async () => {
    const page = await newPage()
    await page.goto(address(studio, 'wbc4000000000001', BENS))
    await mark(page, 'v02', 'Picked')
    await mark(page, 'v04', 'In the running')
    await expect
      .poll(
        () => card(page, 'v04').getByRole('link').getAttribute('aria-current'),
        WAIT,
      )
      .toBe('page')
    expect(await statusControls(page).count()).toBe(0)
  }, 180_000)
})

describe('view versions: statuses in the static build', () => {
  const newPage = useBrowser()
  let site: RunningStudio
  beforeAll(async () => {
    site = await startStaticSite('/studio-versions-pick/', env)
  })
  afterAll(async () => {
    await site?.stop()
  })

  test('[VER-25] the built site shows the statuses read-only', async () => {
    const page = await newPage()
    await page.goto(address(site, CARD.v04))
    await mark(page, 'v02', 'Picked')
    await mark(page, 'v04', 'In the running')
    await expect
      .poll(
        () => card(page, 'v04').getByRole('link').getAttribute('aria-current'),
        WAIT,
      )
      .toBe('page')
    expect(await statusControls(page).count()).toBe(0)
  }, 180_000)
})
