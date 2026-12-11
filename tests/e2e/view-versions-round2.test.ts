// View versions, round 2 of the designer's feedback on the strip: the filter
// toggles carry the same status marks as the cards, a rejected version shows
// its mark folded or not, the page no longer writes directions or makes
// versions (agents do), and Pick, Reject and Put back show their result at
// once, before the file is written, rolling back when the save fails. The
// studio runs as Ada on a disposable copy of tests/fixtures/view-versions:
// Card Explorations, whose Card has four versions (v02 picked, v03 rejected,
// directions on v01 and v03, a next direction).
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import path from 'node:path'
import type { Locator, Page } from 'playwright'
import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  test,
} from 'vitest'
import { useBrowser } from './setup/browser'
import { startDevServer, type RunningStudio } from './setup/studio'

const FIXTURE = 'tests/fixtures/view-versions'
const CARD_FOLDER = 'ada/card-explorations/Card'

mkdirSync('.e2e', { recursive: true })
const content = mkdtempSync(path.join('.e2e', 'versions-round2-'))
cpSync(FIXTURE, content, { recursive: true })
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
const NEXT = "Move the rule over the card's bottom edge, inset from its sides."
const WAIT = { timeout: 60_000 }
// How soon a pressed status must show: well before the delayed save lands.
const AT_ONCE = { timeout: 500, intervals: [50] }
const SAVE_DELAY = 3000

const address = (studio: RunningStudio, artifact: string) =>
  `${studio.url}prototypes/${PROTOTYPE}/artifacts/${artifact}`
const strip = (page: Page) => page.getByRole('region', { name: /^Versions/ })
const card = (page: Page, name: string): Locator =>
  strip(page).locator(`[data-version="${name}"]`)
const filters = (page: Page) =>
  strip(page).getByRole('group', { name: 'Filter versions' })
const filter = (page: Page, name: RegExp) =>
  filters(page).getByRole('button', { name })
const button = (page: Page, name: string, label: 'Pick' | 'Reject') =>
  card(page, name).getByRole('button', { name: label, exact: true })
const marked = (page: Page, name: string, status: string) =>
  card(page, name).getByRole('img', { name: status }).count()
const counts = (page: Page) =>
  filters(page)
    .getByRole('button')
    .allTextContents()
    .then((texts) => texts.map((text) => text.replace(/\s+/g, ' ').trim()))
const order = (page: Page) =>
  strip(page)
    .locator('[data-version]')
    .evaluateAll((items) =>
      items.map((item) => item.getAttribute('data-version')),
    )
// The strip's own announcement; the cards' pictures have statuses of their
// own while they load.
const announcement = (page: Page) =>
  strip(page).locator('p.sr-only[role="status"]').textContent()
const stored = () =>
  JSON.parse(
    readFileSync(path.join(content, CARD_FOLDER, 'versions.json'), 'utf8'),
  ) as { status?: Record<string, string> }
/** A status mark's drawing: its icon and colours, to tell marks apart. */
const drawing = (mark: Locator) =>
  mark.evaluate((element) =>
    [element, ...element.querySelectorAll('*')].map((part) => {
      const style = getComputedStyle(part)
      return [
        [...part.classList].filter((name) => name.startsWith('i-')).join(' '),
        style.backgroundColor,
        style.color,
      ].join('|')
    }),
  )
const writing = (page: Page) =>
  page.getByRole('button', {
    name: /^(Edit direction|Write the direction for|New version)/,
  })

/** Holds every status save for a while, then lets it through. */
let holding: Page | undefined
async function slowSaves(page: Page, answer?: () => object) {
  holding = page
  await page.route('**/_studio/modules/prototypes/versions', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, SAVE_DELAY))
    if (answer) await route.fulfill(answer())
    else await route.continue()
  })
}

