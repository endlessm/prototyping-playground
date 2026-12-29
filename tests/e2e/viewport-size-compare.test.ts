// Viewport size, ticket 04: Compare at one size. While comparing two
// versions, both frames take the page's one viewport size, each shrunk to
// its half at the same scale and level with the other, and dragging either
// changes both. At Fit to window Compare looks as it always has. The studio
// runs as Ada on a disposable copy of tests/fixtures/view-versions (Card
// Explorations: Card has four versions, v02 picked).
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
const content = mkdtempSync(path.join('.e2e', 'viewport-size-compare-'))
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
  v04: 'vvc4000000000001',
}
const WAIT = { timeout: 60_000 }
const LIVE = { timeout: 120_000 }
const SHOTS = process.env.VP_SHOTS
const PHONE = { name: 'Phone', width: 390, height: 844 }
const TABLET = { name: 'Tablet', width: 820, height: 1180 }
const LARGE = { name: '4K', width: 3840, height: 2160 }
type Size = typeof PHONE

const address = (studio: RunningStudio, artifact: string, query = '') =>
  `${studio.url}prototypes/${PROTOTYPE}/artifacts/${artifact}${query}`
const artifactOf = (url: string) =>
  new URL(url).pathname.split('/artifacts/')[1]
const viewportOf = (url: string) => new URL(url).searchParams.get('viewport')

const trigger = (page: Page) =>
  page.getByRole('button', { name: /^Viewport size/ })
const panel = (page: Page) =>
  page.getByRole('dialog', { name: 'Viewport size' })
const label = (page: Page) => trigger(page).innerText()
const strip = (page: Page) => page.getByRole('region', { name: /^Versions/ })
const compareButton = (page: Page) =>
  strip(page).getByRole('button', { name: 'Compare', exact: true })
const compared = (page: Page) =>
  page.getByRole('region', { name: /^Compared version/ })
// Each frame by its artifact, never a strip card's picture.
const preview = (page: Page, artifact: string) =>
  page.locator(`[data-preview-session][data-preview-artifact="${artifact}"]`)
const frameOf = (page: Page, artifact: string) =>
  preview(page, artifact).locator('iframe[data-preview-frame]')
const stageOf = (page: Page, artifact: string) =>
  preview(page, artifact).locator('[data-viewport-stage]')
const handleOf = (page: Page, artifact: string, edge: string) =>
  preview(page, artifact).locator(`[data-viewport-handle="${edge}"]`)

async function choose(page: Page, name: string) {
  await trigger(page).click()
  await panel(page)
    .getByRole('button', { name: new RegExp(`^${name}\\b`) })
    .click()
}

/** What a frame's own document observes about its screen. */
const observed = (page: Page, artifact: string) =>
  frameOf(page, artifact)
    .contentFrame()
    .locator('html')
    .evaluate(() => [innerWidth, innerHeight])
    .catch(() => null)
const sees = (page: Page, artifact: string, width: number, height: number) =>
  expect.poll(() => observed(page, artifact), LIVE).toEqual([width, height])
const bothSee = async (page: Page, width: number, height: number) => {
  await sees(page, CARD.v04, width, height)
  await sees(page, CARD.v02, width, height)
}

async function openComparing(page: Page, studio: RunningStudio, query = '') {
  await page.setViewportSize({ width: 1600, height: 1100 })
  await page.goto(address(studio, CARD.v04, query))
  await expect.poll(() => compareButton(page).isVisible(), LIVE).toBe(true)
  await compareButton(page).click()
  await expect
    .poll(() => compared(page).getAttribute('aria-label'), WAIT)
    .toBe('Compared version v02')
  for (const artifact of [CARD.v04, CARD.v02])
    await expect
      .poll(
        () => preview(page, artifact).getAttribute('data-preview-state'),
        LIVE,
      )
      .toBe('ready')
}

const box = async (locator: ReturnType<Page['locator']>) =>
  (await locator.boundingBox())!
const percentOf = async (page: Page) => {
  const match = / · (\d+)%$/.exec(await label(page))
  return match ? Number(match[1]) : 100
}
// The top bar's rule: rounded, never 100% for a shrunk view.
const shownPercent = (scale: number) =>
  scale >= 1 ? 100 : Math.min(99, Math.round(scale * 100))

