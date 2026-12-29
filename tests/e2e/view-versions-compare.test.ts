// View versions, ticket 06: Compare. A toggle on the open version's card
// splits the stage into two live frames, the open version and another one,
// chosen from the strip. The studio runs as Ada on a disposable copy of
// tests/fixtures/view-versions: Card Explorations, whose Card has four
// versions (v02 picked, v03 rejected) and whose Badge has two, none picked.
// Compare reads only, so it works the same on the built site.
import { cpSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs'
import path from 'node:path'
import type { Page } from 'playwright'
import { afterAll, beforeAll, describe, expect, test } from 'vitest'
import { useBrowser } from './setup/browser'
import {
  startDevServer,
  startStaticSite,
  type RunningStudio,
} from './setup/studio'

mkdirSync('.e2e', { recursive: true })
const content = mkdtempSync(path.join('.e2e', 'versions-compare-'))
cpSync('tests/fixtures/view-versions', content, { recursive: true })
afterAll(() => {
  rmSync(content, { recursive: true, force: true })
})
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
const CARD = {
  v01: 'vvc1000000000001',
  v02: 'vvc2000000000001',
  v03: 'vvc3000000000001',
  v04: 'vvc4000000000001',
}
const BADGE_V02 = 'vvb2000000000001'
const WAIT = { timeout: 60_000 }
const LIVE = { timeout: 120_000 }

const address = (studio: RunningStudio, artifact: string) =>
  `${studio.url}prototypes/${PROTOTYPE}/artifacts/${artifact}`
const strip = (page: Page) => page.getByRole('region', { name: /^Versions/ })
const card = (page: Page, name: string) =>
  strip(page).locator(`[data-version="${name}"]`)
const compare = (page: Page) =>
  strip(page).getByRole('button', { name: 'Compare', exact: true })
// The stage's frames: a view's page has a preview session, the strip's
// pictures don't.
const stageFrames = (page: Page) =>
  page.locator('[data-preview-session] iframe[data-preview-frame]')
const compared = (page: Page) =>
  page.getByRole('region', { name: /^Compared version/ })
const shows = (page: Page, frame: number, heading: string) =>
  expect
    .poll(
      () =>
        stageFrames(page)
          .nth(frame)
          .contentFrame()
          .getByRole('heading', { name: heading })
          .isVisible(),
      LIVE,
    )
    .toBe(true)
const artifactOf = (url: string) => url.split('/artifacts/')[1]

function sharedScenarios(
  studio: () => RunningStudio,
  newPage: () => Promise<Page>,
) {
  test('[VER-50] Compare on the open card shows the open version beside the picked one, both live', async () => {
    const page = await newPage()
    await page.goto(address(studio(), CARD.v04))
    await expect.poll(() => compare(page).isVisible(), WAIT).toBe(true)
    expect(await compare(page).getAttribute('aria-pressed')).toBe('false')
    expect(await stageFrames(page).count()).toBe(1)
    // Only the open card has it.
    expect(
      await card(page, 'v02')
        .getByRole('button', { name: 'Compare', exact: true })
        .count(),
    ).toBe(0)

    await compare(page).click()
    expect(await compare(page).getAttribute('aria-pressed')).toBe('true')
    await expect.poll(() => stageFrames(page).count(), WAIT).toBe(2)
    await expect
      .poll(() => compared(page).getAttribute('aria-label'), WAIT)
      .toBe('Compared version v02')
    await shows(page, 0, 'Card v04')
    await shows(page, 1, 'Card v02')
    // Side by side, the open version on the left.
    const [left, right] = await Promise.all([
      stageFrames(page).nth(0).boundingBox(),
      stageFrames(page).nth(1).boundingBox(),
    ])
    expect(left && right && left.x + left.width <= right.x + 1).toBe(true)
    expect(Math.abs((left?.y ?? 0) - (right?.y ?? 0))).toBeLessThan(60)
  }, 240_000)

  test('[VER-51] with the picked version open, Compare shows the nearest newer one that isn’t rejected; with the newest open and none picked, the next older', async () => {
    const page = await newPage()
    await page.goto(address(studio(), CARD.v02))
    await expect.poll(() => compare(page).isVisible(), WAIT).toBe(true)
    await compare(page).click()
    await expect
      .poll(() => compared(page).getAttribute('aria-label'), WAIT)
      .toBe('Compared version v04')
    await shows(page, 1, 'Card v04')

    // Another view starts without Compare.
    await page.goto(address(studio(), BADGE_V02))
    await expect.poll(() => compare(page).isVisible(), WAIT).toBe(true)
    expect(await compare(page).getAttribute('aria-pressed')).toBe('false')
    await compare(page).click()
    await expect
      .poll(() => compared(page).getAttribute('aria-label'), WAIT)
      .toBe('Compared version v01')
    await shows(page, 1, 'Badge v01')
  }, 240_000)

  test('[VER-52] while comparing, a card in the strip switches the second frame and the open version stays', async () => {
    const page = await newPage()
    await page.goto(address(studio(), CARD.v04))
    await expect.poll(() => compare(page).isVisible(), WAIT).toBe(true)
    await compare(page).click()
    await expect
      .poll(() => compared(page).getAttribute('aria-label'), WAIT)
      .toBe('Compared version v02')
    await card(page, 'v01').getByRole('link').click()
    await expect
      .poll(() => compared(page).getAttribute('aria-label'), WAIT)
      .toBe('Compared version v01')
    await shows(page, 1, 'Card v01')
    expect(artifactOf(page.url())).toBe(CARD.v04)
    await shows(page, 0, 'Card v04')
    // A folded version unfolds first, then compares.
    await card(page, 'v03').getByRole('button', { name: 'Unfold v03' }).click()
    await card(page, 'v03').getByRole('link').click()
    await expect
      .poll(() => compared(page).getAttribute('aria-label'), WAIT)
      .toBe('Compared version v03')
    expect(artifactOf(page.url())).toBe(CARD.v04)

    // Stepping the open version from the strip keeps comparing; it never
    // compares with itself.
    await card(page, 'v04').getByRole('link').focus()
    await page.keyboard.press('ArrowRight')
    await expect.poll(() => artifactOf(page.url()), WAIT).toBe(CARD.v03)
    await expect
      .poll(() => compared(page).getAttribute('aria-label'), WAIT)
      .toBe('Compared version v02')
    expect(await compare(page).getAttribute('aria-pressed')).toBe('true')
  }, 240_000)

  test('[VER-53] Compare again, or Stop comparing, leaves Compare and the stage shows the open version alone', async () => {
    const page = await newPage()
    await page.goto(address(studio(), CARD.v04))
    await expect.poll(() => compare(page).isVisible(), WAIT).toBe(true)
    await compare(page).click()
    await expect.poll(() => stageFrames(page).count(), WAIT).toBe(2)
    await compare(page).click()
    await expect.poll(() => stageFrames(page).count(), WAIT).toBe(1)
    expect(await compared(page).count()).toBe(0)
    expect(await compare(page).getAttribute('aria-pressed')).toBe('false')
    // Out of Compare, a card opens its version again.
    await card(page, 'v01').getByRole('link').click()
    await expect.poll(() => artifactOf(page.url()), WAIT).toBe(CARD.v01)

    // With the strip hidden, the second frame's own button still leaves.
    await compare(page).click()
    await expect.poll(() => stageFrames(page).count(), WAIT).toBe(2)
    await page.getByRole('button', { name: 'Hide versions' }).click()
    await compared(page).getByRole('button', { name: 'Stop comparing' }).click()
    await expect.poll(() => stageFrames(page).count(), WAIT).toBe(1)
    await shows(page, 0, 'Card v01')
    await page.getByRole('button', { name: 'Show versions' }).click()
  }, 240_000)
}

describe('view versions: Compare, on the dev server', () => {
  const newPage = useBrowser()
  let studio: RunningStudio
  beforeAll(async () => {
    studio = await startDevServer(env)
  })
  afterAll(async () => {
    await studio?.stop()
  })

  sharedScenarios(() => studio, newPage)
})

describe('view versions: Compare, in the static build', () => {
  const newPage = useBrowser()
  let site: RunningStudio
  beforeAll(async () => {
    site = await startStaticSite('/studio-versions-compare/', env)
  })
  afterAll(async () => {
    await site?.stop()
  })

  sharedScenarios(() => site, newPage)
})