describe('view versions: round 2 of the strip, on the dev server', () => {
  const browserPage = useBrowser()
  // Nuxt DevTools' button floats over the bottom of the window, where the
  // open card's controls sit; it isn't the studio's.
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
  // A save still held when a scenario ends lands before the next one starts.
  afterEach(async () => {
    await holding?.unrouteAll({ behavior: 'wait' })
    holding = undefined
  })
  // Each scenario starts from the fixture's statuses.
  beforeEach(() => {
    cpSync(
      path.join(FIXTURE, CARD_FOLDER, 'versions.json'),
      path.join(content, CARD_FOLDER, 'versions.json'),
    )
  })
  async function open(page: Page, version: string) {
    await page.goto(address(studio, version))
    await expect.poll(() => marked(page, 'v02', 'Picked'), WAIT).toBe(1)
  }

  test('[VER-80] each filter toggle carries its status’s mark, drawn as on the cards', async () => {
    const page = await newPage()
    await open(page, CARD.v01)
    await card(page, 'v03')
      .getByRole('button', { name: /^Unfold v03/ })
      .click()
    for (const [status, label, name] of [
      ['running', 'In the running', 'v04'],
      ['picked', 'Picked', 'v02'],
      ['rejected', 'Rejected', 'v03'],
    ] as const) {
      const toggle = filter(page, new RegExp(`^${label}\\s*\\d+$`))
      const mark = toggle.locator(`[data-version-mark="${status}"]`)
      await expect.poll(() => mark.count(), WAIT).toBe(1)
      // It decorates: the toggle's name stays the status and its count.
      expect(await mark.getAttribute('aria-hidden')).toBe('true')
      const onCard = card(page, name).getByRole('img', { name: label })
      expect(await drawing(mark)).toEqual(await drawing(onCard))
    }
    // Picked stands apart, filled in the accent.
    const picked = await drawing(
      filters(page).locator('[data-version-mark="picked"]'),
    )
    const running = await drawing(
      filters(page).locator('[data-version-mark="running"]'),
    )
    expect(picked).not.toEqual(running)
    expect(picked.some((part) => /rgb\(/.test(part.split('|')[1]!))).toBe(true)
  }, 180_000)

  test('[VER-81] a rejected version shows its mark on its card and on its folded tab', async () => {
    const page = await newPage()
    await open(page, CARD.v04)
    const tab = card(page, 'v03').getByRole('button', {
      name: 'Unfold v03, Rejected',
      exact: true,
    })
    await tab.waitFor(WAIT)
    expect(
      await tab.locator('[data-version-mark="rejected"]').isVisible(),
    ).toBe(true)
    await tab.click()
    await expect.poll(() => marked(page, 'v03', 'Rejected'), WAIT).toBe(1)
    expect(
      await card(page, 'v03')
        .getByRole('img', { name: 'Rejected' })
        .isVisible(),
    ).toBe(true)
  }, 180_000)

  test('[VER-82] the owner reads directions and the Next card, with no way to write them or make a version', async () => {
    const page = await newPage()
    await open(page, CARD.v04)
    await expect.poll(() => button(page, 'v04', 'Pick').count(), WAIT).toBe(1)
    const next = card(page, 'next')
    await expect
      .poll(
        async () => (await next.innerText()).replace(/\s+/g, ' ').trim(),
        WAIT,
      )
      .toBe(`v05 · Next From v02 ${NEXT}`)
    expect(await next.getByRole('button').count()).toBe(0)
    expect(await writing(page).count()).toBe(0)
    // A direction still opens by keyboard, to read.
    await card(page, 'v01')
      .getByRole('button', { name: 'Direction from v01: Make the art bigger.' })
      .click()
    const dialog = page.getByRole('dialog')
    await expect
      .poll(() => dialog.innerText(), WAIT)
      .toMatch(/Direction from v01\s+Make the art bigger\./)
    expect(await dialog.getByRole('textbox').count()).toBe(0)
  }, 180_000)

  test('[VER-83] Pick shows at once: marks, counts, the one pick and the announcement, before the file changes', async () => {
    const page = await newPage()
    await slowSaves(page)
    await open(page, CARD.v04)
    const pick = button(page, 'v04', 'Pick')
    await pick.focus()
    await page.keyboard.press('Enter')
    await expect.poll(() => marked(page, 'v04', 'Picked'), AT_ONCE).toBe(1)
    expect(await marked(page, 'v02', 'In the running')).toBe(1)
    expect(await pick.getAttribute('aria-pressed')).toBe('true')
    expect(await counts(page)).toEqual([
      'In the running 2',
      'Picked 1',
      'Rejected 1',
    ])
    expect(await announcement(page)).toBe('v04: Picked')
    // The save is still on its way.
    expect(stored().status?.[CARD.v02]).toBe('picked')
    await expect
      .poll(() => stored().status, WAIT)
      .toEqual({ [CARD.v03]: 'rejected', [CARD.v04]: 'picked' })
    // Once the manifest follows the file, nothing moves.
    await page.waitForTimeout(1500)
    expect(await marked(page, 'v04', 'Picked')).toBe(1)
    expect(await marked(page, 'v02', 'In the running')).toBe(1)
    expect(
      await page.evaluate(() =>
        document.activeElement?.getAttribute('aria-label'),
      ),
    ).toBe('Pick')
  }, 180_000)

  test('[VER-84] Reject and Put back show at once, and the last press is the one saved', async () => {
    const page = await newPage()
    await slowSaves(page)
    await open(page, CARD.v04)
    const reject = button(page, 'v04', 'Reject')
    await reject.click()
    await expect.poll(() => marked(page, 'v04', 'Rejected'), AT_ONCE).toBe(1)
    expect(await counts(page)).toEqual([
      'In the running 1',
      'Picked 1',
      'Rejected 2',
    ])
    await reject.click()
    await expect
      .poll(() => marked(page, 'v04', 'In the running'), AT_ONCE)
      .toBe(1)
    expect(await reject.getAttribute('aria-pressed')).toBe('false')
    expect(await announcement(page)).toBe('v04: In the running')
    // Both saves land, in order; the file ends as the strip shows.
    await page.waitForTimeout(2 * SAVE_DELAY + 1500)
    expect(stored().status).toEqual({
      [CARD.v02]: 'picked',
      [CARD.v03]: 'rejected',
    })
    expect(await marked(page, 'v04', 'In the running')).toBe(1)
  }, 180_000)

  test('[VER-85] a filter follows a status change at once', async () => {
    const page = await newPage()
    await slowSaves(page)
    await open(page, CARD.v04)
    await filter(page, /^Picked\s*1$/).click()
    await expect.poll(() => order(page), WAIT).toEqual(['next', 'v04', 'v02'])
    await button(page, 'v04', 'Pick').click()
    // v02 went back to the running, so it leaves the Picked filter.
    await expect.poll(() => order(page), AT_ONCE).toEqual(['next', 'v04'])
    expect(stored().status?.[CARD.v02]).toBe('picked')
    // The save lands before the next scenario starts from the fixture.
    await expect.poll(() => stored().status?.[CARD.v04], WAIT).toBe('picked')
  }, 180_000)

  test('[VER-86] a status that fails to save goes back, says why and keeps the keyboard', async () => {
    const page = await newPage()
    await slowSaves(page, () => ({
      status: 403,
      contentType: 'application/json',
      body: JSON.stringify({ error: 'You may not change this prototype.' }),
    }))
    await open(page, CARD.v04)
    const pick = button(page, 'v04', 'Pick')
    await pick.focus()
    await page.keyboard.press('Enter')
    await expect.poll(() => marked(page, 'v04', 'Picked'), AT_ONCE).toBe(1)
    await expect
      .poll(
        () =>
          page
            .getByText('The status wasn’t saved', { exact: true })
            .isVisible(),
        WAIT,
      )
      .toBe(true)
    expect(await marked(page, 'v04', 'In the running')).toBe(1)
    expect(await marked(page, 'v02', 'Picked')).toBe(1)
    expect(await pick.getAttribute('aria-pressed')).toBe('false')
    expect(await counts(page)).toEqual([
      'In the running 2',
      'Picked 1',
      'Rejected 1',
    ])
    expect(
      await page.evaluate(() =>
        document.activeElement?.getAttribute('aria-label'),
      ),
    ).toBe('Pick')
    expect(stored().status?.[CARD.v02]).toBe('picked')
  }, 180_000)
})
