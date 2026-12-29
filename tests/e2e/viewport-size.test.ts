// Viewport size, ticket 01: presets. A view's top bar offers Viewport size;
// a preset gives the view's own document that width and height, centred on
// grey and shrunk to fit, and the size rides in the address while the
// person moves around the prototype. The studio runs as Ada on a disposable
// copy of tests/fixtures/view-versions (Card Explorations: Card has four
// versions, Notes is a plain view) with a few files added for these
// scenarios: a view with a counter and a link, an empty view, a document, a
// diagram and a second prototype.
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
  choose,
  fitButton as fit,
  label,
  trigger,
  viewportOf,
} from './setup/viewport'
import {
  startDevServer,
  startStaticSite,
  type RunningStudio,
} from './setup/studio'

mkdirSync('.e2e', { recursive: true })
const content = mkdtempSync(path.join('.e2e', 'viewport-size-'))
cpSync('tests/fixtures/view-versions', content, { recursive: true })
const folder = path.join(content, 'ada/card-explorations')
writeFileSync(
  path.join(folder, 'Size.vue'),
  `<!-- @studio-id vvsz000000000001 -->
<script setup lang="ts">
import { ref } from 'vue'
import { PrototypeLink } from '#studio/prototype'

const count = ref(0)
</script>

<template>
  <main>
    <h1>Size</h1>
    <button type="button" @click="count++">Add</button>
    <p>Count {{ count }}</p>
    <PrototypeLink to="Notes">Open notes</PrototypeLink>
  </main>
</template>
`,
)
writeFileSync(
  path.join(folder, 'Blank.vue'),
  '<!-- @studio-id vvbk000000000001 -->\n',
)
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
writeFileSync(
  path.join(folder, 'Flow.mmd'),
  `%% @studio-id vvdg000000000001
flowchart LR
  accTitle: Flow
  accDescr: One step to the next.
  A --> B
`,
)
writeFileSync(
  path.join(folder, 'Broken.vue'),
  `<!-- @studio-id vvbr000000000001 -->
<script setup lang="ts">
throw new Error('The broken view has no soil.')
</script>

<template>
  <main>
    <h1>Broken</h1>
  </main>
</template>
`,
)
writeFileSync(
  path.join(folder, 'Board.excalidraw'),
  `${JSON.stringify(
    {
      type: 'excalidraw',
      version: 2,
      studioVersion: 1,
      studioId: 'vvcv000000000001',
      elements: [],
      appState: { viewBackgroundColor: '#ffffff' },
      files: {},
    },
    null,
    2,
  )}\n`,
)
writeFileSync(
  path.join(folder, 'Links.vue'),
  `<!-- @studio-id vvnk000000000001 -->
<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
</script>

<template>
  <main>
    <h1>Links</h1>
    <PrototypeLink to="/prototypes/vv00000000000002/artifacts/vvaw000000000001">Go away</PrototypeLink>
    <PrototypeLink to="/prototypes/vv00000000000001/artifacts/vv0n000000000001?viewport=820x1180">Notes at tablet</PrototypeLink>
  </main>
</template>
`,
)
const meta = JSON.parse(readFileSync(path.join(folder, 'meta.json'), 'utf8'))
writeFileSync(
  path.join(folder, 'meta.json'),
  JSON.stringify(
    {
      ...meta,
      order: [
        ...meta.order,
        'Size.vue',
        'Blank.vue',
        'Brief.md',
        'Flow.mmd',
        'Broken.vue',
        'Board.excalidraw',
        'Links.vue',
      ],
    },
    null,
    2,
  ),
)
mkdirSync(path.join(content, 'ada/elsewhere'))
writeFileSync(
  path.join(content, 'ada/elsewhere/meta.json'),
  JSON.stringify(
    {
      formatVersion: 1,
      title: 'Elsewhere',
      created: '2026-12-10',
      studioId: 'vv00000000000002',
      ownerContributorId: 'ada0000000000001',
      systemId: null,
    },
    null,
    2,
  ),
)
writeFileSync(
  path.join(content, 'ada/elsewhere/Away.vue'),
  `<!-- @studio-id vvaw000000000001 -->
<template>
  <main>
    <h1>Away</h1>
  </main>
</template>
`,
)
// A prototype whose system was deleted: it waits for a rebuild.
mkdirSync(path.join(content, 'ada/waiting'))
writeFileSync(
  path.join(content, 'ada/waiting/meta.json'),
  JSON.stringify(
    {
      formatVersion: 1,
      title: 'Waiting',
      created: '2026-12-10',
      studioId: 'vv00000000000003',
      ownerContributorId: 'ada0000000000001',
      systemId: 'gn5y5tem00000001',
      systemMissing: { systemId: 'gn5y5tem00000001', label: 'Gone' },
    },
    null,
    2,
  ),
)
writeFileSync(
  path.join(content, 'ada/waiting/Wait.vue'),
  `<!-- @studio-id vvwt000000000001 -->
<template>
  <main>
    <h1>Wait</h1>
  </main>
</template>
`,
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
const ELSEWHERE = 'vv00000000000002'
const CARD = { v01: 'vvc1000000000001', v04: 'vvc4000000000001' }
const NOTES = 'vv0n000000000001'
const SIZE = 'vvsz000000000001'
const BLANK = 'vvbk000000000001'
const BRIEF = 'vvdc000000000001'
const FLOW = 'vvdg000000000001'
const AWAY = 'vvaw000000000001'
const BROKEN = 'vvbr000000000001'
const CANVAS = 'vvcv000000000001'
const LINKS = 'vvnk000000000001'
const WAITING = 'vv00000000000003'
const WAIT_VIEW = 'vvwt000000000001'
const WAIT = { timeout: 60_000 }
const LIVE = { timeout: 120_000 }
const PRESETS = [
  ['Small phone', 360, 800],
  ['Phone', 390, 844],
  ['Tablet', 820, 1180],
  ['Laptop', 1280, 800],
  ['Desktop', 1920, 1080],
  ['Large desktop', 2560, 1440],
  ['4K', 3840, 2160],
] as const

const address = (
  studio: RunningStudio,
  artifact: string,
  query = '',
  prototype = PROTOTYPE,
) => `${studio.url}prototypes/${prototype}/artifacts/${artifact}${query}`
const opens = (page: Page, id: string) =>
  expect.poll(() => artifactOf(page.url()), WAIT).toBe(id)

const tree = (page: Page) =>
  page.getByRole('navigation', { name: 'Card Explorations' })
const row = (page: Page, name: string) =>
  tree(page).getByRole('treeitem', { name, exact: true })
const strip = (page: Page) => page.getByRole('region', { name: /^Versions/ })
const stage = (page: Page) => page.locator('[data-viewport-stage]').first()
// The page's own frame: the strip's pictures have no preview session.
const viewFrame = (page: Page) =>
  page.locator('[data-preview-session] iframe[data-preview-frame]').first()

/** What the view's own document observes about its screen. */
async function observed(page: Page) {
  const frame = await (await viewFrame(page).elementHandle())?.contentFrame()
  if (!frame) return null
  return frame
    .evaluate(() => {
      const probe = document.createElement('div')
      probe.style.cssText = 'position:absolute;top:0;width:1px;height:100vh'
      document.body.append(probe)
      const vh = probe.offsetHeight
      probe.remove()
      return {
        width: innerWidth,
        height: innerHeight,
        vh,
        narrow: matchMedia('(max-width: 400px)').matches,
        loaded: performance.timeOrigin,
        heading: document.querySelector('h1')?.textContent ?? null,
      }
    })
    .catch(() => null)
}
const sees = (page: Page, width: number, height: number) =>
  expect
    .poll(async () => {
      const seen = await observed(page)
      return seen && [seen.width, seen.height, seen.vh]
    }, LIVE)
    .toEqual([width, height, height])
const heading = (page: Page, text: string) =>
  expect.poll(async () => (await observed(page))?.heading, LIVE).toBe(text)

function sharedScenarios(
  studio: () => RunningStudio,
  newPage: () => Promise<Page>,
) {
  test('[VP-04] Viewport size shows on views, plain or versioned, and not on documents or diagrams', async () => {
    const page = await newPage()
    await page.goto(address(studio(), NOTES))
    await heading(page, 'Notes')
    expect(await trigger(page).isVisible()).toBe(true)
    expect(await trigger(page).innerText()).toBe('')
    expect(await fit(page).count()).toBe(0)
    await page.goto(address(studio(), CARD.v04))
    await heading(page, 'Card v04')
    expect(await trigger(page).isVisible()).toBe(true)
    // Beside the versions switch, and the version arrows are gone.
    expect(
      await page.getByRole('button', { name: 'Hide versions' }).count(),
    ).toBe(1)
    expect(
      await page
        .getByRole('button', { name: /^(Newer|Older) version$/ })
        .count(),
    ).toBe(0)
    for (const [other, title] of [
      [BRIEF, 'Brief'],
      [FLOW, 'Flow'],
    ]) {
      await page.goto(address(studio(), other!, '?viewport=390x844'))
      await expect.poll(() => page.title(), WAIT).toContain(`— ${title} —`)
      await expect
        .poll(() => page.locator('[data-preview-session]').count(), WAIT)
        .toBe(0)
      expect(await trigger(page).count()).toBe(0)
    }
  }, 240_000)

  test('[VP-05] each preset gives the view exactly its width and height, centred, and a large one fits whole with its percentage', async () => {
    const page = await newPage()
    await page.setViewportSize({ width: 1600, height: 1100 })
    await page.goto(address(studio(), NOTES))
    await heading(page, 'Notes')
    for (const [name, width, height] of PRESETS) {
      await choose(page, name)
      await sees(page, width, height)
      await expect
        .poll(() => viewportOf(page.url()), WAIT)
        .toBe(`${width}x${height}`)
      await expect
        .poll(() => label(page), WAIT)
        .toMatch(new RegExp(`^${width} × ${height}( · \\d+%)?$`))
    }
    // Breakpoints answer to the size, not to the studio's window.
    await choose(page, 'Small phone')
    await sees(page, 360, 800)
    expect((await observed(page))?.narrow).toBe(true)
    // Small enough to fit: shown at 100%, no percentage, centred across.
    await expect.poll(() => label(page), WAIT).toBe('360 × 800')
    const space = (await stage(page).boundingBox())!
    const small = (await viewFrame(page).boundingBox())!
    expect(Math.round(small.width)).toBe(360)
    expect(Math.round(small.height)).toBe(800)
    expect(
      Math.abs(small.x + small.width / 2 - (space.x + space.width / 2)),
    ).toBeLessThan(2)
    expect(small.y).toBeGreaterThan(space.y)
    expect(small.y - space.y).toBeLessThan(64)

    // Larger than the space: shrunk to fit whole, never past its edges.
    await choose(page, '4K')
    await sees(page, 3840, 2160)
    await expect.poll(() => label(page), WAIT).toMatch(/^3840 × 2160 · \d+%$/)
    const percent = Number(/(\d+)%$/.exec(await label(page))![1])
    expect(percent).toBeLessThan(100)
    const large = (await viewFrame(page).boundingBox())!
    expect(Math.abs((large.width / 3840) * 100 - percent)).toBeLessThan(1)
    expect(Math.abs(large.height / large.width - 2160 / 3840)).toBeLessThan(
      0.01,
    )
    expect(large.x).toBeGreaterThanOrEqual(space.x)
    expect(large.x + large.width).toBeLessThanOrEqual(space.x + space.width)
    expect(large.y + large.height).toBeLessThanOrEqual(space.y + space.height)
    expect((await observed(page))?.narrow).toBe(false)
  }, 300_000)

  test('[VP-06] changing the size keeps the view as it was: its document never reloads', async () => {
    const page = await newPage()
    await page.goto(address(studio(), SIZE))
    await heading(page, 'Size')
    const before = (await observed(page))!
    const view = viewFrame(page).contentFrame()
    await view.getByRole('button', { name: 'Add' }).click()
    await view.getByRole('button', { name: 'Add' }).click()
    await choose(page, 'Phone')
    await sees(page, 390, 844)
    await choose(page, '4K')
    await sees(page, 3840, 2160)
    await fit(page).click()
    await expect
      .poll(async () => (await observed(page))?.width, WAIT)
      .toBe(Math.round((await stage(page).boundingBox())!.width))
    expect(await view.getByText('Count 2').isVisible()).toBe(true)
    expect((await observed(page))?.loaded).toBe(before.loaded)
  }, 240_000)

  test('[VP-07] the size stays through the file tree, a version’s card, a link in the view, a document and a reload', async () => {
    const page = await newPage()
    await page.goto(address(studio(), NOTES))
    await heading(page, 'Notes')
    await choose(page, 'Phone')
    await sees(page, 390, 844)

    await row(page, 'Card').click()
    await expect.poll(() => artifactOf(page.url()), WAIT).toMatch(/^vvc/)
    await expect.poll(() => viewportOf(page.url()), WAIT).toBe('390x844')
    await sees(page, 390, 844)

    await strip(page).locator('[data-version="v01"]').getByRole('link').click()
    await opens(page, CARD.v01)
    await expect.poll(() => viewportOf(page.url()), WAIT).toBe('390x844')
    await heading(page, 'Card v01')
    await sees(page, 390, 844)

    await row(page, 'Size').click()
    await opens(page, SIZE)
    await heading(page, 'Size')
    await viewFrame(page)
      .contentFrame()
      .getByRole('link', { name: 'Open notes' })
      .click()
    await opens(page, NOTES)
    await expect.poll(() => viewportOf(page.url()), WAIT).toBe('390x844')
    await sees(page, 390, 844)

    // A document doesn't use the size, but passes it on.
    await row(page, 'Brief').click()
    await opens(page, BRIEF)
    await expect.poll(() => viewportOf(page.url()), WAIT).toBe('390x844')
    await row(page, 'Notes').click()
    await opens(page, NOTES)
    await expect.poll(() => viewportOf(page.url()), WAIT).toBe('390x844')
    await sees(page, 390, 844)

    await page.reload()
    await sees(page, 390, 844)
    await expect.poll(() => label(page), WAIT).toMatch(/^390 × 844/)
  }, 300_000)

  test('[VP-08] another prototype opens at Fit to window, and so does an unreadable size', async () => {
    const page = await newPage()
    await page.goto(address(studio(), NOTES, '?viewport=390x844'))
    await sees(page, 390, 844)
    await page.goto(address(studio(), AWAY, '', ELSEWHERE))
    await heading(page, 'Away')
    expect(viewportOf(page.url())).toBeNull()
    expect(await label(page)).toBe('')
    for (const value of ['banana', '100x100', '390x9999', '390x844x1']) {
      await page.goto(address(studio(), NOTES, `?viewport=${value}`))
      await heading(page, 'Notes')
      expect(await label(page), value).toBe('')
      expect(await fit(page).count()).toBe(0)
      const space = (await stage(page).boundingBox())!
      await expect
        .poll(async () => (await observed(page))?.width, WAIT)
        .toBe(Math.round(space.width))
    }
  }, 240_000)

  test('[VP-09] × returns to Fit to window and clears the address, and sizes add no history', async () => {
    const page = await newPage()
    await page.goto(address(studio(), SIZE))
    await page.goto(address(studio(), NOTES))
    await heading(page, 'Notes')
    const entries = await page.evaluate(() => history.length)
    await choose(page, 'Phone')
    await sees(page, 390, 844)
    await choose(page, 'Tablet')
    await sees(page, 820, 1180)
    expect(await page.evaluate(() => history.length)).toBe(entries)
    await fit(page).click()
    await expect.poll(() => viewportOf(page.url()), WAIT).toBeNull()
    await expect.poll(() => label(page), WAIT).toBe('')
    expect(await fit(page).count()).toBe(0)
    expect(await page.evaluate(() => history.length)).toBe(entries)
    // Fit to window in the menu does the same.
    await choose(page, 'Laptop')
    await sees(page, 1280, 800)
    await choose(page, 'Fit to window')
    await expect.poll(() => viewportOf(page.url()), WAIT).toBeNull()
    // Back leaves the view rather than undoing sizes.
    await page.goBack()
    await opens(page, SIZE)
  }, 240_000)

  test('[VP-10] hiding the file list or the strip, or resizing the window, fits the view again', async () => {
    const page = await newPage()
    await page.setViewportSize({ width: 1280, height: 1400 })
    await page.goto(address(studio(), CARD.v04, '?viewport=3840x2160'))
    await sees(page, 3840, 2160)
    const percent = async () =>
      Number(/(\d+)%$/.exec(await label(page))?.[1] ?? 100)
    await expect.poll(percent, WAIT).toBeLessThan(100)
    const start = await percent()
    await page.getByRole('button', { name: /^Hide navigation/ }).click()
    await expect.poll(percent, WAIT).toBeGreaterThan(start)
    const wider = await percent()
    await page.setViewportSize({ width: 1800, height: 1400 })
    await expect.poll(percent, WAIT).toBeGreaterThan(wider)
    // A tall size runs out of height first: hiding the strip gives room.
    await choose(page, 'Tablet')
    await expect.poll(percent, WAIT).toBeLessThan(100)
    const tall = await percent()
    await page.getByRole('button', { name: 'Hide versions' }).click()
    await expect.poll(percent, WAIT).toBeGreaterThan(tall)
    await page.getByRole('button', { name: 'Show versions' }).click()
  }, 240_000)

  test('[VP-11] the studio’s own message over an empty view stays at normal size in the full space', async () => {
    const page = await newPage()
    await page.goto(address(studio(), BLANK, '?viewport=390x844'))
    const empty = page.getByText('This view is empty')
    await expect.poll(() => empty.isVisible(), LIVE).toBe(true)
    const boundary = (await page
      .locator('[data-preview-session]')
      .first()
      .boundingBox())!
    const message = (await page
      .locator('[data-preview-session] > :not([data-viewport-stage])')
      .first()
      .boundingBox())!
    expect(message.width).toBeGreaterThan(390)
    expect(Math.abs(message.width - boundary.width)).toBeLessThan(80)
    expect(await viewFrame(page).isVisible()).toBe(false)
  }, 240_000)

  test('[VP-12] Compare at a size shows both versions at that size', async () => {
    const page = await newPage()
    await page.goto(address(studio(), CARD.v04, '?viewport=390x844'))
    await sees(page, 390, 844)
    await strip(page)
      .getByRole('button', { name: 'Compare', exact: true })
      .click()
    const frames = page.locator(
      '[data-preview-session] iframe[data-preview-frame]',
    )
    await expect.poll(() => frames.count(), WAIT).toBe(2)
    await expect
      .poll(async () => {
        const frame = await (
          await frames.nth(1).elementHandle()
        )?.contentFrame()
        return frame
          ?.evaluate(() => [innerWidth, innerHeight])
          .catch(() => null)
      }, LIVE)
      .toEqual([390, 844])
    await sees(page, 390, 844)
  }, 240_000)

  test('[VP-57] a canvas has no Viewport size and carries the size to the next view', async () => {
    const page = await newPage()
    await page.goto(address(studio(), CANVAS, '?viewport=390x844'))
    await expect
      .poll(() => page.locator('.excalidraw').count(), LIVE)
      .toBeGreaterThan(0)
    expect(await trigger(page).count()).toBe(0)
    expect(await fit(page).count()).toBe(0)
    expect(viewportOf(page.url())).toBe('390x844')
    await row(page, 'Notes').click()
    await opens(page, NOTES)
    await sees(page, 390, 844)
    expect(viewportOf(page.url())).toBe('390x844')
  }, 240_000)

  test('[VP-58] a view’s error message stays at normal size in the full space while a size is on', async () => {
    const page = await newPage()
    await page.goto(address(studio(), BROKEN, '?viewport=390x844'))
    const boundary = page.locator('[data-preview-session]').first()
    const alert = boundary.getByRole('alert')
    await expect
      .poll(
        () =>
          alert
            .getByText("This page couldn't load.", { exact: false })
            .isVisible(),
        LIVE,
      )
      .toBe(true)
    expect(
      await alert.getByText('The broken view has no soil.').isVisible(),
    ).toBe(true)
    const space = (await boundary.boundingBox())!
    const message = (await alert.boundingBox())!
    expect(message.width).toBeGreaterThan(390)
    expect(Math.abs(message.x - space.x)).toBeLessThan(1)
    expect(
      await page.locator('[data-viewport-stage] [role="alert"]').count(),
    ).toBe(0)
    // Drawn at the studio's own size, not shrunk.
    expect(
      await alert.evaluate(
        (element) =>
          element.getBoundingClientRect().width /
          (element as HTMLElement).offsetWidth,
      ),
    ).toBeCloseTo(1, 2)
    expect(await viewFrame(page).isVisible()).toBe(false)
    expect(viewportOf(page.url())).toBe('390x844')
  }, 240_000)

  test('[VP-71] moving client-side to another prototype, to an address with its own size, and through a diagram', async () => {
    const page = await newPage()
    await page.goto(address(studio(), LINKS, '?viewport=390x844'))
    await heading(page, 'Links')
    await sees(page, 390, 844)
    // Another prototype is another page: it opens at Fit to window.
    await viewFrame(page)
      .contentFrame()
      .getByRole('link', { name: 'Go away' })
      .click()
    await heading(page, 'Away')
    expect(new URL(page.url()).pathname).toContain(ELSEWHERE)
    await page.waitForTimeout(500)
    expect(viewportOf(page.url())).toBeNull()
    expect(await label(page)).toBe('')
    const space = (await stage(page).boundingBox())!
    await expect
      .poll(async () => (await observed(page))?.width, WAIT)
      .toBe(Math.round(space.width))

    // An address with a size of its own wins over the one carried.
    await page.goBack()
    await heading(page, 'Links')
    await sees(page, 390, 844)
    await viewFrame(page)
      .contentFrame()
      .getByRole('link', { name: 'Notes at tablet' })
      .click()
    await opens(page, NOTES)
    await sees(page, 820, 1180)
    expect(viewportOf(page.url())).toBe('820x1180')

    // A diagram passes the size on to the next view.
    await row(page, 'Flow').click()
    await opens(page, FLOW)
    await expect.poll(() => viewportOf(page.url()), WAIT).toBe('820x1180')
    await row(page, 'Notes').click()
    await opens(page, NOTES)
    await sees(page, 820, 1180)
    expect(viewportOf(page.url())).toBe('820x1180')
  }, 300_000)

  test('[VP-72] the file tree’s Copy link leaves the size out', async () => {
    const page = await newPage()
    await page
      .context()
      .grantPermissions(['clipboard-read', 'clipboard-write'], {
        origin: new URL(studio().url).origin,
      })
    await page.goto(address(studio(), NOTES, '?viewport=390x844'))
    await sees(page, 390, 844)
    await row(page, 'Notes').click({ button: 'right' })
    await page.getByRole('menuitem', { name: 'Copy link' }).click()
    await expect
      .poll(() => page.evaluate(() => navigator.clipboard.readText()), WAIT)
      .toBe(address(studio(), NOTES))
  }, 240_000)
}

describe('viewport size: presets, on the dev server', () => {
  const newPage = useBrowser()
  let studio: RunningStudio
  beforeAll(async () => {
    studio = await startDevServer(env)
  })
  afterAll(async () => {
    await studio?.stop()
  })

  sharedScenarios(() => studio, newPage)

  test('[VP-13] Viewport size rests while the source is open', async () => {
    const page = await newPage()
    await page.goto(address(studio, NOTES, '?viewport=390x844'))
    await sees(page, 390, 844)
    await page.keyboard.press("Control+'")
    await expect.poll(() => trigger(page).count(), WAIT).toBe(0)
    expect(await fit(page).count()).toBe(0)
    await page.keyboard.press("Control+'")
    await expect.poll(() => trigger(page).count(), WAIT).toBe(1)
    await sees(page, 390, 844)
  }, 240_000)

  test('[VP-73] a prototype waiting for a rebuild has no Viewport size', async () => {
    const page = await newPage()
    await page.goto(address(studio, WAIT_VIEW, '?viewport=390x844', WAITING))
    await expect
      .poll(() => page.getByText('The Gone system was deleted.').count(), LIVE)
      .toBeGreaterThan(0)
    expect(await trigger(page).count()).toBe(0)
    expect(await fit(page).count()).toBe(0)
    expect(await page.locator('[data-viewport-handle]').count()).toBe(0)
  }, 240_000)
})

describe('viewport size: presets, in the static build', () => {
  const newPage = useBrowser()
  let site: RunningStudio
  beforeAll(async () => {
    site = await startStaticSite('/studio-viewport-size/', env)
  })
  afterAll(async () => {
    await site?.stop()
  })

  sharedScenarios(() => site, newPage)
})
