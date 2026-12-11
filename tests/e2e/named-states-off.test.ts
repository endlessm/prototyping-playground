// Named states turned off, the studio's default: the same fixture as
// named-states.test.ts, whose views still declare their states, run with the
// real configuration, which doesn't turn them on. Views list no states,
// render their default, and a state's old address opens its view.
import { cpSync, mkdirSync, mkdtempSync } from 'node:fs'
import path from 'node:path'
import type { FrameLocator, Page } from 'playwright'
import { afterAll, beforeAll, describe, expect, test } from 'vitest'
import { useBrowser } from './setup/browser'
import {
  startDevServer,
  startStaticSite,
  type RunningStudio,
} from './setup/studio'

mkdirSync('.e2e', { recursive: true })
const content = mkdtempSync(path.join('.e2e', 'states-off-'))
cpSync('tests/fixtures/named-states', content, { recursive: true })
const env = {
  STUDIO_PROTOTYPES: content.split(path.sep).join('/'),
  STUDIO_CONTRIBUTORS: 'tests/fixtures/contributors',
  // Empty: the configuration decides, and studio.config.json leaves them off.
  STUDIO_NAMED_STATES: '',
  GIT_CONFIG_COUNT: '2',
  GIT_CONFIG_KEY_0: 'user.name',
  GIT_CONFIG_VALUE_0: 'Ada Lovelace',
  GIT_CONFIG_KEY_1: 'user.email',
  GIT_CONFIG_VALUE_1: 'ada@endless.example',
  STUDIO_GITHUB: '',
}

const FLOWS = 'f1ws000000000001'
const HOME = 'hme0000000000a01'
const MEMBER = 'stmb00000000a001'
const NEW_USER = 'stnw00000000a001'
const GONE = 'g0ne00000000a001'
const GONE_MEMBER = 'gstm00000000a001'

const address = (studio: RunningStudio, artifact: string) =>
  `${studio.url}prototypes/${FLOWS}/artifacts/${artifact}`
const navigation = (page: Page) =>
  page.getByRole('navigation', { name: 'Flows' })
const view = (page: Page): FrameLocator =>
  page.locator('iframe[data-preview-frame]').contentFrame()
const host = (page: Page) => page.locator('[data-preview-session]')

async function ready(page: Page) {
  await expect
    .poll(() => host(page).getAttribute('data-preview-state'), {
      timeout: 120_000,
    })
    .toBe('ready')
}
async function sees(frame: FrameLocator, text: string) {
  await expect
    .poll(() => frame.getByText(text, { exact: true }).isVisible(), {
      timeout: 60_000,
    })
    .toBe(true)
}

function sharedScenarios(
  studio: () => RunningStudio,
  newPage: () => Promise<Page>,
) {
  test('[NS-OFF-1] the file tree lists each view without its states', async () => {
    const page = await newPage()
    await page.goto(address(studio(), HOME))
    await ready(page)
    await expect
      .poll(() => navigation(page).getByRole('link').allTextContents(), {
        timeout: 30_000,
      })
      .toEqual(['Gone', 'Home', 'Sketch', 'Details'])
    await sees(view(page), 'Welcome')
  })

  test('[NS-OFF-2] a state’s old address opens its view, in its default', async () => {
    const page = await newPage()
    await page.goto(address(studio(), MEMBER))
    await expect
      .poll(() => page.url(), { timeout: 60_000 })
      .toBe(address(studio(), HOME))
    await ready(page)
    // The default, not Member's "Welcome back, Ana".
    await sees(view(page), 'Welcome')
    await expect.poll(() => page.title()).toMatch(/^Flows — Home — /)
    expect(
      await navigation(page)
        .getByRole('link', { name: 'Home' })
        .getAttribute('aria-current'),
    ).toBe('page')

    await page.goto(address(studio(), NEW_USER))
    await expect
      .poll(() => page.url(), { timeout: 60_000 })
      .toBe(address(studio(), HOME))
    expect(await page.getByText('Page not found').count()).toBe(0)

    // A state the running view no longer has is no error either.
    await page.goto(address(studio(), GONE_MEMBER))
    await expect
      .poll(() => page.url(), { timeout: 60_000 })
      .toBe(address(studio(), GONE))
    await ready(page)
  })
}

describe('on the dev server', () => {
  const newPage = useBrowser()
  let studio: RunningStudio
  beforeAll(async () => {
    studio = await startDevServer(env)
  })
  afterAll(async () => {
    await studio?.stop()
  })

  sharedScenarios(() => studio, newPage)

  test('[NS-OFF-3] the command palette finds views but no states', async () => {
    const page = await newPage()
    await page.goto(address(studio, HOME))
    await ready(page)
    await page
      .getByRole('button', { name: 'Search (Ctrl+K)', exact: true })
      .click()
    const input = page.getByPlaceholder('Search the studio')
    await expect.poll(() => input.isVisible()).toBe(true)
    await input.fill('Sketch')
    await expect
      .poll(() =>
        page.getByRole('option', { name: 'Sketch', exact: true }).count(),
      )
      .toBe(1)
    await input.fill('New user')
    await page.waitForTimeout(300)
    expect(
      await page.getByRole('option', { name: 'New user', exact: true }).count(),
    ).toBe(0)
    await input.fill('Member')
    await page.waitForTimeout(300)
    expect(
      await page.getByRole('option', { name: 'Member', exact: true }).count(),
    ).toBe(0)
  })
})

describe('the static build', () => {
  const newPage = useBrowser()
  let site: RunningStudio
  beforeAll(async () => {
    // Building at all shows state declarations don't stop it.
    site = await startStaticSite('/studio-states-off/', env)
  })
  afterAll(async () => {
    await site?.stop()
  })

  sharedScenarios(() => site, newPage)
})
