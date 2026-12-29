// Viewport size, ticket 03: comments at any size. With a size on, the view's
// frame is its own width and height, shrunk to fit; pins, the hover outline
// and new comments still land on the element a person sees, while pins and
// the composer keep the studio's own size. Where an element is on screen is
// worked out here from the frame's box and the simulated width, never from
// the studio's code. The studio runs as Ada on disposable copies of
// tests/fixtures/comments (Review's Board, a tall view with named states)
// and tests/fixtures/view-versions (Card Explorations, for Compare).
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import path from 'node:path'
import type { Page } from 'playwright'
import { afterAll, beforeAll, beforeEach, describe, expect, test } from 'vitest'
import { useBrowser } from './setup/browser'
import { choose as chooseSize } from './setup/viewport'
import {
  startDevServer,
  startStaticSite,
  type RunningStudio,
} from './setup/studio'

mkdirSync('.e2e', { recursive: true })
const content = mkdtempSync(path.join('.e2e', 'viewport-comments-'))
cpSync('tests/fixtures/comments', content, { recursive: true })
cpSync('tests/fixtures/view-versions', content, { recursive: true })
const threadsFolder = path.join(content, 'ada', 'review', '.comments')
const cardThreads = path.join(content, 'ada', 'card-explorations', '.comments')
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

const REVIEW = 'rvw0000000000c01'
const BOARD = 'b0ard0000000c001'
const FULL = 'sta0000000000c01'
const CARDS = 'vv00000000000001'
const CARD_V04 = 'vvc4000000000001'
const ADA = 'ada0000000000001'
const WAIT = { timeout: 60_000 }
const LIVE = { timeout: 120_000 }
const PHONE = { name: 'Phone', width: 390, height: 844 }
const TABLET = { name: 'Tablet', width: 820, height: 1180 }
const LARGE = { name: '4K', width: 3840, height: 2160 }
type Size = typeof PHONE

const address = (
  studio: RunningStudio,
  artifact = FULL,
  query = '',
  prototype = REVIEW,
) => `${studio.url}prototypes/${prototype}/artifacts/${artifact}${query}`

const stage = (page: Page) => page.locator('[data-viewport-stage]').first()
// The page's own frame for that artifact, never a strip card's picture or
// Compare's other version.
const frameOf = (page: Page, artifact = FULL) =>
  page.locator(
    `[data-preview-session][data-preview-artifact="${artifact}"] iframe[data-preview-frame]`,
  )
const view = (page: Page, artifact = FULL) =>
  frameOf(page, artifact).contentFrame()
const toolbar = (page: Page) =>
  page.getByRole('toolbar', { name: 'Comment tools' })
const commentButton = (page: Page) =>
  toolbar(page).getByRole('button', { name: 'Comment', exact: true })
const hint = (page: Page) =>
  page.getByRole('status').filter({ hasText: 'Click anything to comment.' })
const composer = (page: Page) =>
  page.getByRole('dialog', { name: 'New comment' })
const pin = (page: Page, number: number) =>
  page.getByRole('button', { name: new RegExp(`^Comment ${number} by `) })
const hoverLabel = (page: Page) => page.locator('[data-comment-hover-label]')

async function choose(page: Page, size: Size) {
  await chooseSize(page, size.name)
  await page.keyboard.press('Escape')
  await sized(page, size)
}

/** Waits until the view's own document has the size's width and height. */
async function sized(page: Page, size: Size, artifact = FULL) {
  await expect
    .poll(
      () =>
        view(page, artifact)
          .locator('html')
          .evaluate(() => [innerWidth, innerHeight])
          .catch(() => null),
      LIVE,
    )
    .toEqual([size.width, size.height])
}

async function open(page: Page, studio: RunningStudio, query = '') {
  await page.goto(address(studio, FULL, query))
  await expect
    .poll(
      () =>
        page
          .locator(`[data-preview-artifact="${FULL}"]`)
          .getAttribute('data-preview-state'),
      LIVE,
    )
    .toBe('ready')
  await expect
    .poll(
      () =>
        view(page)
          .getByText('Remember the deadline', { exact: true })
          .isVisible(),
      LIVE,
    )
    .toBe(true)
  await expect.poll(() => commentButton(page).isEnabled(), WAIT).toBe(true)
}

