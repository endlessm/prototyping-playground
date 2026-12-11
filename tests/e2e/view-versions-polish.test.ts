// View versions, polish after the UX and code reviews: keyboard focus and
// announcements for Pick and Reject, the open card kept in sight, directions
// that open by keyboard and touch, a filled Picked mark, where the next
// version comes from, card names and descriptions, Compare chosen from the
// strip under a filter, and the copy. The studio runs as Ada on a disposable
// copy of tests/fixtures/view-versions: Card Explorations, whose Card has
// four versions (v02 picked, v03 rejected, directions on v01 and v03, a next
// direction) and whose Badge has two, none picked.
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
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
const content = mkdtempSync(path.join('.e2e', 'versions-polish-'))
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
const BADGE_V02 = 'vvb2000000000001'
const WAIT = { timeout: 60_000 }

const address = (studio: RunningStudio, artifact: string) =>
  `${studio.url}prototypes/${PROTOTYPE}/artifacts/${artifact}`
const strip = (page: Page) => page.getByRole('region', { name: /^Versions/ })
const card = (page: Page, name: string): Locator =>
  strip(page).locator(`[data-version="${name}"]`)
const order = (page: Page) =>
  expect.poll(
    () =>
      strip(page)
        .locator('[data-version]')
        .evaluateAll((items) =>
          items.map((item) => item.getAttribute('data-version')),
        ),
    WAIT,
  )
const filter = (page: Page, name: RegExp) =>
  strip(page)
    .getByRole('group', { name: 'Filter versions' })
    .getByRole('button', { name })
const compared = (page: Page) =>
  page.getByRole('region', { name: /^Compared version/ })
const comparedName = (page: Page) =>
  expect.poll(async () => {
    const found = compared(page)
    return (await found.count()) ? found.getAttribute('aria-label') : null
  }, WAIT)
const artifactOf = (url: string) => url.split('/artifacts/')[1]
const stored = () =>
  JSON.parse(
    readFileSync(path.join(content, CARD_FOLDER, 'versions.json'), 'utf8'),
  ) as { status?: Record<string, string>; direction?: Record<string, string> }
/** The focused element's name and the card holding it. */
const focused = (page: Page) =>
  page.evaluate(() => {
    const active = document.activeElement
    return {
      name: active?.getAttribute('aria-label'),
      card: active?.closest('[data-version]')?.getAttribute('data-version'),
    }
  })
/** What a screen reader hears after an element's name. */
const description = (target: Locator) =>
  target.evaluate((element) =>
    (element.getAttribute('aria-describedby') ?? '')
      .split(' ')
      .map((id) => document.getElementById(id)?.textContent ?? '')
      .join(' ')
      .trim(),
  )
/** Whether a card sits wholly inside the strip's visible width. */
const inSight = (page: Page, name: string) =>
  card(page, name).evaluate((item) => {
    const list = item.closest('ol')!.getBoundingClientRect()
    const box = item.getBoundingClientRect()
    return box.left >= list.left - 1 && box.right <= list.right + 1
  })
const outline = (target: Locator) =>
  target.evaluate((element) => getComputedStyle(element).outlineStyle)

