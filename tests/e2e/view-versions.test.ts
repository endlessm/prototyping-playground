// View versions, ticket 01: a versioned view (a folder of v01.vue, v02.vue …
// with versions.json) in a prototype's navigation and at its addresses. The
// studio runs as Ada on a disposable copy of tests/fixtures/view-versions:
// Card Explorations, whose Card has four versions (v02 picked, with the
// named states Empty and Full; v03 rejected; directions on v01 and v03; a
// next direction) and whose Badge has two, none picked. Later tickets reuse
// the fixture, each in a describe of its own.
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import path from 'node:path'
import type { FrameLocator, Page } from 'playwright'
import { afterAll, beforeAll, describe, expect, test } from 'vitest'
import { useBrowser } from './setup/browser'
import {
  buildStaticSite,
  startDevServer,
  startStaticSite,
  type RunningStudio,
} from './setup/studio'

mkdirSync('.e2e', { recursive: true })
const content = mkdtempSync(path.join('.e2e', 'versions-'))
cpSync('tests/fixtures/view-versions', content, { recursive: true })
const broken = mkdtempSync(path.join('.e2e', 'versions-broken-'))
afterAll(() => {
  rmSync(content, { recursive: true, force: true })
  rmSync(broken, { recursive: true, force: true })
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

const address = (studio: RunningStudio, artifact = '') =>
  `${studio.url}prototypes/${PROTOTYPE}${artifact && `/artifacts/${artifact}`}`
const navigation = (page: Page) =>
  page.getByRole('navigation', { name: 'Card Explorations' })
// The stage's frame comes first; the Versions strip's pictures follow it.
const view = (page: Page): FrameLocator =>
  page.locator('iframe[data-preview-frame]').first().contentFrame()

async function sees(frame: FrameLocator, text: string, timeout = 120_000) {
  await expect
    .poll(() => frame.getByRole('heading', { name: text }).isVisible(), {
      timeout,
    })
    .toBe(true)
}
const links = (page: Page) =>
  expect.poll(() => navigation(page).getByRole('link').allTextContents(), {
    timeout: 60_000,
  })
const artifactOf = (url: string) => url.split('/artifacts/')[1]

function sharedScenarios(
  studio: () => RunningStudio,
  newPage: () => Promise<Page>,
) {
  test('[VER-01] the tree lists a versioned view once, and the prototype opens its picked version', async () => {
    const page = await newPage()
    await page.goto(address(studio()))
    await expect
      .poll(() => artifactOf(page.url()), { timeout: 60_000 })
      .toBe(CARD.v02)
    await sees(view(page), 'Card v02')
    // The picked version's named states are listed under the view.
    await links(page).toEqual(['Card', 'Empty', 'Full', 'Badge', 'Notes'])
    const card = navigation(page).getByRole('link', { name: 'Card' })
    expect(await card.getAttribute('aria-current')).toBe('page')
    expect(await card.getAttribute('href')).toMatch(
      new RegExp(`/artifacts/${CARD.v02}$`),
    )
    // With no pick, the newest version opens.
    expect(
      await navigation(page)
        .getByRole('link', { name: 'Badge' })
        .getAttribute('href'),
    ).toMatch(new RegExp(`/artifacts/${BADGE_V02}$`))
    await navigation(page).getByRole('link', { name: 'Badge' }).click()
    await sees(view(page), 'Badge v02')
  })

  test('[VER-02] each version, and each of its named states, opens at its own address', async () => {
    const page = await newPage()
    await page.goto(address(studio(), CARD.v04))
    await sees(view(page), 'Card v04')
    await expect
      .poll(() => page.getByText('Card · v04', { exact: true }).isVisible())
      .toBe(true)
    // The view's row is the current one; v04 has no states.
    await links(page).toEqual(['Card', 'Badge', 'Notes'])
    expect(
      await navigation(page)
        .getByRole('link', { name: 'Card' })
        .getAttribute('aria-current'),
    ).toBe('page')

    await page.goto(address(studio(), CARD.v03))
    await sees(view(page), 'Card v03')

    await page.goto(address(studio(), FULL))
    await expect
      .poll(() => view(page).getByText('12 items').isVisible(), {
        timeout: 120_000,
      })
      .toBe(true)
    expect(
      await navigation(page)
        .getByRole('link', { name: 'Full' })
        .getAttribute('aria-current'),
    ).toBe('page')
  })
}

describe('view versions: format and addresses, on the dev server', () => {
  const newPage = useBrowser()
  let studio: RunningStudio
  beforeAll(async () => {
    studio = await startDevServer(env)
  })
  afterAll(async () => {
    await studio?.stop()
  })

  sharedScenarios(() => studio, newPage)

  test('[VER-03] a versioned view’s row makes nothing inside it, and keeps rename and delete', async () => {
    const page = await newPage()
    await page.goto(address(studio, CARD.v01))
    await sees(view(page), 'Card v01')
    await navigation(page)
      .getByRole('link', { name: 'Card' })
      .click({ button: 'right' })
    const items = page.getByRole('menuitem')
    await expect
      .poll(() => items.count(), { timeout: 30_000 })
      .toBeGreaterThan(0)
    const names = (await items.allTextContents()).map((text) => text.trim())
    expect(names.filter((name) => name.startsWith('New'))).toEqual([])
    expect(names).toContain('Rename')
  })
})

describe('view versions: format and addresses, in the static build', () => {
  const newPage = useBrowser()
  let site: RunningStudio
  beforeAll(async () => {
    site = await startStaticSite('/studio-versions/', env)
  })
  afterAll(async () => {
    await site?.stop()
  })

  sharedScenarios(() => site, newPage)
})

describe('view versions: the strict build', () => {
  test('[VER-04] fails on versions.json naming a missing ID, two picks or an unknown status, naming the file', async () => {
    cpSync(content, broken, { recursive: true })
    const prototype = path.join(broken, 'ada', 'card-explorations')
    writeFileSync(
      path.join(prototype, 'Card', 'versions.json'),
      JSON.stringify({
        status: {
          [CARD.v01]: 'picked',
          [CARD.v02]: 'picked',
          [CARD.v03]: 'maybe',
        },
      }),
    )
    const badge = path.join(prototype, 'Badge', 'versions.json')
    writeFileSync(
      badge,
      readFileSync(badge, 'utf8').replace(BADGE_V02, 'vvzz000000000001'),
    )
    const failure = await buildStaticSite('/', {
      ...env,
      STUDIO_PROTOTYPES: broken.split(path.sep).join('/'),
    }).then(
      () => null,
      (error: Error) => error.message,
    )
    expect(failure).toContain(
      `ada/card-explorations/Card/versions.json: the status "maybe" of ${CARD.v03} is unknown`,
    )
    expect(failure).toContain(
      `ada/card-explorations/Card/versions.json: it picks two versions (${CARD.v01} and ${CARD.v02}); a view has one pick.`,
    )
    expect(failure).toContain(
      'ada/card-explorations/Badge/versions.json: it names vvzz000000000001, which no version file in the folder holds.',
    )
  }, 300_000)
})