const scrollView = (page: Page, top: number, artifact = FULL) =>
  view(page, artifact)
    .locator('html')
    .evaluate((_, y) => window.scrollTo(0, y), top)

type Box = { x: number; y: number; width: number; height: number }
/**
 * Where an element of the view is in the studio's window, from the frame's
 * box on screen and the element's box in its own document: the frame shows
 * the document at its box's width over the simulated width.
 */
async function onScreen(
  page: Page,
  selector: string,
  width: number,
  artifact = FULL,
): Promise<Box> {
  const frame = (await frameOf(page, artifact).boundingBox())!
  const scale = frame.width / width
  const inner = await view(page, artifact)
    .locator(selector)
    .evaluate((element) => {
      const box = element.getBoundingClientRect()
      return { x: box.left, y: box.top, width: box.width, height: box.height }
    })
  return {
    x: frame.x + inner.x * scale,
    y: frame.y + inner.y * scale,
    width: inner.width * scale,
    height: inner.height * scale,
  }
}
const middle = (box: Box) => ({
  x: box.x + box.width / 2,
  y: box.y + box.height / 2,
})
/** How far pin `number` sits from the middle of `selector` on screen. */
async function pinOffset(
  page: Page,
  number: number,
  selector: string,
  width: number,
  artifact = FULL,
) {
  const box = await pin(page, number).boundingBox()
  if (!box) return Infinity
  const want = middle(await onScreen(page, selector, width, artifact))
  const have = middle(box)
  return Math.hypot(have.x - want.x, have.y - want.y)
}
/** How the hover outline differs from `selector`'s box on screen. */
async function outlineOffset(page: Page, selector: string, width: number) {
  const outline = await hoverLabel(page)
    .locator('..')
    .boundingBox()
    .catch(() => null)
  if (!outline) return Infinity
  const want = await onScreen(page, selector, width)
  return Math.max(
    Math.abs(outline.x - want.x),
    Math.abs(outline.y - want.y),
    Math.abs(outline.width - want.width),
    Math.abs(outline.height - want.height),
  )
}

type StoredThread = {
  id: string
  artifact: string
  anchor: Record<string, unknown>
  messages: { body: string }[]
}
function stored(folder = threadsFolder): StoredThread[] {
  if (!existsSync(folder)) return []
  return readdirSync(folder)
    .filter((name) => name.endsWith('.json'))
    .map((name) => JSON.parse(readFileSync(path.join(folder, name), 'utf8')))
}
const storedWith = (body: string, folder = threadsFolder) =>
  stored(folder).find(({ messages }) => messages[0]?.body === body)

/** A thread as an earlier session left it: its anchor has no box. */
function seed(anchor: Record<string, unknown>, body: string, index: number) {
  mkdirSync(threadsFolder, { recursive: true })
  const id = `5eed${String(index).padStart(12, '0')}`
  const thread = {
    formatVersion: 1,
    id,
    artifact: FULL,
    artifactTitle: 'Board · Full',
    anchor,
    status: 'open',
    messages: [
      {
        id: `0${id.slice(1)}`,
        author: { contributor: ADA },
        body,
        createdAt: new Date(Date.UTC(2026, 10, 3, 10, index)).toISOString(),
      },
    ],
  }
  writeFileSync(
    path.join(threadsFolder, `${id}.json`),
    `${JSON.stringify(thread, null, 2)}\n`,
  )
}
const INVITE = {
  kind: 'button',
  label: 'Button "Invite students"',
  at: { x: 0.5, y: 0.5 },
  selector: '[data-testid="invite"]',
  tag: 'button',
  path: 'main > button',
  text: 'Invite students',
}
const BOTTOM = {
  kind: 'paragraph',
  label: 'Paragraph "Bottom of the board"',
  at: { x: 0.5, y: 0.5 },
  selector: '#bottom',
  tag: 'p',
  path: 'main > p#bottom',
  text: 'Bottom of the board',
}

