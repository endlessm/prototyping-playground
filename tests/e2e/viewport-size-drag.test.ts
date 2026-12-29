// Viewport size, ticket 02: custom sizes and dragging. The panel takes a
// typed width and height, Custom and Rotate; a sized view drags by its
// sides, its bottom and its bottom corners, with the size live in the top
// bar and written to the address once, on release. The studio runs as Ada
// on a disposable copy of tests/fixtures/view-versions (Card Explorations:
// Card has four versions, Notes is a plain view) with a document added, to
// leave the view mid-drag.
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import path from 'node:path'
import type { Page } from 'playwright'
import { afterAll, beforeAll, describe, expect, test } from 'vitest'
import { useBrowser } from './setup/browser'
import {
  artifactOf,
  choice,
  choose,
  field,
  fitButton,
  label,
  panel,
  trigger,
  viewportOf,
} from './setup/viewport'
import {
  startDevServer,
  startStaticSite,
  type RunningStudio,
} from './setup/studio'

mkdirSync('.e2e', { recursive: true })
const content = mkdtempSync(path.join('.e2e', 'viewport-size-drag-'))
cpSync('tests/fixtures/view-versions', content, { recursive: true })
const folder = path.join(content, 'ada/card-explorations')
writeFileSync(
  path.join(folder, 'Brief.md'),
  `---
studioId: vvdc000000000001
title: Size brief
---

# Size brief

A document between views.
`,
)
const meta = JSON.parse(readFileSync(path.join(folder, 'meta.json'), 'utf8'))
writeFileSync(
  path.join(folder, 'meta.json'),
  JSON.stringify({ ...meta, order: [...meta.order, 'Brief.md'] }, null, 2),
)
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
const NOTES = 'vv0n000000000001'
const BRIEF = 'vvdc000000000001'
const WAIT = { timeout: 60_000 }
const LIVE = { timeout: 120_000 }
const SHOTS = process.env.VP_SHOTS

const address = (studio: RunningStudio, artifact: string, query = '') =>
  `${studio.url}prototypes/${PROTOTYPE}/artifacts/${artifact}${query}`

const stage = (page: Page) => page.locator('[data-viewport-stage]').first()
const handle = (page: Page, edge: string) =>
  page.locator(`[data-viewport-handle="${edge}"]`).first()
// The page's own frame: the strip's pictures have no preview session.
const viewFrame = (page: Page) =>
  page.locator('[data-preview-session] iframe[data-preview-frame]').first()
const row = (page: Page, name: string) =>
  page
    .getByRole('navigation', { name: 'Card Explorations' })
    .getByRole('treeitem', { name, exact: true })

/** What the view's own document observes about its screen. */
async function observed(page: Page) {
  const frame = await (await viewFrame(page).elementHandle())?.contentFrame()
  if (!frame) return null
  return frame
    .evaluate(() => ({
      width: innerWidth,
      height: innerHeight,
      heading: document.querySelector('h1')?.textContent ?? null,
    }))
    .catch(() => null)
}
const sees = (page: Page, width: number, height: number) =>
  expect
    .poll(async () => {
      const seen = await observed(page)
      return seen && [seen.width, seen.height]
    }, LIVE)
    .toEqual([width, height])
const showsSize = (page: Page, width: number, height: number) =>
  expect
    .poll(() => label(page), WAIT)
    .toMatch(new RegExp(`^${width} × ${height}( · \\d+%)?$`))

async function openNotes(page: Page, studio: RunningStudio, query = '') {
  await page.setViewportSize({ width: 1600, height: 1100 })
  await page.goto(address(studio, NOTES, query))
  await expect
    .poll(async () => (await observed(page))?.heading, LIVE)
    .toBe('Notes')
}

const centreOf = async (page: Page, edge: string) => {
  const box = (await handle(page, edge).boundingBox())!
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
}

async function shot(page: Page, name: string) {
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `${name}.png`) })
}