describe('view versions: polish, on the dev server', () => {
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
  // Each scenario starts from the fixture's statuses and directions.
  beforeEach(() => {
    cpSync(
      path.join(FIXTURE, CARD_FOLDER, 'versions.json'),
      path.join(content, CARD_FOLDER, 'versions.json'),
    )
  })
  async function open(page: Page, version: string) {
    await page.goto(address(studio, version))
    await expect
      .poll(() => card(page, 'next').textContent(), WAIT)
      .toContain('v05')
  }

  test('[VER-70] Pick, Reject and putting back keep the keyboard on the pressed button and say what changed', async () => {
    const page = await newPage()
    await open(page, CARD.v04)
    const status = strip(page).getByRole('status')
    const press = async (label: 'Pick' | 'Reject', pressed: string) => {
      const button = card(page, 'v04').getByRole('button', {
        name: label,
        exact: true,
      })
      await button.focus()
      await page.keyboard.press('Enter')
      await expect
        .poll(() => button.getAttribute('aria-pressed'), WAIT)
        .toBe(pressed)
      // Past the manifest's push, the keyboard is still there.
      await page.waitForTimeout(1500)
      expect(await focused(page)).toEqual({ name: label, card: 'v04' })
    }
    await press('Pick', 'true')
    await expect.poll(() => status.textContent(), WAIT).toBe('v04: Picked')
    await press('Pick', 'false')
    await expect
      .poll(() => status.textContent(), WAIT)
      .toBe('v04: In the running')
    await press('Reject', 'true')
    await expect.poll(() => status.textContent(), WAIT).toBe('v04: Rejected')
    expect(stored().status?.[CARD.v04]).toBe('rejected')
  }, 180_000)

  test('[VER-71] the open card scrolls into sight on load and whenever the open version changes', async () => {
    const page = await newPage()
    await page.setViewportSize({ width: 900, height: 700 })
    await open(page, CARD.v01)
    await expect.poll(() => inSight(page, 'v01'), WAIT).toBe(true)

    await open(page, CARD.v04)
    await expect.poll(() => inSight(page, 'v04'), WAIT).toBe(true)
    const older = page.getByRole('button', { name: 'Older version' })
    for (const [name, id] of [
      ['v03', CARD.v03],
      ['v02', CARD.v02],
      ['v01', CARD.v01],
    ] as const) {
      await older.click()
      await expect.poll(() => artifactOf(page.url()), WAIT).toBe(id)
      await expect.poll(() => inSight(page, name), WAIT).toBe(true)
    }
  }, 180_000)

  test('[VER-72] a version’s direction opens from its note by keyboard, and Escape returns', async () => {
    const page = await newPage()
    await open(page, CARD.v04)
    const note = card(page, 'v01').getByRole('button', {
      name: 'Direction from v01: Make the art bigger.',
    })
    await note.focus()
    await page.keyboard.press('Enter')
    const dialog = page.getByRole('dialog')
    await expect
      .poll(() => dialog.innerText(), WAIT)
      .toMatch(/Direction from v01\s+Make the art bigger\./)
    // It reads; the open card is where the owner writes.
    expect(await dialog.getByRole('textbox').count()).toBe(0)
    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'detached', ...WAIT })
    expect((await focused(page)).card).toBe('v01')
  }, 180_000)

  test('[VER-73] the Picked mark is filled, unlike the Pick button', async () => {
    const page = await newPage()
    await open(page, CARD.v02)
    // A filled shape: a background that isn't an icon's mask.
    const fill = (target: Locator) =>
      target.evaluate((element) =>
        [element, ...element.querySelectorAll('*')].some((part) => {
          const style = getComputedStyle(part)
          return (
            style.backgroundColor !== 'rgba(0, 0, 0, 0)' &&
            style.backgroundColor !== 'transparent' &&
            style.maskImage === 'none'
          )
        }),
      )
    const mark = card(page, 'v02').getByRole('img', { name: 'Picked' })
    await mark.waitFor(WAIT)
    expect(await fill(mark)).toBe(true)
    expect(
      await fill(
        card(page, 'v04').getByRole('img', { name: 'In the running' }),
      ),
    ).toBe(false)
  }, 180_000)

  test('[VER-74] the Next card says which version New version copies: the picked one, else the newest', async () => {
    const page = await newPage()
    await open(page, CARD.v04)
    await expect
      .poll(() => card(page, 'next').innerText(), WAIT)
      .toContain('From v02')
    await card(page, 'v04')
      .getByRole('button', { name: 'Pick', exact: true })
      .click()
    await expect
      .poll(() => card(page, 'next').innerText(), WAIT)
      .toContain('From v04')
    // Badge has no pick: its newest.
    await page.goto(address(studio, BADGE_V02))
    await expect
      .poll(() => card(page, 'next').innerText(), WAIT)
      .toContain('From v02')
    await expect
      .poll(() => card(page, 'next').innerText(), WAIT)
      .toContain('v03')
  }, 180_000)

  test('[VER-75] a card’s link carries its status and direction, and a folded tab says it is rejected', async () => {
    const page = await newPage()
    await open(page, CARD.v04)
    const link = card(page, 'v01').getByRole('link', { name: 'v01' })
    await link.waitFor(WAIT)
    expect(await description(link)).toBe(
      'In the running. Direction from v01: Make the art bigger.',
    )
    expect(
      await description(card(page, 'v02').getByRole('link', { name: 'v02' })),
    ).toBe('Picked')
    expect(
      await card(page, 'v03')
        .getByRole('button', { name: 'Unfold v03, Rejected', exact: true })
        .count(),
    ).toBe(1)
  }, 180_000)

  test('[VER-76] Compare still chooses from the strip under a filter, the open card stays, and empty filters are off', async () => {
    const page = await newPage()
    await open(page, CARD.v04)
    const compare = strip(page).getByRole('button', {
      name: 'Compare',
      exact: true,
    })
    await compare.click()
    await comparedName(page).toBe('Compared version v02')
    await filter(page, /^Rejected\s*1$/).click()
    // The open version stays in sight, with its Compare button.
    await order(page).toEqual(['next', 'v04', 'v03'])
    expect(await compare.getAttribute('aria-pressed')).toBe('true')
    await card(page, 'v03')
      .getByRole('button', { name: /^Unfold v03/ })
      .click()
    await card(page, 'v03').getByRole('link').click()
    await comparedName(page).toBe('Compared version v03')
    expect(artifactOf(page.url())).toBe(CARD.v04)
    await filter(page, /^Rejected\s*1$/).click()

    // With nothing picked, Picked has nothing to show.
    await page.goto(address(studio, CARD.v02))
    const pick = card(page, 'v02').getByRole('button', {
      name: 'Pick',
      exact: true,
    })
    await expect
      .poll(() => pick.getAttribute('aria-pressed'), WAIT)
      .toBe('true')
    await pick.click()
    await expect
      .poll(() => filter(page, /^Picked\s*0$/).isDisabled(), WAIT)
      .toBe(true)
    expect(await filter(page, /^In the running\s*3$/).isEnabled()).toBe(true)
  }, 180_000)

  test('[VER-77] Compare skips a rejected version by default', async () => {
    const page = await newPage()
    await open(page, CARD.v02)
    await strip(page)
      .getByRole('button', { name: 'Compare', exact: true })
      .click()
    // v03, the next newer, is rejected: v04 instead.
    await comparedName(page).toBe('Compared version v04')
  }, 180_000)

  test('[VER-78] the Next direction’s button says Edit once one exists, and Ctrl+Enter saves a direction', async () => {
    const page = await newPage()
    await open(page, CARD.v04)
    await expect
      .poll(
        () =>
          card(page, 'next')
            .getByRole('button', {
              name: 'Edit direction for v05',
              exact: true,
            })
            .count(),
        WAIT,
      )
      .toBe(1)
    await card(page, 'v04')
      .getByRole('button', { name: 'Edit direction from v04', exact: true })
      .click()
    const field = page.getByRole('dialog').getByRole('textbox')
    await field.waitFor(WAIT)
    await field.fill('Thinner rule.')
    await field.press('Control+Enter')
    await page.getByRole('dialog').waitFor({ state: 'detached', ...WAIT })
    await expect
      .poll(() => stored().direction?.[CARD.v04], WAIT)
      .toBe('Thinner rule.')
  }, 180_000)

  test('[VER-79] the compared version’s card has a dashed outline, folded or not', async () => {
    const page = await newPage()
    await open(page, CARD.v04)
    await strip(page)
      .getByRole('button', { name: 'Compare', exact: true })
      .click()
    await comparedName(page).toBe('Compared version v02')
    const v02 = card(page, 'v02').getByRole('link', { name: 'v02' })
    await expect.poll(() => outline(v02), WAIT).toBe('dashed')
    expect(await description(v02)).toBe('Picked. Shown in Compare')
    expect(
      await outline(card(page, 'v04').getByRole('link', { name: 'v04' })),
    ).not.toBe('dashed')

    await card(page, 'v03')
      .getByRole('button', { name: /^Unfold v03/ })
      .click()
    await card(page, 'v03').getByRole('link').click()
    await comparedName(page).toBe('Compared version v03')
    await card(page, 'v03').getByRole('button', { name: 'Fold v03' }).click()
    const tab = card(page, 'v03').getByRole('button', { name: /^Unfold v03/ })
    await expect.poll(() => outline(tab), WAIT).toBe('dashed')
    expect(await outline(v02)).not.toBe('dashed')
  }, 180_000)
})

describe('view versions: polish, in the static build', () => {
  const newPage = useBrowser()
  let site: RunningStudio
  beforeAll(async () => {
    site = await startStaticSite('/studio-versions-polish/', env)
  })
  afterAll(async () => {
    await site?.stop()
  })

  test('[VER-72] [VER-74] a visitor reads a direction from its note and sees where the next version comes from', async () => {
    const page = await newPage()
    await page.goto(address(site, CARD.v04))
    await expect
      .poll(() => card(page, 'next').innerText(), WAIT)
      .toContain('From v02')
    await card(page, 'v03')
      .getByRole('button', { name: /^Unfold v03/ })
      .click()
    await card(page, 'v03')
      .getByRole('button', { name: /^Direction from v03: Too dark/ })
      .click()
    await expect
      .poll(() => page.getByRole('dialog').innerText(), WAIT)
      .toMatch(/Direction from v03\s+Too dark/)
    expect(await page.getByRole('dialog').getByRole('textbox').count()).toBe(0)
  }, 180_000)
})