/** Comment mode on, then a click at the middle of `selector` on screen. */
async function commentOn(
  page: Page,
  selector: string,
  width: number,
  body: string,
) {
  if ((await commentButton(page).getAttribute('aria-pressed')) !== 'true')
    await commentButton(page).click()
  await expect.poll(() => hint(page).isVisible(), WAIT).toBe(true)
  const at = middle(await onScreen(page, selector, width))
  await page.mouse.move(at.x, at.y, { steps: 4 })
  await page.mouse.click(at.x, at.y)
  await expect.poll(() => composer(page).isVisible(), WAIT).toBe(true)
  await page.keyboard.type(body)
  await page.keyboard.press('Enter')
  await expect.poll(() => composer(page).isVisible(), WAIT).toBe(false)
  await expect.poll(() => Boolean(storedWith(body)), WAIT).toBe(true)
  return storedWith(body)!
}

/** The element's box in its own document's pixels, scrolled or not. */
const documentBox = (page: Page, selector: string) =>
  view(page)
    .locator(selector)
    .evaluate((element) => {
      const box = element.getBoundingClientRect()
      return {
        left: Math.round(box.left + scrollX),
        top: Math.round(box.top + scrollY),
        width: Math.round(box.width),
        height: Math.round(box.height),
      }
    })

const shrunk = async (page: Page, size: Size) =>
  (await frameOf(page).boundingBox())!.width / size.width