function sharedScenarios(
  studio: () => RunningStudio,
  newPage: () => Promise<Page>,
) {
  test('[VP-20] a typed width and height apply on Enter or on leaving the field, held between 240 and 3840', async () => {
    const page = await newPage()
    await openNotes(page, studio(), '?viewport=390x844')
    await sees(page, 390, 844)
    await trigger(page).click()
    expect(await field(page, 'Width').inputValue()).toBe('390')
    expect(await field(page, 'Height').inputValue()).toBe('844')

    await field(page, 'Width').fill('500')
    await field(page, 'Width').press('Enter')
    await sees(page, 500, 844)
    await expect.poll(() => viewportOf(page.url()), WAIT).toBe('500x844')

    // Leaving the field applies it too, held to the smallest side.
    await field(page, 'Height').fill('100')
    await field(page, 'Height').press('Tab')
    await sees(page, 500, 240)
    expect(await field(page, 'Height').inputValue()).toBe('240')

    await field(page, 'Width').fill('9999')
    await field(page, 'Width').press('Enter')
    await sees(page, 3840, 240)

    // Unreadable or empty: back to the current size, which stays.
    for (const text of ['abc', '', '12.5']) {
      await field(page, 'Width').fill(text)
      await field(page, 'Width').press('Enter')
      expect(await field(page, 'Width').inputValue(), text).toBe('3840')
    }
    await sees(page, 3840, 240)
    expect(viewportOf(page.url())).toBe('3840x240')
  }, 240_000)

  test('[VP-21] Custom starts inside the space at Fit to window, and keeps a size, focusing the width', async () => {
    const page = await newPage()
    await openNotes(page, studio())
    expect(await handle(page, 'right').count()).toBe(0)
    await choose(page, 'Custom')
    const space = (await stage(page).boundingBox())!
    const width = Math.round(space.width) - 48
    const height = Math.round(space.height) - 48
    await expect.poll(() => viewportOf(page.url()), WAIT).toMatch(/^\d+x\d+$/)
    const [w, h] = viewportOf(page.url())!.split('x').map(Number)
    expect(Math.abs(w! - width)).toBeLessThanOrEqual(1)
    expect(Math.abs(h! - height)).toBeLessThanOrEqual(1)
    await sees(page, w!, h!)
    // Shown whole, and every handle is in reach inside the stage.
    await expect.poll(() => label(page), WAIT).toBe(`${w} × ${h}`)
    for (const edge of [
      'left',
      'right',
      'bottom',
      'bottomLeft',
      'bottomRight',
    ]) {
      const box = (await handle(page, edge).boundingBox())!
      expect(box.x, edge).toBeGreaterThanOrEqual(space.x)
      expect(box.y, edge).toBeGreaterThanOrEqual(space.y)
      expect(box.x + box.width, edge).toBeLessThanOrEqual(space.x + space.width)
      expect(box.y + box.height, edge).toBeLessThanOrEqual(
        space.y + space.height,
      )
    }
    await expect
      .poll(() =>
        field(page, 'Width').evaluate(
          (input) => input === document.activeElement,
        ),
      )
      .toBe(true)
    expect(await choice(page, 'Custom').getAttribute('aria-pressed')).toBe(
      'true',
    )
    await page.keyboard.press('Escape')

    // With a size on: the size stays and the width field takes focus.
    await choose(page, 'Phone')
    await sees(page, 390, 844)
    await choose(page, 'Custom')
    expect(await panel(page).isVisible()).toBe(true)
    await expect
      .poll(() =>
        field(page, 'Width').evaluate(
          (input) => input === document.activeElement,
        ),
      )
      .toBe(true)
    expect(viewportOf(page.url())).toBe('390x844')
    await page.keyboard.type('600')
    await page.keyboard.press('Enter')
    await sees(page, 600, 844)
    expect(await choice(page, 'Custom').getAttribute('aria-pressed')).toBe(
      'true',
    )
  }, 240_000)

  test('[VP-22] Rotate swaps width and height, and a turned preset stays marked', async () => {
    const page = await newPage()
    await openNotes(page, studio())
    await trigger(page).click()
    expect(
      await panel(page).getByRole('button', { name: 'Rotate' }).isDisabled(),
    ).toBe(true)
    await choice(page, 'Phone').click()
    await sees(page, 390, 844)
    await trigger(page).click()
    await panel(page).getByRole('button', { name: 'Rotate' }).click()
    await sees(page, 844, 390)
    await expect.poll(() => viewportOf(page.url()), WAIT).toBe('844x390')
    expect(await choice(page, 'Phone').getAttribute('aria-pressed')).toBe(
      'true',
    )
    expect(await choice(page, 'Custom').getAttribute('aria-pressed')).toBe(
      'false',
    )
    expect(await field(page, 'Width').inputValue()).toBe('844')
  }, 240_000)

  test('[VP-23] a side drags the width with both sides moving and the edge under the pointer; the bottom drags the height, a corner both', async () => {
    const page = await newPage()
    await openNotes(page, studio(), '?viewport=390x844')
    await sees(page, 390, 844)
    const entries = await page.evaluate(() => history.length)

    const right = await centreOf(page, 'right')
    const before = (await viewFrame(page).boundingBox())!
    await page.mouse.move(right.x, right.y)
    await page.mouse.down()
    await page.mouse.move(right.x + 60, right.y, { steps: 6 })
    await showsSize(page, 510, 844)
    await shot(page, 'drag-during')
    const during = (await viewFrame(page).boundingBox())!
    // Both sides moved by the pointer's distance, so the view stays centred.
    expect(Math.abs(during.x - (before.x - 60))).toBeLessThan(2)
    expect(Math.abs(during.x + during.width - (right.x + 60 - 8))).toBeLessThan(
      2,
    )
    // The address waits for the release, and the view sees the live size.
    expect(viewportOf(page.url())).toBe('390x844')
    await sees(page, 510, 844)
    await page.mouse.up()
    await expect.poll(() => viewportOf(page.url()), WAIT).toBe('510x844')
    await shot(page, 'drag-after')

    const left = await centreOf(page, 'left')
    await page.mouse.move(left.x, left.y)
    await page.mouse.down()
    await page.mouse.move(left.x - 30, left.y, { steps: 4 })
    await page.mouse.up()
    await expect.poll(() => viewportOf(page.url()), WAIT).toBe('570x844')

    const bottom = await centreOf(page, 'bottom')
    await page.mouse.move(bottom.x, bottom.y)
    await page.mouse.down()
    await page.mouse.move(bottom.x, bottom.y - 44, { steps: 4 })
    await page.mouse.up()
    await expect.poll(() => viewportOf(page.url()), WAIT).toBe('570x800')

    const corner = await centreOf(page, 'bottomRight')
    await page.mouse.move(corner.x, corner.y)
    await page.mouse.down()
    await page.mouse.move(corner.x - 20, corner.y - 30, { steps: 4 })
    await page.mouse.up()
    await expect.poll(() => viewportOf(page.url()), WAIT).toBe('530x770')
    await sees(page, 530, 770)
    expect(await page.evaluate(() => history.length)).toBe(entries)
  }, 240_000)

  test('[VP-24] on a shrunk view the edge stays under the pointer', async () => {
    const page = await newPage()
    await openNotes(page, studio(), '?viewport=820x1180')
    await sees(page, 820, 1180)
    await expect.poll(() => label(page), WAIT).toMatch(/^820 × 1180 · \d+%$/)
    const right = await centreOf(page, 'right')
    await page.mouse.move(right.x, right.y)
    await page.mouse.down()
    for (const x of [30, 60, 90]) {
      await page.mouse.move(right.x + x, right.y, { steps: 3 })
      await expect
        .poll(async () => {
          const frame = (await viewFrame(page).boundingBox())!
          return Math.abs(frame.x + frame.width - (right.x + x - 8)) < 2
        }, WAIT)
        .toBe(true)
    }
    const shown = (await viewFrame(page).boundingBox())!
    await page.mouse.up()
    await expect.poll(() => viewportOf(page.url()), WAIT).not.toBe('820x1180')
    expect(viewportOf(page.url())).toMatch(/x1180$/)
    const width = Number(viewportOf(page.url())!.split('x')[0])
    // 90 pixels on screen on each side, divided by the scale.
    const scale = shown.height / 1180
    expect(scale).toBeLessThan(1)
    expect(Math.abs(width - (820 + 180 / scale))).toBeLessThan(3)
  }, 240_000)

  test('[VP-25] held past the space, the size keeps growing as the view shrinks, the view gets no pointer, and the address changes once, on release', async () => {
    const page = await newPage()
    await openNotes(page, studio(), '?viewport=390x844')
    await sees(page, 390, 844)
    const entries = await page.evaluate(() => history.length)
    const view = (await (await viewFrame(
      page,
    ).elementHandle())!.contentFrame())!
    const space = (await stage(page).boundingBox())!
    const right = await centreOf(page, 'right')
    await page.mouse.move(right.x, right.y)
    await page.mouse.down()
    await view.evaluate(() => {
      const counted = window as unknown as { moves: number }
      counted.moves = 0
      addEventListener('pointermove', () => counted.moves++)
    })
    await page.mouse.move(space.x + space.width - 2, right.y, { steps: 10 })
    const widthNow = async () => Number(/^(\d+)/.exec(await label(page))![1])
    const room = Math.round(space.width) - 48
    await expect.poll(widthNow, WAIT).toBeGreaterThan(room + 200)
    await expect.poll(() => label(page), WAIT).toMatch(/· \d+%$/)
    await shot(page, 'drag-past')
    const grown = (await viewFrame(page).boundingBox())!
    expect(grown.x).toBeGreaterThanOrEqual(space.x)
    expect(grown.x + grown.width).toBeLessThanOrEqual(space.x + space.width)
    // Still growing while the pointer stays there.
    const first = await widthNow()
    await expect.poll(widthNow, WAIT).toBeGreaterThan(first + 100)
    expect(
      await viewFrame(page).evaluate(
        (frame) => getComputedStyle(frame).pointerEvents,
      ),
    ).toBe('none')
    expect(
      await page.evaluate(() => getComputedStyle(document.body).userSelect),
    ).toBe('none')
    expect(viewportOf(page.url())).toBe('390x844')
    await page.mouse.up()
    await expect.poll(() => viewportOf(page.url()), WAIT).not.toBe('390x844')
    const [width, height] = viewportOf(page.url())!.split('x').map(Number)
    expect(width).toBeGreaterThan(first)
    expect(height).toBe(844)
    await sees(page, width!, 844)
    expect(
      await view.evaluate(() => (window as unknown as { moves: number }).moves),
    ).toBe(0)
    expect(
      await viewFrame(page).evaluate(
        (frame) => getComputedStyle(frame).pointerEvents,
      ),
    ).toBe('auto')
    expect(
      await page.evaluate(() => getComputedStyle(document.body).userSelect),
    ).not.toBe('none')
    expect(await page.evaluate(() => history.length)).toBe(entries)
  }, 240_000)

  test('[VP-26] no handles at Fit to window, and the file list’s own edge still resizes the list', async () => {
    const page = await newPage()
    await openNotes(page, studio())
    expect(await page.locator('[data-viewport-handle]').count()).toBe(0)
    const nav = page.getByRole('separator', {
      name: 'Resize card explorations',
    })
    const list = page.getByRole('complementary', { name: 'Card Explorations' })
    const start = Math.round((await list.boundingBox())!.width)
    const edge = (await nav.boundingBox())!
    // Nothing of the stage's covers the list's edge.
    expect(
      await page.evaluate(
        ([x, y]) => document.elementFromPoint(x!, y!)?.getAttribute('role'),
        [edge.x, edge.y + edge.height / 2],
      ),
    ).toBe('separator')
    // Towards the list: moving over the view would hand the mouse to its
    // document, which the list's edge doesn't follow.
    const y = edge.y + edge.height / 2
    await page.mouse.move(edge.x - 2, y)
    await page.mouse.down()
    await page.mouse.move(edge.x - 42, y, { steps: 4 })
    await page.mouse.up()
    await expect
      .poll(async () => Math.round((await list.boundingBox())!.width), WAIT)
      .toBe(start - 40)
    expect(viewportOf(page.url())).toBeNull()
  }, 240_000)

  test('[VP-27] the right and bottom edges work by keyboard with a name and a value; Enter or a double-click returns to Fit to window', async () => {
    const page = await newPage()
    await openNotes(page, studio(), '?viewport=390x844')
    await sees(page, 390, 844)
    const width = page.getByRole('separator', { name: 'Viewport width' })
    const height = page.getByRole('separator', { name: 'Viewport height' })
    expect(await width.getAttribute('aria-valuenow')).toBe('390')
    expect(await width.getAttribute('aria-valuemin')).toBe('240')
    expect(await width.getAttribute('aria-valuemax')).toBe('3840')
    expect(await height.getAttribute('aria-valuenow')).toBe('844')
    await width.focus()
    await page.keyboard.press('ArrowRight')
    await expect
      .poll(() => width.getAttribute('aria-valuenow'), WAIT)
      .toBe('398')
    await page.keyboard.press('Shift+ArrowLeft')
    await expect
      .poll(() => width.getAttribute('aria-valuenow'), WAIT)
      .toBe('374')
    await height.focus()
    await page.keyboard.press('ArrowUp')
    await expect.poll(() => viewportOf(page.url()), WAIT).toBe('374x836')
    await sees(page, 374, 836)
    await page.keyboard.press('Enter')
    await expect.poll(() => viewportOf(page.url()), WAIT).toBeNull()
    expect(await page.locator('[data-viewport-handle]').count()).toBe(0)

    for (const edge of [
      'left',
      'right',
      'bottom',
      'bottomLeft',
      'bottomRight',
    ]) {
      await choose(page, 'Phone')
      await expect.poll(() => viewportOf(page.url()), WAIT).toBe('390x844')
      const at = await centreOf(page, edge)
      await page.mouse.dblclick(at.x, at.y)
      await expect.poll(() => viewportOf(page.url()), WAIT).toBeNull()
      await expect.poll(() => label(page), WAIT).toBe('')
    }
  }, 240_000)

  test('[VP-28] Escape or a cancelled pointer returns to the size before the drag, and leaving mid-drag leaves nothing behind', async () => {
    const page = await newPage()
    await page.setViewportSize({ width: 1600, height: 1100 })
    await page.goto(address(studio(), BRIEF))
    await expect.poll(() => artifactOf(page.url()), WAIT).toBe(BRIEF)
    await page
      .getByRole('navigation', { name: 'Card Explorations' })
      .getByRole('treeitem', { name: 'Notes', exact: true })
      .click()
    await expect
      .poll(async () => (await observed(page))?.heading, LIVE)
      .toBe('Notes')
    await choose(page, 'Phone')
    await sees(page, 390, 844)

    const right = await centreOf(page, 'right')
    await page.mouse.move(right.x, right.y)
    await page.mouse.down()
    await page.mouse.move(right.x + 50, right.y, { steps: 4 })
    await showsSize(page, 490, 844)
    await page.keyboard.press('Escape')
    await showsSize(page, 390, 844)
    await page.mouse.move(right.x + 120, right.y, { steps: 4 })
    await page.mouse.up()
    await showsSize(page, 390, 844)
    expect(viewportOf(page.url())).toBe('390x844')

    await page.mouse.move(right.x, right.y)
    await page.mouse.down()
    await page.mouse.move(right.x + 50, right.y, { steps: 4 })
    await showsSize(page, 490, 844)
    await handle(page, 'right').dispatchEvent('pointercancel', {
      pointerId: 1,
    })
    await showsSize(page, 390, 844)
    await page.mouse.up()
    expect(viewportOf(page.url())).toBe('390x844')

    // Back to the document mid-drag: the stage goes away with nothing left.
    await page.mouse.move(right.x, right.y)
    await page.mouse.down()
    await page.mouse.move(right.x + 50, right.y, { steps: 4 })
    await showsSize(page, 490, 844)
    await page.goBack()
    await expect.poll(() => artifactOf(page.url()), WAIT).toBe(BRIEF)
    await page.mouse.up()
    expect(
      await page.evaluate(() => [
        document.body.style.userSelect,
        document.body.style.cursor,
      ]),
    ).toEqual(['', ''])
    expect(viewportOf(page.url())).not.toBe('490x844')
    await page.goForward()
    await sees(page, 390, 844)
    await showsSize(page, 390, 844)
    expect(viewportOf(page.url())).toBe('390x844')
  }, 240_000)

  test('[VP-29] a typed width left for Fit to window, the × or a preset gives way to that choice', async () => {
    const page = await newPage()
    await openNotes(page, studio())
    const fitChoice = choice(page, 'Fit to window')
    const close = fitButton(page)
    /** The address and the top bar stay on `want` once writes settle. */
    const settles = async (want: string | null) => {
      await expect.poll(() => viewportOf(page.url()), WAIT).toBe(want)
      await page.waitForTimeout(800)
      expect(viewportOf(page.url())).toBe(want)
    }

    await trigger(page).click()
    await field(page, 'Width').fill('500')
    await fitChoice.click()
    await settles(null)
    await expect.poll(() => label(page), WAIT).toBe('')

    await trigger(page).click()
    await field(page, 'Width').fill('500')
    await choice(page, 'Tablet').click()
    await settles('820x1180')
    await sees(page, 820, 1180)

    await trigger(page).click()
    await field(page, 'Width').fill('500')
    await close.click()
    await settles(null)

    // The field left and the choice made in the same moment, while the
    // first write is still on its way.
    await trigger(page).click()
    await field(page, 'Width').fill('500')
    await panel(page).evaluate((element) => {
      ;(document.activeElement as HTMLElement).blur()
      element.querySelector<HTMLElement>('[data-viewport-choice]')!.click()
    })
    await settles(null)
    await expect.poll(() => label(page), WAIT).toBe('')
  }, 240_000)

  test('[VP-60] a width typed and left for another view opens that view at the typed width', async () => {
    const page = await newPage()
    await openNotes(page, studio(), '?viewport=600x844')
    await sees(page, 600, 844)
    await trigger(page).click()
    await field(page, 'Width').fill('650')
    // An ordinary click: the field leaves as the pointer goes down.
    await row(page, 'Card').click()
    await expect.poll(() => artifactOf(page.url()), WAIT).toMatch(/^vvc/)
    await expect.poll(() => viewportOf(page.url()), WAIT).toBe('650x844')
    await sees(page, 650, 844)
    await page.waitForTimeout(800)
    expect(viewportOf(page.url())).toBe('650x844')
    expect(artifactOf(page.url())).toMatch(/^vvc/)
  }, 240_000)

  test('[VP-61] a move to another artifact wins over a size still being written, in either order, and a cancelled move leaves the size where it was asked', async () => {
    const page = await newPage()
    /** Types `width`, then runs `steps` in one task: blur, click on a row. */
    const race = async (width: string, steps: string[]) => {
      await trigger(page).click()
      await field(page, 'Width').fill(width)
      await page.evaluate((order) => {
        const rowLink = (name: string) =>
          [
            ...document.querySelectorAll<HTMLElement>('nav [role="treeitem"]'),
          ].find((item) => item.textContent?.trim().startsWith(name))!
        for (const step of order) {
          if (step === 'blur') (document.activeElement as HTMLElement).blur()
          else (rowLink(step).querySelector('a') ?? rowLink(step)).click()
        }
      }, steps)
    }
    const settles = async (artifact: RegExp | string, size: string) => {
      await expect.poll(() => artifactOf(page.url()), WAIT).toMatch(artifact)
      await expect.poll(() => viewportOf(page.url()), WAIT).toBe(size)
      await page.waitForTimeout(800)
      expect(artifactOf(page.url())).toMatch(artifact)
      expect(viewportOf(page.url())).toBe(size)
    }

    await openNotes(page, studio(), '?viewport=600x844')
    await sees(page, 600, 844)
    await race('500', ['blur', 'Card'])
    await settles(/^vvc/, '500x844')
    await sees(page, 500, 844)

    await row(page, 'Notes').click()
    await settles(NOTES, '500x844')
    await sees(page, 500, 844)
    await race('520', ['Card', 'blur'])
    await settles(/^vvc/, '520x844')
    await sees(page, 520, 844)

    // The move to Notes is cancelled by a click back on the open view.
    const open = artifactOf(page.url())
    await race('540', ['blur', 'Notes', 'Card'])
    await settles(open!, '540x844')
    await sees(page, 540, 844)
  }, 240_000)

  test('[VP-77] a size whose write fails late never cancels a newer move, and the size goes along', async () => {
    const page = await newPage()
    await openNotes(page, studio(), '?viewport=390x844')
    await sees(page, 390, 844)
    await page.evaluate(() => {
      const root = document.querySelector('#__nuxt') as unknown as {
        __vue_app__: {
          config: { globalProperties: { $router: import('vue-router').Router } }
        }
      }
      const router = root.__vue_app__.config.globalProperties.$router
      const pause = (time: number) =>
        new Promise((resolve) => setTimeout(resolve, time))
      let failed = false
      router.beforeEach(async (to, from) => {
        if (to.path !== from.path) return void (await pause(400))
        if (failed) return
        failed = true
        await pause(150)
        throw new Error('The write failed')
      })
    })
    await choose(page, 'Tablet')
    await page.waitForTimeout(50)
    await row(page, 'Card').click()
    await expect.poll(() => artifactOf(page.url()), WAIT).toMatch(/^vvc/)
    await expect.poll(() => viewportOf(page.url()), WAIT).toBe('820x1180')
    await page.waitForTimeout(800)
    expect(artifactOf(page.url())).toMatch(/^vvc/)
    await sees(page, 820, 1180)
  }, 240_000)

  test('[VP-78] a refused write is not repeated, and the next size is written', async () => {
    const page = await newPage()
    await openNotes(page, studio(), '?viewport=390x844')
    await sees(page, 390, 844)
    await page.evaluate(() => {
      const root = document.querySelector('#__nuxt') as unknown as {
        __vue_app__: {
          config: { globalProperties: { $router: import('vue-router').Router } }
        }
      }
      const probe = window as unknown as { asked: number; allow: boolean }
      probe.asked = 0
      probe.allow = false
      root.__vue_app__.config.globalProperties.$router.beforeEach(() => {
        probe.asked += 1
        // Stops a runaway loop, so a failure reads as a count.
        return probe.allow || probe.asked > 20
      })
    })
    await choose(page, 'Tablet')
    await sees(page, 820, 1180)
    await page.waitForTimeout(800)
    expect(
      await page.evaluate(() => (window as unknown as { asked: number }).asked),
    ).toBe(1)
    await page.evaluate(() => {
      ;(window as unknown as { allow: boolean }).allow = true
    })
    await choose(page, 'Laptop')
    await expect.poll(() => viewportOf(page.url()), WAIT).toBe('1280x800')
  }, 240_000)

  test('[VP-79] an address that brings another size to the open view is followed', async () => {
    const page = await newPage()
    await openNotes(page, studio(), '?viewport=640x600')
    await sees(page, 640, 600)
    const go = (viewport: string) =>
      page.evaluate(async (size) => {
        const root = document.querySelector('#__nuxt') as unknown as {
          __vue_app__: {
            config: {
              globalProperties: { $router: import('vue-router').Router }
            }
          }
        }
        const router = root.__vue_app__.config.globalProperties.$router
        await router.push({
          path: router.currentRoute.value.path,
          query: { viewport: size },
        })
      }, viewport)
    await go('820x1180')
    await sees(page, 820, 1180)
    await page.waitForTimeout(800)
    expect(viewportOf(page.url())).toBe('820x1180')
    // Also a size the control itself wrote earlier.
    await choose(page, 'Laptop')
    await expect.poll(() => viewportOf(page.url()), WAIT).toBe('1280x800')
    await go('640x600')
    await sees(page, 640, 600)
    await go('1280x800')
    await sees(page, 1280, 800)
    await page.waitForTimeout(800)
    expect(viewportOf(page.url())).toBe('1280x800')
  }, 240_000)

  test('[VP-62] releasing a drag never lays the view out at the old size again', async () => {
    const page = await newPage()
    await openNotes(page, studio(), '?viewport=390x844')
    await sees(page, 390, 844)
    // Every width the view's own document lays out at, as it happens.
    await viewFrame(page)
      .contentFrame()
      .locator('html')
      .evaluate(() => {
        const seen: number[] = []
        ;(window as unknown as { widths: number[] }).widths = seen
        new ResizeObserver(() => seen.push(innerWidth)).observe(
          document.documentElement,
        )
      })
    const right = await centreOf(page, 'right')
    await page.mouse.move(right.x, right.y)
    await page.mouse.down()
    await page.mouse.move(right.x + 60, right.y, { steps: 6 })
    await showsSize(page, 510, 844)
    await page.mouse.up()
    await expect.poll(() => viewportOf(page.url()), WAIT).toBe('510x844')
    await page.waitForTimeout(500)
    const widths = await viewFrame(page)
      .contentFrame()
      .locator('html')
      .evaluate(() => (window as unknown as { widths: number[] }).widths)
    const peak = widths.indexOf(510)
    expect(peak, widths.join(' ')).toBeGreaterThan(-1)
    expect(widths.slice(peak), widths.join(' ')).toEqual(
      widths.slice(peak).map(() => 510),
    )
  }, 240_000)

  test('[VP-63] Rotate after a typed width, without Enter, turns the typed size', async () => {
    const page = await newPage()
    await openNotes(page, studio(), '?viewport=510x844')
    await sees(page, 510, 844)
    await trigger(page).click()
    await field(page, 'Width').fill('600')
    await panel(page).getByRole('button', { name: 'Rotate' }).click()
    await expect.poll(() => viewportOf(page.url()), WAIT).toBe('844x600')
    await sees(page, 844, 600)
    await page.waitForTimeout(800)
    expect(viewportOf(page.url())).toBe('844x600')
  }, 240_000)

  test('[VP-64] a typed size applies when a click outside closes the panel, and Escape throws it away', async () => {
    const page = await newPage()
    await openNotes(page, studio(), '?viewport=390x844')
    await sees(page, 390, 844)
    await trigger(page).click()
    await field(page, 'Width').fill('640')
    // The grey ground beside the frame.
    const ground = (await stage(page).boundingBox())!
    await page.mouse.click(ground.x + 4, ground.y + 4)
    await expect.poll(() => panel(page).isVisible(), WAIT).toBe(false)
    await expect.poll(() => viewportOf(page.url()), WAIT).toBe('640x844')
    await sees(page, 640, 844)

    await trigger(page).click()
    await field(page, 'Height').fill('700')
    await page.keyboard.press('Escape')
    await expect.poll(() => panel(page).isVisible(), WAIT).toBe(false)
    await page.waitForTimeout(800)
    expect(viewportOf(page.url())).toBe('640x844')
    await trigger(page).click()
    expect(await field(page, 'Height').inputValue()).toBe('844')
  }, 240_000)

  test('[VP-66] a move and a release before the next frame keep the final movement', async () => {
    const page = await newPage()
    await openNotes(page, studio(), '?viewport=390x844')
    await sees(page, 390, 844)
    const right = await centreOf(page, 'right')
    await page.mouse.move(right.x, right.y)
    await page.mouse.down()
    // Both in one task, so no animation frame runs between them.
    await handle(page, 'right').evaluate((element, x) => {
      const at = { clientX: x, clientY: 0, bubbles: true, pointerId: 1 }
      const box = element.getBoundingClientRect()
      at.clientY = box.top + box.height / 2
      element.dispatchEvent(new PointerEvent('pointermove', at))
      element.dispatchEvent(new PointerEvent('pointerup', at))
    }, right.x + 60)
    await page.mouse.up()
    await expect.poll(() => viewportOf(page.url()), WAIT).toBe('510x844')
    await sees(page, 510, 844)
  }, 240_000)

  test('[VP-67] the edges come right after the top bar in the tab order, with a visible ring, a value in pixels and a hint naming the keys', async () => {
    const page = await newPage()
    await openNotes(page, studio(), '?viewport=390x844')
    await sees(page, 390, 844)
    await expect
      .poll(() => trigger(page).getAttribute('aria-label'), WAIT)
      .toMatch(/^Viewport size, 390 by 844(, shown at \d+%)?$/)
    const width = page.getByRole('separator', { name: 'Viewport width' })
    expect(await width.getAttribute('aria-valuetext')).toBe('390 pixels')
    expect(
      await page
        .getByRole('separator', { name: 'Viewport height' })
        .getAttribute('aria-valuetext'),
    ).toBe('844 pixels')
    expect(await width.getAttribute('title')).toMatch(/arrow keys/i)
    expect(await width.getAttribute('title')).toMatch(/Enter/)

    await trigger(page).focus()
    let presses = 0
    const focusedIsWidth = () =>
      width.evaluate((element) => element === document.activeElement)
    while (!(await focusedIsWidth()) && presses < 12) {
      await page.keyboard.press('Tab')
      presses++
    }
    expect(await focusedIsWidth()).toBe(true)
    // Only the top bar's own controls come between, never the view's.
    expect(presses).toBeLessThanOrEqual(8)
    expect(
      await width.evaluate((element) => {
        const frame = document.querySelector(
          '[data-preview-session] iframe[data-preview-frame]',
        )!
        return Boolean(
          element.compareDocumentPosition(frame) &
          Node.DOCUMENT_POSITION_FOLLOWING,
        )
      }),
    ).toBe(true)
    const ring = await width.evaluate((element) => {
      const pill = element.firstElementChild as HTMLElement
      const own = getComputedStyle(element)
      const inner = getComputedStyle(pill)
      return [own.boxShadow, own.outlineStyle, inner.boxShadow].join(' | ')
    })
    expect(ring).toMatch(/rgb/)
    await shot(page, 'grip-focus')
  }, 240_000)

  test('[VP-68] the grips stand out from the grey ground at rest, at 3:1 or more', async () => {
    const page = await newPage()
    await openNotes(page, studio(), '?viewport=390x844')
    await sees(page, 390, 844)
    await page.mouse.move(2, 2)
    const ratio = await handle(page, 'right').evaluate((element) => {
      // A canvas reads any colour notation and lays the pill over the ground.
      const context = document.createElement('canvas').getContext('2d')!
      const paint = (...colours: string[]) => {
        context.clearRect(0, 0, 1, 1)
        for (const colour of colours) {
          context.fillStyle = colour
          context.fillRect(0, 0, 1, 1)
        }
        const [r, g, b] = context.getImageData(0, 0, 1, 1).data
        return { r: r!, g: g!, b: b! }
      }
      const stage = element.closest('[data-viewport-stage]')!
      const groundColour = getComputedStyle(stage).backgroundColor
      const ground = paint(groundColour)
      const pill = paint(
        groundColour,
        getComputedStyle(element.firstElementChild!).backgroundColor,
      )
      const light = (c: { r: number; g: number; b: number }) => {
        const channel = (v: number) => {
          const s = v / 255
          return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
        }
        return (
          0.2126 * channel(c.r) + 0.7152 * channel(c.g) + 0.0722 * channel(c.b)
        )
      }
      const a = light(pill)
      const b = light(ground)
      return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
    })
    expect(ratio).toBeGreaterThanOrEqual(3)
    await shot(page, 'grip-rest')
  }, 240_000)

  test('[VP-70] in the panel, arrows move the one tab stop, the choices repeat no name, and the fields take px', async () => {
    const page = await newPage()
    await openNotes(page, studio(), '?viewport=390x844')
    await sees(page, 390, 844)
    await trigger(page).click()
    await choice(page, 'Phone').focus()
    await page.keyboard.press('ArrowUp')
    await expect
      .poll(() =>
        choice(page, 'Small phone').evaluate(
          (element) => element === document.activeElement,
        ),
      )
      .toBe(true)
    await page.keyboard.press('Tab')
    await expect
      .poll(() =>
        field(page, 'Width').evaluate(
          (element) => element === document.activeElement,
        ),
      )
      .toBe(true)
    // Only the panel itself is named Viewport size.
    expect(
      await panel(page).getByRole('group', { name: 'Viewport size' }).count(),
    ).toBe(0)
    expect(await panel(page).getByText('px', { exact: true }).count()).toBe(2)

    await field(page, 'Width').fill('400px')
    await field(page, 'Width').press('Enter')
    await sees(page, 400, 844)
    await field(page, 'Height').fill('700 PX')
    await field(page, 'Height').press('Enter')
    await sees(page, 400, 700)
    expect(await field(page, 'Width').inputValue()).toBe('400')

    // At Fit to window the fields are empty, with no size suggested.
    await choice(page, 'Fit to window').click()
    await trigger(page).click()
    for (const name of ['Width', 'Height'] as const) {
      expect(await field(page, name).inputValue()).toBe('')
      expect(await field(page, name).getAttribute('placeholder')).toBeNull()
    }
    await shot(page, 'panel')
  }, 240_000)

  test('[VP-75] the keyboard alone reaches the button, a preset, Custom, both fields and Rotate', async () => {
    const page = await newPage()
    await openNotes(page, studio())
    const focused = (locator: ReturnType<typeof trigger>) =>
      expect
        .poll(
          () =>
            locator.evaluate((element) => element === document.activeElement),
          WAIT,
        )
        .toBe(true)
    await page.locator('body').focus()
    for (let presses = 0; presses < 60; presses++) {
      const name = await page.evaluate(() =>
        document.activeElement?.getAttribute('aria-label'),
      )
      if (name === 'Viewport size') break
      await page.keyboard.press('Tab')
    }
    await focused(trigger(page))
    await page.keyboard.press('Enter')
    await expect.poll(() => panel(page).isVisible(), WAIT).toBe(true)
    await focused(choice(page, 'Fit to window'))
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('ArrowDown')
    await focused(choice(page, 'Phone'))
    await page.keyboard.press('Enter')
    await sees(page, 390, 844)
    await expect.poll(() => panel(page).isVisible(), WAIT).toBe(false)

    await focused(trigger(page))
    await page.keyboard.press('Enter')
    await focused(choice(page, 'Phone'))
    await page.keyboard.press('End')
    await focused(choice(page, 'Custom'))
    await page.keyboard.press('Enter')
    await focused(field(page, 'Width'))
    await page.keyboard.type('500')
    await page.keyboard.press('Tab')
    await focused(field(page, 'Height'))
    await sees(page, 500, 844)
    await page.keyboard.press('Control+A')
    await page.keyboard.type('700')
    await page.keyboard.press('Tab')
    await focused(panel(page).getByRole('button', { name: 'Rotate' }))
    await sees(page, 500, 700)
    await page.keyboard.press('Enter')
    await sees(page, 700, 500)
    await expect.poll(() => viewportOf(page.url()), WAIT).toBe('700x500')
  }, 240_000)

  test('[VP-30] Enter on an edge or the × returns to Fit to window and leaves focus on the Viewport size button', async () => {
    const page = await newPage()
    await openNotes(page, studio(), '?viewport=390x844')
    await sees(page, 390, 844)
    const focusedName = () =>
      page.evaluate(() => {
        const active = document.activeElement
        return active === document.body
          ? 'body'
          : (active?.getAttribute('aria-label') ?? active?.tagName)
      })
    for (const name of ['Viewport width', 'Viewport height']) {
      await page.getByRole('separator', { name }).focus()
      await page.keyboard.press('Enter')
      await expect.poll(() => viewportOf(page.url()), WAIT).toBeNull()
      await expect.poll(focusedName, WAIT).toBe('Viewport size')
      await choose(page, 'Phone')
      await page.keyboard.press('Escape')
      await expect.poll(() => viewportOf(page.url()), WAIT).toBe('390x844')
    }
    const close = fitButton(page)
    await close.focus()
    await page.keyboard.press('Enter')
    await expect.poll(() => viewportOf(page.url()), WAIT).toBeNull()
    await expect.poll(focusedName, WAIT).toBe('Viewport size')
    // The button still works from there.
    await page.keyboard.press('Enter')
    await expect.poll(() => panel(page).isVisible(), WAIT).toBe(true)
  }, 240_000)
}

describe('viewport size: custom sizes and dragging, on the dev server', () => {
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

describe('viewport size: custom sizes and dragging, in the static build', () => {
  const newPage = useBrowser()
  let site: RunningStudio
  beforeAll(async () => {
    site = await startStaticSite('/studio-viewport-drag/', env)
  })
  afterAll(async () => {
    await site?.stop()
  })

  sharedScenarios(() => site, newPage)
})
