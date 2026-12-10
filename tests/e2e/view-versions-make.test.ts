// View versions, ticket 05: making a plain view versioned from its menu in
// the file tree. The studio runs as Ada, the owner, on a disposable copy of
// tests/fixtures/view-versions (Card Explorations), with a comment on the
// plain view Notes and a document, Brief, linking to it by its file.
import {
  cpSync,
  existsSync,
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
import { startDevServer, type RunningStudio } from './setup/studio'

mkdirSync('.e2e', { recursive: true })
const content = mkdtempSync(path.join('.e2e', 'versions-make-'))
cpSync('tests/fixtures/view-versions', content, { recursive: true })
const folder = path.join(content, 'ada', 'card-explorations')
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
const BRIEF = 'vvd0000000000001'
const COMMENT = 'Keep the notes short.'

writeFileSync(
  path.join(folder, 'Brief.md'),
  `---\nstudioId: ${BRIEF}\ntitle: Brief\n---\n\nRead [the notes](Notes.vue) first.\n`,
)
writeFileSync(
  path.join(folder, '.comments', 'vvcm000000000002.json'),
  `${JSON.stringify(
    {
      formatVersion: 1,
      id: 'vvcm000000000002',
      artifact: NOTES,
      artifactTitle: 'Notes',
      anchor: { kind: 'artifact' },
      status: 'open',
      messages: [
        {
          id: 'vvmg000000000002',
          author: { contributor: 'ada0000000000001' },
          body: COMMENT,
          createdAt: '2026-12-10T12:00:00.000Z',
        },
      ],
    },
    null,
    2,
  )}\n`,
)

const address = (studio: RunningStudio, artifact: string) =>
  `${studio.url}prototypes/${PROTOTYPE}/artifacts/${artifact}`
const navigation = (page: Page) =>
  page.getByRole('navigation', { name: 'Card Explorations' })
const row = (page: Page, name: string) =>
  navigation(page).getByRole('link', { name, exact: true })
// The stage's frame comes first; a versioned view's strip pictures follow it.
const view = (page: Page): FrameLocator =>
  page.locator('iframe[data-preview-frame]').first().contentFrame()
const artifactOf = (url: string) => url.split('/artifacts/')[1]

async function sees(frame: FrameLocator, text: string) {
  await expect
    .poll(() => frame.getByRole('heading', { name: text }).isVisible(), {
      timeout: 120_000,
    })
    .toBe(true)
}

/** The names in the menu a right-click on the row opens; Escape closes it. */
async function menuOf(page: Page, name: string) {
  await row(page, name).click({ button: 'right' })
  const items = page.getByRole('menuitem')
  await expect.poll(() => items.count(), { timeout: 30_000 }).toBeGreaterThan(0)
  const names = (await items.allTextContents()).map((text) => text.trim())
  await page.keyboard.press('Escape')
  await expect.poll(() => items.count()).toBe(0)
  return names
}

describe('view versions: making a view versioned, on the dev server', () => {
  const newPage = useBrowser()
  let studio: RunningStudio
  beforeAll(async () => {
    studio = await startDevServer(env)
  })
  afterAll(async () => {
    await studio?.stop()
  })

  test('[VER-40] [VER-41] [VER-42] a plain view’s menu makes it versioned; it stays at its address with its comments, and links to it still open it', async () => {
    const page = await newPage()
    await page.goto(address(studio, NOTES))
    await sees(view(page), 'Notes')
    await expect
      .poll(() => navigation(page).getByRole('link').allTextContents(), {
        timeout: 60_000,
      })
      .toContain('Brief')

    // Only a plain view offers it: not a versioned view, not a document.
    expect(await menuOf(page, 'Notes')).toContain('Make versioned')
    expect(await menuOf(page, 'Card')).not.toContain('Make versioned')
    expect(await menuOf(page, 'Brief')).not.toContain('Make versioned')

    await row(page, 'Notes').click({ button: 'right' })
    await page.getByRole('menuitem', { name: 'Make versioned' }).click()
    await expect
      .poll(() => existsSync(path.join(folder, 'Notes', 'versions.json')), {
        timeout: 60_000,
      })
      .toBe(true)
    await expect
      .poll(
        () =>
          // Not the toast's hidden screen-reader copy, which holds it too.
          page
            .getByText('Notes now has versions, starting with v01.', {
              exact: true,
            })
            .filter({ visible: true })
            .isVisible(),
        { timeout: 30_000 },
      )
      .toBe(true)

    // On disk: Notes/v01.vue keeps the ID, beside a versions.json.
    expect(existsSync(path.join(folder, 'Notes.vue'))).toBe(false)
    expect(readFileSync(path.join(folder, 'Notes', 'v01.vue'), 'utf8')).toMatch(
      new RegExp(`^<!-- @studio-id ${NOTES} -->`),
    )
    expect(
      JSON.parse(
        readFileSync(path.join(folder, 'Notes', 'versions.json'), 'utf8'),
      ),
    ).toEqual({ order: [NOTES] })
    expect(readFileSync(path.join(folder, 'Brief.md'), 'utf8')).toContain(
      '[the notes](Notes/v01.vue)',
    )

    // The page stays where it was, now v01 of Notes, still one row.
    expect(artifactOf(page.url())).toBe(NOTES)
    await expect
      .poll(() => page.getByText('Notes · v01', { exact: true }).isVisible(), {
        timeout: 60_000,
      })
      .toBe(true)
    await sees(view(page), 'Notes')
    await expect
      .poll(
        async () =>
          (await navigation(page).getByRole('link').allTextContents()).filter(
            (name) => name.trim() === 'Notes',
          ).length,
        { timeout: 30_000 },
      )
      .toBe(1)
    expect(await row(page, 'Notes').getAttribute('href')).toMatch(
      new RegExp(`/artifacts/${NOTES}$`),
    )
    expect(await menuOf(page, 'Notes')).not.toContain('Make versioned')

    // Its comment is still on it.
    await page
      .getByRole('toolbar', { name: 'Comment tools' })
      .getByRole('button', { name: /^All comments/ })
      .click()
    await expect
      .poll(
        () =>
          page
            .getByRole('complementary', { name: 'Comments' })
            .getByText(COMMENT)
            .isVisible(),
        { timeout: 30_000 },
      )
      .toBe(true)

    // The document's link to the view still opens it.
    await page.goto(address(studio, BRIEF))
    const link = page.getByRole('link', { name: 'the notes' })
    await expect.poll(() => link.isVisible(), { timeout: 60_000 }).toBe(true)
    await link.click()
    await expect
      .poll(() => artifactOf(page.url()), { timeout: 30_000 })
      .toBe(NOTES)
    await sees(view(page), 'Notes')
  }, 300_000)
})