describe('viewport size: comments, on the dev server', () => {
  const newPage = useBrowser()
  let studio: RunningStudio
  beforeAll(async () => {
    studio = await startDevServer(env)
  })
  afterAll(async () => {
    await studio?.stop()
  })
  beforeEach(() => {
    rmSync(threadsFolder, { recursive: true, force: true })
    rmSync(cardThreads, { recursive: true, force: true })
  })

  test('[VP-40] at a phone size and shrunk at 4K, a pin sits on its element and follows it as the view scrolls and the size changes', async () => {
    seed(INVITE, 'Bigger, please.', 1)
    const page = await newPage()
    await page.setViewportSize({ width: 1600, height: 1100 })
    await open(page, studio)
    await expect.poll(() => pin(page, 1).isVisible(), WAIT).toBe(true)
    const invite = '[data-testid="invite"]'

    for (const size of [PHONE, LARGE]) {
      await choose(page, size)
      await expect
        .poll(() => pinOffset(page, 1, invite, size.width), WAIT)
        .toBeLessThan(3)
      await scrollView(page, 40)
      await expect
        .poll(() => pinOffset(page, 1, invite, size.width), WAIT)
        .toBeLessThan(3)
      await scrollView(page, 0)
      await expect
        .poll(() => pinOffset(page, 1, invite, size.width), WAIT)
        .toBeLessThan(3)
    }
    expect(await shrunk(page, LARGE)).toBeLessThan(0.5)

    // Only the scale changes: nothing inside the document moves or resizes.
    const before = (await pin(page, 1).boundingBox())!
    await page.setViewportSize({ width: 1200, height: 900 })
    await expect
      .poll(async () => (await pin(page, 1).boundingBox())?.x, WAIT)
      .not.toBe(before.x)
    await expect
      .poll(() => pinOffset(page, 1, invite, LARGE.width), WAIT)
      .toBeLessThan(3)
  }, 300_000)

  test('[VP-41] [VP-43] in comment mode at both sizes the outline and its label match the element under the pointer, and a click comments on it with its box in the document’s own pixels', async () => {
    const page = await newPage()
    await page.setViewportSize({ width: 1600, height: 1100 })
    await open(page, studio)
    const deadline = '[data-testid="deadline"]'
    const invite = '[data-testid="invite"]'

    for (const [size, selector, label, body] of [
      [PHONE, deadline, 'Paragraph "Remember the deadline"', 'On the phone.'],
      [LARGE, invite, 'Button "Invite students"', 'On a large screen.'],
    ] as const) {
      await choose(page, size)
      await scrollView(page, 12)
      await commentButton(page).click()
      await expect.poll(() => hint(page).isVisible(), WAIT).toBe(true)
      const at = middle(await onScreen(page, selector, size.width))
      await page.mouse.move(at.x - 3, at.y, { steps: 4 })
      await page.mouse.move(at.x, at.y, { steps: 2 })
      await expect.poll(() => hoverLabel(page).textContent(), WAIT).toBe(label)
      await expect
        .poll(() => outlineOffset(page, selector, size.width), WAIT)
        .toBeLessThan(2)
      const expected = await documentBox(page, selector)
      const saved = await commentOn(page, selector, size.width, body)
      expect(saved.anchor).toMatchObject({
        label,
        selector,
        box: { ...expected, viewport: size.width },
      })
      const at2 = saved.anchor.at as { x: number; y: number }
      expect(Math.abs(at2.x - 0.5)).toBeLessThan(0.1)
      expect(Math.abs(at2.y - 0.5)).toBeLessThan(0.1)
      await page.keyboard.press('Escape')
      await expect.poll(() => hint(page).isVisible(), WAIT).toBe(false)
      await scrollView(page, 0)
    }
    // Both pins, numbered in order, each on its element at 4K.
    await expect
      .poll(() => pinOffset(page, 1, deadline, LARGE.width), WAIT)
      .toBeLessThan(3)
    await expect
      .poll(() => pinOffset(page, 2, invite, LARGE.width), WAIT)
      .toBeLessThan(3)
  }, 300_000)

  test('[VP-42] commenting on selected text works while the view is shrunk', async () => {
    const page = await newPage()
    await page.setViewportSize({ width: 1600, height: 1100 })
    await open(page, studio, `?viewport=${LARGE.width}x${LARGE.height}`)
    await sized(page, LARGE)
    expect(await shrunk(page, LARGE)).toBeLessThan(0.5)
    await commentButton(page).click()
    await expect.poll(() => hint(page).isVisible(), WAIT).toBe(true)
    const box = await onScreen(page, '[data-testid="deadline"]', LARGE.width)
    await page.mouse.move(box.x + 1, box.y + box.height / 2)
    await page.mouse.down()
    await page.mouse.move(box.x + box.width - 1, box.y + box.height / 2, {
      steps: 8,
    })
    await page.mouse.up()
    await expect.poll(() => composer(page).isVisible(), WAIT).toBe(true)
    expect(await composer(page).textContent()).toContain(
      'Remember the deadline',
    )
    await page.keyboard.type('Which one?')
    await page.keyboard.press('Enter')
    await expect
      .poll(() => storedWith('Which one?')?.anchor, WAIT)
      .toMatchObject({
        quote: 'Remember the deadline',
        selector: '[data-testid="deadline"]',
        box: { viewport: LARGE.width },
      })
    // The pin sits at the selection's end, on the paragraph's line.
    await expect.poll(() => pin(page, 1).isVisible(), WAIT).toBe(true)
    const pinBox = (await pin(page, 1).boundingBox())!
    const line = await onScreen(page, '[data-testid="deadline"]', LARGE.width)
    expect(Math.abs(middle(pinBox).y - middle(line).y)).toBeLessThan(3)
    expect(middle(pinBox).x).toBeGreaterThan(line.x)
    expect(middle(pinBox).x).toBeLessThan(line.x + line.width + 3)
  }, 300_000)

  test('[VP-44] pins and the composer keep the studio’s own size while the view is shrunk', async () => {
    seed(INVITE, 'Same size everywhere.', 1)
    const page = await newPage()
    await page.setViewportSize({ width: 1600, height: 1100 })
    await open(page, studio)
    await expect.poll(() => pin(page, 1).isVisible(), WAIT).toBe(true)
    const normalPin = (await pin(page, 1).boundingBox())!
    await commentButton(page).click()
    await view(page).getByTestId('deadline').click()
    await expect.poll(() => composer(page).isVisible(), WAIT).toBe(true)
    const normalComposer = (await composer(page).boundingBox())!
    await page.keyboard.press('Escape')
    await page.keyboard.press('Escape')
    await expect.poll(() => hint(page).isVisible(), WAIT).toBe(false)

    await choose(page, LARGE)
    expect(await shrunk(page, LARGE)).toBeLessThan(0.5)
    await expect
      .poll(() => pinOffset(page, 1, '[data-testid="invite"]', LARGE.width))
      .toBeLessThan(3)
    const smallPin = (await pin(page, 1).boundingBox())!
    expect(Math.abs(smallPin.width - normalPin.width)).toBeLessThan(1)
    expect(Math.abs(smallPin.height - normalPin.height)).toBeLessThan(1)
    await commentOnPending(page, '[data-testid="deadline"]', LARGE.width)
    const smallComposer = (await composer(page).boundingBox())!
    expect(Math.abs(smallComposer.width - normalComposer.width)).toBeLessThan(1)
  }, 300_000)

  test('[VP-45] a pin scrolled out of the frame doesn’t float over the grey ground around it', async () => {
    seed(BOTTOM, 'At the very end.', 1)
    const page = await newPage()
    await page.setViewportSize({ width: 1600, height: 1100 })
    await open(page, studio)
    const top = await view(page)
      .locator('#bottom')
      .evaluate((element) => element.getBoundingClientRect().top + scrollY)
    for (const size of [PHONE, LARGE]) {
      await choose(page, size)
      // Just under the frame's bottom edge, still over the stage's grey
      // ground.
      await scrollView(page, top - size.height - 40)
      const below = await onScreen(page, '#bottom', size.width)
      const frame = (await frameOf(page).boundingBox())!
      const ground = (await stage(page).boundingBox())!
      expect(below.y).toBeGreaterThan(frame.y + frame.height)
      expect(middle(below).y).toBeLessThan(ground.y + ground.height)
      await page.waitForTimeout(500)
      expect(await pin(page, 1).count()).toBe(0)
      // Scrolled into the frame, it shows on its element.
      await scrollView(page, top - size.height / 2)
      await expect
        .poll(() => pinOffset(page, 1, '#bottom', size.width), WAIT)
        .toBeLessThan(3)
    }
  }, 300_000)

  test('[VP-46] in Compare at a size, comments stay on the open version’s frame', async () => {
    const page = await newPage()
    await page.setViewportSize({ width: 1600, height: 1100 })
    await page.goto(
      address(
        studio,
        CARD_V04,
        `?viewport=${TABLET.width}x${TABLET.height}`,
        CARDS,
      ),
    )
    await sized(page, TABLET, CARD_V04)
    await page
      .getByRole('region', { name: /^Versions/ })
      .getByRole('button', { name: 'Compare', exact: true })
      .click()
    await expect
      .poll(() => page.locator('[data-preview-session] iframe').count(), WAIT)
      .toBe(2)
    await expect.poll(() => commentButton(page).isEnabled(), WAIT).toBe(true)
    // Each frame is shrunk to its half.
    await sized(page, TABLET, CARD_V04)
    const half = (await frameOf(page, CARD_V04).boundingBox())!
    expect(half.width / TABLET.width).toBeLessThan(1)
    await commentButton(page).click()
    await expect.poll(() => hint(page).isVisible(), WAIT).toBe(true)
    const heading = await onScreen(page, 'h1', TABLET.width, CARD_V04)
    await page.mouse.move(middle(heading).x, middle(heading).y, { steps: 4 })
    await page.mouse.click(middle(heading).x, middle(heading).y)
    await expect.poll(() => composer(page).isVisible(), WAIT).toBe(true)
    await page.keyboard.type('Open version only.')
    await page.keyboard.press('Enter')
    await expect
      .poll(() => storedWith('Open version only.', cardThreads), WAIT)
      .toMatchObject({
        artifact: CARD_V04,
        anchor: { selector: 'h1', box: { viewport: TABLET.width } },
      })
    await expect
      .poll(() => pinOffset(page, 1, 'h1', TABLET.width, CARD_V04), WAIT)
      .toBeLessThan(3)
  }, 300_000)

  test('[VP-48] during a live drag, before release, a pin stays on its element', async () => {
    seed(INVITE, 'Follow me.', 1)
    const page = await newPage()
    await page.setViewportSize({ width: 1600, height: 1100 })
    await open(page, studio, `?viewport=${PHONE.width}x${PHONE.height}`)
    await sized(page, PHONE)
    const invite = '[data-testid="invite"]'
    await expect
      .poll(() => pinOffset(page, 1, invite, PHONE.width), WAIT)
      .toBeLessThan(3)
    const liveWidth = () =>
      view(page)
        .locator('html')
        .evaluate(() => innerWidth)
    const edge = (await page
      .locator('[data-viewport-handle="right"]')
      .first()
      .boundingBox())!
    const grip = { x: edge.x + edge.width / 2, y: edge.y + edge.height / 2 }
    await page.mouse.move(grip.x, grip.y)
    await page.mouse.down()
    for (const reach of [40, 120, 260]) {
      await page.mouse.move(grip.x + reach, grip.y, { steps: 4 })
      await expect.poll(liveWidth, WAIT).toBeGreaterThan(PHONE.width + reach)
      // Still held: the address hasn't changed, and the pin is on its
      // element at the live width.
      expect(new URL(page.url()).searchParams.get('viewport')).toBe('390x844')
      await expect
        .poll(async () => pinOffset(page, 1, invite, await liveWidth()), WAIT)
        .toBeLessThan(3)
    }
    await page.mouse.up()
    await expect
      .poll(() => new URL(page.url()).searchParams.get('viewport'), WAIT)
      .not.toBe('390x844')
  }, 300_000)

  test('[VP-59] a comment that opens another view keeps the size', async () => {
    seed(INVITE, 'Carry the size.', 1)
    const page = await newPage()
    await page.setViewportSize({ width: 1600, height: 1100 })
    await page.goto(
      address(studio, BOARD, `?viewport=${PHONE.width}x${PHONE.height}`),
    )
    await sized(page, PHONE, BOARD)
    await expect.poll(() => commentButton(page).isEnabled(), WAIT).toBe(true)
    await toolbar(page)
      .getByRole('button', { name: /^All comments/ })
      .click()
    await page
      .getByRole('complementary', { name: 'Comments' })
      .getByRole('listitem')
      .filter({ hasText: 'Carry the size.' })
      .getByRole('button')
      .first()
      .click()
    await expect
      .poll(() => new URL(page.url()).pathname.split('/artifacts/')[1], WAIT)
      .toBe(FULL)
    const query = new URL(page.url()).searchParams
    expect(query.get('viewport')).toBe(`${PHONE.width}x${PHONE.height}`)
    expect(query.get('comment')).toMatch(/^5eed/)
    await sized(page, PHONE)
    await expect
      .poll(
        () => pinOffset(page, 1, '[data-testid="invite"]', PHONE.width),
        WAIT,
      )
      .toBeLessThan(3)
  }, 300_000)

  test('[VP-76] a comment’s Copy link leaves the size out', async () => {
    seed(INVITE, 'Link without a size.', 1)
    const id = '5eed000000000001'
    const page = await newPage()
    await page
      .context()
      .grantPermissions(['clipboard-read', 'clipboard-write'], {
        origin: new URL(studio.url).origin,
      })
    await page.setViewportSize({ width: 1600, height: 1100 })
    await open(page, studio, `?viewport=${PHONE.width}x${PHONE.height}`)
    await sized(page, PHONE)
    await pin(page, 1).click()
    await page
      .getByRole('dialog', { name: 'Comment 1' })
      .getByRole('button', { name: 'More' })
      .click()
    await page.getByRole('menuitem', { name: 'Copy link' }).click()
    await expect
      .poll(() => page.evaluate(() => navigator.clipboard.readText()), WAIT)
      .toBe(`${address(studio)}?comment=${id}`)
  }, 300_000)
})

/** Opens the composer on `selector` in comment mode, without posting. */
async function commentOnPending(page: Page, selector: string, width: number) {
  await commentButton(page).click()
  await expect.poll(() => hint(page).isVisible(), WAIT).toBe(true)
  const at = middle(await onScreen(page, selector, width))
  await page.mouse.click(at.x, at.y)
  await expect.poll(() => composer(page).isVisible(), WAIT).toBe(true)
}

describe('viewport size: comments, in the static build', () => {
  const newPage = useBrowser()
  let site: RunningStudio
  beforeAll(async () => {
    seed(INVITE, 'Never ships.', 1)
    site = await startStaticSite('/studio-viewport-comments/', env)
  })
  afterAll(async () => {
    await site?.stop()
  })

  test('[VP-47] the deployed site at a size shows the view at that size with no comment tool or pin', async () => {
    const page = await newPage()
    await page.goto(
      address(site, FULL, `?viewport=${PHONE.width}x${PHONE.height}`),
    )
    await sized(page, PHONE)
    await page.waitForTimeout(1000)
    expect(await toolbar(page).count()).toBe(0)
    expect(
      await page.getByRole('button', { name: /^Comment \d/ }).count(),
    ).toBe(0)
  }, 300_000)
})
