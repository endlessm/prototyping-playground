// View versions, ticket 02: the Versions strip under a versioned view's
// stage, read-only, and Newer/Older in the page's top bar. The studio runs
// as Ada on a disposable copy of tests/fixtures/view-versions: Card
// Explorations, whose Card has four versions (v02 picked, v03 rejected,
// directions on v01 and v03, a next direction) and whose Badge has two,
// none picked, no next direction. Notes is a plain view.
import { cpSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs'
import path from 'node:path'
import type { Locator, Page } from 'playwright'
import { afterAll, beforeAll, describe, expect, test } from 'vitest'
import { useBrowser } from './setup/browser'
import {
  startDevServer,
  startStaticSite,
  type RunningStudio,
} from './setup/studio'

mkdirSync('.e2e', { recursive: true })
const content = mkdtempSync(path.join('.e2e', 'versions-strip-'))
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
const FULL = 'vvs2000000000001'
const BADGE_V02 = 'vvb2000000000001'
const NOTES = 'vv0n000000000001'
const WAIT = { timeout: 60_000 }

const address = (studio: RunningStudio, artifact: string) =>
  `${studio.url}prototypes/${PROTOTYPE}/artifacts/${artifact}`
const strip = (page: Page) => page.getByRole('region', { name: /^Versions/ })
const cards = (page: Page) => strip(page).locator('[data-version]')
const order = (page: Page) =>
  expect.poll(
    () =>
      cards(page).evaluateAll((items) =>
        items.map((item) => item.getAttribute('data-version')),
      ),
    WAIT,
  )
const card = (page: Page, name: string): Locator =>
  strip(page).locator(`[data-version="${name}"]`)
const filter = (page: Page, name: RegExp) =>
  strip(page)
    .getByRole('group', { name: 'Filter versions' })
    .getByRole('button', { name })
const artifactOf = (url: string) => url.split('/artifacts/')[1]
const opens = (page: Page, id: string) =>
  expect.poll(() => artifactOf(page.url()), WAIT).toBe(id)

function sharedScenarios(
  studio: () => RunningStudio,
  newPage: () => Promise<Page>,
) {
  test('[VER-10] the strip lists the versions newest first after the Next card, with a count and status marks', async () => {
    const page = await newPage()
    await page.goto(address(studio(), CARD.v02))
    await expect
      .poll(
        async () =>
          (await strip(page).getByRole('heading').textContent())?.trim(),
        WAIT,
      )
      .toMatch(/^Versions\s*4$/)
    await order(page).toEqual(['next', 'v04', 'v03', 'v02', 'v01'])
    const next = card(page, 'next')
    expect(await next.textContent()).toContain('v05')
    expect(await next.textContent()).toContain('Next')
    expect(await next.textContent()).toContain(
      "Move the rule over the card's bottom edge, inset from its sides.",
    )
    // The open version is the current one; each card opens its version.
    const open = card(page, 'v02').getByRole('link', { name: /v02/ })
    expect(await open.getAttribute('aria-current')).toBe('page')
    expect(
      await card(page, 'v04').getByRole('link').getAttribute('href'),
    ).toMatch(new RegExp(`/artifacts/${CARD.v04}$`))
    expect(
      await card(page, 'v02').getByRole('img', { name: 'Picked' }).count(),
    ).toBe(1)
    expect(
      await card(page, 'v04')
        .getByRole('img', { name: 'In the running' })
        .count(),
    ).toBe(1)
    expect(
      await card(page, 'v01')
        .getByRole('img', { name: 'Direction from v01: Make the art bigger.' })
        .count(),
    ).toBe(1)
    // Each card is a live picture of its version.
    await expect
      .poll(
        () =>
          card(page, 'v04')
            .locator('iframe')
            .contentFrame()
            .getByRole('heading', { name: 'Card v04' })
            .isVisible(),
        { timeout: 120_000 },
      )
      .toBe(true)
    // Read-only for now: nothing on the open card changes a status.
    expect(
      await strip(page)
        .getByRole('button', { name: /^(Pick|Reject)$/ })
        .count(),
    ).toBe(0)
  }, 180_000)

  test('[VER-11] a rejected version is folded to a tab that unfolds and folds again', async () => {
    const page = await newPage()
    await page.goto(address(studio(), CARD.v02))
    const tab = card(page, 'v03').getByRole('button', { name: 'Unfold v03' })
    await expect
      .poll(() => tab.getAttribute('aria-expanded'), WAIT)
      .toBe('false')
    expect(await card(page, 'v03').getByRole('link').count()).toBe(0)
    await tab.click()
    await expect
      .poll(
        () =>
          card(page, 'v03').getByRole('img', { name: 'Rejected' }).isVisible(),
        WAIT,
      )
      .toBe(true)
    expect(
      await card(page, 'v03')
        .getByRole('img', { name: /^Direction from v03: Too dark/ })
        .count(),
    ).toBe(1)
    await card(page, 'v03').getByRole('button', { name: 'Fold v03' }).click()
    await expect
      .poll(() => card(page, 'v03').getByRole('link').count(), WAIT)
      .toBe(0)
    // The open version is never folded, even when rejected.
    await page.goto(address(studio(), CARD.v03))
    await expect
      .poll(
        () =>
          card(page, 'v03')
            .getByRole('link', { name: /v03/ })
            .getAttribute('aria-current'),
        WAIT,
      )
      .toBe('page')
  }, 180_000)

  test('[VER-12] the status toggles count the versions and show one status at a time', async () => {
    const page = await newPage()
    await page.goto(address(studio(), CARD.v02))
    const running = filter(page, /^In the running\s*2$/)
    const picked = filter(page, /^Picked\s*1$/)
    const rejected = filter(page, /^Rejected\s*1$/)
    await expect.poll(() => running.isVisible(), WAIT).toBe(true)
    await running.click()
    expect(await running.getAttribute('aria-pressed')).toBe('true')
    await order(page).toEqual(['next', 'v04', 'v01'])
    await picked.click()
    expect(await running.getAttribute('aria-pressed')).toBe('false')
    await order(page).toEqual(['next', 'v02'])
    await rejected.click()
    await order(page).toEqual(['next', 'v03'])
    await rejected.click()
    await order(page).toEqual(['next', 'v04', 'v03', 'v02', 'v01'])
  }, 180_000)

  test('[VER-13] Newer and Older version, and the arrow keys in the strip, step through the versions', async () => {
    const page = await newPage()
    await page.goto(address(studio(), CARD.v02))
    const newer = page.getByRole('button', { name: 'Newer version' })
    const older = page.getByRole('button', { name: 'Older version' })
    await expect.poll(() => newer.isEnabled(), WAIT).toBe(true)
    await newer.click()
    await opens(page, CARD.v03)
    await older.click()
    await older.click()
    await opens(page, CARD.v01)
    expect(await older.isDisabled()).toBe(true)
    // From a named state, the steps are its version's.
    await page.goto(address(studio(), FULL))
    await expect.poll(() => newer.isEnabled(), WAIT).toBe(true)
    await newer.click()
    await opens(page, CARD.v03)
    await expect
      .poll(
        () =>
          card(page, 'v03')
            .getByRole('link', { name: /v03/ })
            .getAttribute('aria-current'),
        WAIT,
      )
      .toBe('page')
    await newer.click()
    await opens(page, CARD.v04)
    expect(await newer.isDisabled()).toBe(true)

    // In the strip, newest first: right is older, left is newer.
    await card(page, 'v04').getByRole('link').focus()
    await page.keyboard.press('ArrowRight')
    await opens(page, CARD.v03)
    await page.keyboard.press('ArrowRight')
    await opens(page, CARD.v02)
    await expect
      .poll(() =>
        page.evaluate(() =>
          document.activeElement
            ?.closest('[data-version]')
            ?.getAttribute('data-version'),
        ),
      )
      .toBe('v02')
    await page.keyboard.press('ArrowLeft')
    await opens(page, CARD.v03)
  }, 180_000)

  test('[VER-14] hiding the strip is remembered by the browser', async () => {
    const page = await newPage()
    await page.goto(address(studio(), CARD.v02))
    await expect.poll(() => strip(page).isVisible(), WAIT).toBe(true)
    await page.getByRole('button', { name: 'Hide versions' }).click()
    await expect.poll(() => strip(page).count(), WAIT).toBe(0)
    await page.reload()
    await expect
      .poll(
        () => page.getByRole('button', { name: 'Show versions' }).isVisible(),
        WAIT,
      )
      .toBe(true)
    expect(await strip(page).count()).toBe(0)
    await page.getByRole('button', { name: 'Show versions' }).click()
    await expect.poll(() => strip(page).isVisible(), WAIT).toBe(true)
  }, 180_000)

  test('[VER-15] a view with no next direction says so, and a plain view has no strip', async () => {
    const page = await newPage()
    await page.goto(address(studio(), BADGE_V02))
    await order(page).toEqual(['next', 'v02', 'v01'])
    expect(await card(page, 'next').textContent()).toContain('v03')
    expect(await card(page, 'next').textContent()).toContain('No direction yet')
    await page.goto(address(studio(), NOTES))
    await expect
      .poll(() => page.getByText('Notes', { exact: true }).first().isVisible())
      .toBe(true)
    expect(await strip(page).count()).toBe(0)
    expect(
      await page.getByRole('button', { name: 'Newer version' }).count(),
    ).toBe(0)
  }, 180_000)
}

describe('view versions: the strip, on the dev server', () => {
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

describe('view versions: the strip, in the static build', () => {
  const newPage = useBrowser()
  let site: RunningStudio
  beforeAll(async () => {
    site = await startStaticSite('/studio-versions-strip/', env)
  })
  afterAll(async () => {
    await site?.stop()
  })

  sharedScenarios(() => site, newPage)
})