async function shot(page: Page, name: string) {
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `${name}.png`) })
}

function sharedScenarios(
  studio: () => RunningStudio,
  newPage: () => Promise<Page>,
) {
  test('[VP-50] with a size on, both versions report it at the same scale, level with each other, and the percentage is true for both', async () => {
    const page = await newPage()
    await openComparing(page, studio())
    for (const size of [LARGE, PHONE] as Size[]) {
      await choose(page, size.name)
      await page.keyboard.press('Escape')
      await bothSee(page, size.width, size.height)
      await expect.poll(() => percentOf(page), WAIT).toBeLessThan(100)
      // Each half has the same room, whatever sits above or beside it.
      const [roomA, roomB] = [
        await box(stageOf(page, CARD.v04)),
        await box(stageOf(page, CARD.v02)),
      ]
      expect(Math.abs(roomA.width - roomB.width)).toBeLessThan(0.5)
      expect(Math.abs(roomA.height - roomB.height)).toBeLessThan(0.5)
      expect(Math.abs(roomA.y - roomB.y)).toBeLessThan(0.5)
      const [a, b] = [
        await box(frameOf(page, CARD.v04)),
        await box(frameOf(page, CARD.v02)),
      ]
      expect(Math.abs(a.width - b.width)).toBeLessThan(0.5)
      expect(Math.abs(a.height - b.height)).toBeLessThan(0.5)
      expect(Math.abs(a.y - b.y)).toBeLessThan(0.5)
      // The open version on the left, the other on the right.
      expect(a.x + a.width).toBeLessThan(b.x)
      const percent = await percentOf(page)
      expect(percent).toBe(shownPercent(a.width / size.width))
      expect(percent).toBe(shownPercent(b.width / size.width))
      await shot(page, `compare-${size.width}x${size.height}`)
    }
  }, 300_000)

  test('[VP-51] dragging either frame changes both live, the second against its own centre, and Escape restores both', async () => {
    const page = await newPage()
    await openComparing(
      page,
      studio(),
      `?viewport=${TABLET.width}x${TABLET.height}`,
    )
    await bothSee(page, TABLET.width, TABLET.height)
    const query = `${TABLET.width}x${TABLET.height}`

    const right = await box(handleOf(page, CARD.v02, 'right'))
    const grip = { x: right.x + right.width / 2, y: right.y + right.height / 2 }
    await page.mouse.move(grip.x, grip.y)
    await page.mouse.down()
    // Both within the half's room, where the edge follows the pointer
    // rather than holding at the room's side and growing.
    for (const reach of [10, 25]) {
      await page.mouse.move(grip.x + reach, grip.y, { steps: 4 })
      // The second frame's edge stays under the pointer.
      await expect
        .poll(async () => {
          const frame = await box(frameOf(page, CARD.v02))
          return Math.abs(frame.x + frame.width - (grip.x + reach - 8))
        }, WAIT)
        .toBeLessThan(2)
      const [a, b] = [
        await observed(page, CARD.v04),
        await observed(page, CARD.v02),
      ]
      expect(a).toEqual(b)
      expect(a![0]).toBeGreaterThan(TABLET.width)
      expect(viewportOf(page.url())).toBe(query)
    }
    await shot(page, 'compare-drag-during')
    await page.keyboard.press('Escape')
    await bothSee(page, TABLET.width, TABLET.height)
    await page.mouse.up()
    expect(viewportOf(page.url())).toBe(query)

    // The open version's bottom edge changes both too, on release.
    const bottom = await box(handleOf(page, CARD.v04, 'bottom'))
    const at = {
      x: bottom.x + bottom.width / 2,
      y: bottom.y + bottom.height / 2,
    }
    await page.mouse.move(at.x, at.y)
    await page.mouse.down()
    await page.mouse.move(at.x, at.y - 40, { steps: 4 })
    await page.mouse.up()
    await expect.poll(() => viewportOf(page.url()), WAIT).not.toBe(query)
    const [width, height] = viewportOf(page.url())!.split('x').map(Number)
    expect(width).toBe(TABLET.width)
    expect(height).toBeLessThan(TABLET.height)
    await bothSee(page, width!, height!)
  }, 300_000)

  test('[VP-65] releasing a drag in Compare never lays either frame out at the old size again', async () => {
    const page = await newPage()
    await openComparing(
      page,
      studio(),
      `?viewport=${PHONE.width}x${PHONE.height}`,
    )
    await bothSee(page, PHONE.width, PHONE.height)
    for (const artifact of [CARD.v04, CARD.v02])
      await frameOf(page, artifact)
        .contentFrame()
        .locator('html')
        .evaluate(() => {
          const seen: number[] = []
          ;(window as unknown as { widths: number[] }).widths = seen
          new ResizeObserver(() => seen.push(innerWidth)).observe(
            document.documentElement,
          )
        })
    const right = await box(handleOf(page, CARD.v02, 'right'))
    const grip = { x: right.x + right.width / 2, y: right.y + right.height / 2 }
    await page.mouse.move(grip.x, grip.y)
    await page.mouse.down()
    await page.mouse.move(grip.x + 30, grip.y, { steps: 4 })
    await expect
      .poll(async () => (await observed(page, CARD.v02))?.[0], WAIT)
      .toBeGreaterThan(PHONE.width + 40)
    await page.waitForTimeout(300)
    const held = (await observed(page, CARD.v02))![0]!
    await page.mouse.up()
    await expect
      .poll(() => viewportOf(page.url()), WAIT)
      .toBe(`${held}x${PHONE.height}`)
    await page.waitForTimeout(500)
    for (const artifact of [CARD.v04, CARD.v02]) {
      const widths = await frameOf(page, artifact)
        .contentFrame()
        .locator('html')
        .evaluate(() => (window as unknown as { widths: number[] }).widths)
      const peak = widths.indexOf(held)
      expect(peak, `${artifact}: ${widths.join(' ')}`).toBeGreaterThan(-1)
      expect(widths.slice(peak), `${artifact}: ${widths.join(' ')}`).toEqual(
        widths.slice(peak).map(() => held),
      )
    }
  }, 300_000)

  test('[VP-52] turning Compare on or off, or choosing another version, keeps the size', async () => {
    const page = await newPage()
    await page.setViewportSize({ width: 1600, height: 1100 })
    const query = `${PHONE.width}x${PHONE.height}`
    await page.goto(address(studio(), CARD.v04, `?viewport=${query}`))
    await sees(page, CARD.v04, PHONE.width, PHONE.height)
    await compareButton(page).click()
    await bothSee(page, PHONE.width, PHONE.height)
    expect(viewportOf(page.url())).toBe(query)
    await shot(page, 'compare-phone')

    await strip(page).locator('[data-version="v01"]').getByRole('link').click()
    await expect
      .poll(() => compared(page).getAttribute('aria-label'), WAIT)
      .toBe('Compared version v01')
    await sees(page, CARD.v01, PHONE.width, PHONE.height)
    expect(artifactOf(page.url())).toBe(CARD.v04)
    expect(viewportOf(page.url())).toBe(query)

    await compareButton(page).click()
    await expect.poll(() => compared(page).count(), WAIT).toBe(0)
    await sees(page, CARD.v04, PHONE.width, PHONE.height)
    expect(viewportOf(page.url())).toBe(query)
    await expect.poll(() => label(page), WAIT).toMatch(/^390 × 844/)
  }, 300_000)

  test('[VP-53] at Fit to window, each frame fills its half as Compare always has: no ground, border or edges', async () => {
    const page = await newPage()
    await openComparing(page, studio())
    expect(viewportOf(page.url())).toBeNull()
    expect(await page.locator('[data-viewport-handle]').count()).toBe(0)
    // The stage both halves share: the compared region sits in a wrapper
    // that draws no box of its own, inside it.
    const rendered = await box(compared(page).locator('xpath=../..'))
    const halves = []
    for (const artifact of [CARD.v04, CARD.v02]) {
      const stage = await box(stageOf(page, artifact))
      const frame = await box(frameOf(page, artifact))
      // The frame is the stage, edge to edge, on no grey.
      expect(Math.abs(frame.x - stage.x)).toBeLessThan(0.5)
      expect(Math.abs(frame.y - stage.y)).toBeLessThan(0.5)
      expect(Math.abs(frame.width - stage.width)).toBeLessThan(0.5)
      expect(Math.abs(frame.height - stage.height)).toBeLessThan(0.5)
      expect(
        await stageOf(page, artifact).evaluate(
          (element) => getComputedStyle(element).backgroundColor,
        ),
      ).toBe('rgba(0, 0, 0, 0)')
      halves.push(frame)
    }
    const [a, b] = halves as [
      { x: number; y: number; width: number; height: number },
      { x: number; y: number; width: number; height: number },
    ]
    // Side by side across the whole width, a one-pixel rule between them.
    expect(Math.abs(a.y - b.y)).toBeLessThan(0.5)
    expect(Math.abs(a.width - b.width)).toBeLessThan(1)
    expect(b.x - (a.x + a.width)).toBeLessThanOrEqual(1.5)
    expect(Math.abs(a.x - rendered.x)).toBeLessThan(1)
    expect(
      Math.abs(b.x + b.width - (rendered.x + rendered.width)),
    ).toBeLessThan(1)
    await shot(page, 'compare-fit')
  }, 300_000)

  test('[VP-54] each frame’s edges are named for its version while comparing', async () => {
    const page = await newPage()
    await openComparing(
      page,
      studio(),
      `?viewport=${PHONE.width}x${PHONE.height}`,
    )
    await bothSee(page, PHONE.width, PHONE.height)
    for (const name of ['v04', 'v02']) {
      const width = page.getByRole('separator', {
        name: `Viewport width of ${name}`,
        exact: true,
      })
      const height = page.getByRole('separator', {
        name: `Viewport height of ${name}`,
        exact: true,
      })
      expect(await width.getAttribute('aria-valuenow')).toBe('390')
      expect(await height.getAttribute('aria-valuenow')).toBe('844')
    }
    // Keys on the second frame's edge change both.
    await page
      .getByRole('separator', { name: 'Viewport width of v02', exact: true })
      .focus()
    await page.keyboard.press('ArrowRight')
    await expect.poll(() => viewportOf(page.url()), WAIT).toBe('398x844')
    await bothSee(page, 398, 844)

    await compareButton(page).click()
    await expect.poll(() => compared(page).count(), WAIT).toBe(0)
    await expect
      .poll(
        () =>
          page
            .getByRole('separator', { name: 'Viewport width', exact: true })
            .count(),
        WAIT,
      )
      .toBe(1)
  }, 300_000)

  test('[VP-55] Custom chosen while comparing starts from a half’s space, whole in both', async () => {
    const page = await newPage()
    await openComparing(page, studio())
    const half = await box(stageOf(page, CARD.v04))
    await choose(page, 'Custom')
    await expect.poll(() => viewportOf(page.url()), WAIT).toMatch(/^\d+x\d+$/)
    const [width, height] = viewportOf(page.url())!.split('x').map(Number)
    expect(
      Math.abs(width! - (Math.round(half.width) - 48)),
    ).toBeLessThanOrEqual(1)
    expect(
      Math.abs(height! - (Math.round(half.height) - 48)),
    ).toBeLessThanOrEqual(1)
    await page.keyboard.press('Escape')
    await bothSee(page, width!, height!)
    // Shown whole: no percentage, and neither frame is shrunk.
    await expect.poll(() => label(page), WAIT).toBe(`${width} × ${height}`)
    for (const artifact of [CARD.v04, CARD.v02]) {
      const frame = await box(frameOf(page, artifact))
      expect(Math.abs(frame.width - width!)).toBeLessThan(1)
    }
  }, 300_000)
}

describe('viewport size: Compare, on the dev server', () => {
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

describe('viewport size: Compare, in the static build', () => {
  const newPage = useBrowser()
  let site: RunningStudio
  beforeAll(async () => {
    site = await startStaticSite('/studio-viewport-compare/', env)
  })
  afterAll(async () => {
    await site?.stop()
  })

  sharedScenarios(() => site, newPage)
})
