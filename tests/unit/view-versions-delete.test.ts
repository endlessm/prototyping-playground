// Deleting a version through the file tree's normal Delete (Show all files):
// the file goes to the trash and its ID leaves `versions.json`'s order,
// status and direction, keeping `next` and the rest of the file, so the view
// keeps its versions and the build still passes. A view's only version
// stays: deleting the view means deleting its folder. A temp studio holding
// tests/fixtures/view-versions, where Ada owns Card Explorations.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, test } from 'vitest'
import { identity as view } from '../../src/modules/prototypes/types/view/identity'
import { FileServiceError } from '../../tooling/files/source'
import { createFileTree } from '../../tooling/files/tree'
import { viewVersions } from '../../tooling/files/view-versions'

const PROTOTYPE = 'vv00000000000001'
const FOLDER = 'src/prototypes/ada/card-explorations'
const V = {
  v01: 'vvc1000000000001',
  v02: 'vvc2000000000001',
  v03: 'vvc3000000000001',
  v04: 'vvc4000000000001',
}
const NEXT = "Move the rule over the card's bottom edge, inset from its sides."

let root: string
beforeEach(() => {
  root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'vv-delete-')))
  fs.cpSync('tests/fixtures/contributors', path.join(root, 'contributors'), {
    recursive: true,
  })
  fs.writeFileSync(
    path.join(root, 'studio.config.json'),
    JSON.stringify({ name: 'Test', admins: [] }),
  )
  fs.cpSync('tests/fixtures/view-versions', path.join(root, 'src/prototypes'), {
    recursive: true,
  })
})
afterEach(() => {
  fs.rmSync(root, { recursive: true, force: true })
})

const at = (file: string) => path.join(root, FOLDER, file)
const json = (file: string) => JSON.parse(fs.readFileSync(at(file), 'utf8'))
const options = {
  fileTypes: [{ id: 'view', extensions: ['.vue'], identity: view }],
  identify: () => ({ key: 'ada', email: 'ada@endless.example' }),
}
const tree = () =>
  createFileTree({
    root,
    ...options,
    trash: async (file) => fs.rmSync(file, { recursive: true }),
    launch: async () => {},
    platform: 'win32',
    editors: [],
  })
const remove = (file: string) =>
  tree().remove({ prototype: PROTOTYPE, path: file })
/** The view as the studio reads it: throws on an ID left behind. */
const versionsOf = (folder: string) =>
  viewVersions({ root, ...options })
    .read(at(folder))
    .versions.map(({ name }) => name)

describe('deleting a version through the file tree', () => {
  test('[VER-70] the picked version leaves order, status and direction; next and the other versions stay', async () => {
    await remove('Card/v02.vue')
    expect(fs.existsSync(at('Card/v02.vue'))).toBe(false)
    expect(json('Card/versions.json')).toEqual({
      order: [V.v01, V.v03, V.v04],
      status: { [V.v03]: 'rejected' },
      direction: {
        [V.v01]: 'Make the art bigger.',
        [V.v03]: 'Too dark. Go back to the light card and add a rule.',
      },
      next: NEXT,
    })
    expect(versionsOf('Card')).toEqual(['v01', 'v03', 'v04'])
  })

  test('[VER-70] a rejected version’s direction goes with it, and unrelated fields stay', async () => {
    const before = fs.readFileSync(at('Card/versions.json'), 'utf8')
    fs.writeFileSync(
      at('Card/versions.json'),
      before.replace('{\n', '{\n  "reviewerNote": "Ask Ada.",\n'),
    )
    await remove('Card/v03.vue')
    const after = json('Card/versions.json')
    expect(after.reviewerNote).toBe('Ask Ada.')
    expect(after.order).toEqual([V.v01, V.v02, V.v04])
    expect(after.status).toEqual({ [V.v02]: 'picked' })
    expect(after.direction).toEqual({ [V.v01]: 'Make the art bigger.' })
    expect(after.next).toBe(NEXT)
    expect(versionsOf('Card')).toEqual(['v01', 'v02', 'v04'])
  })

  test('[VER-70] a view’s only version stays: its folder is how the view is deleted', async () => {
    await remove('Badge/v01.vue')
    expect(versionsOf('Badge')).toEqual(['v02'])
    const before = fs.readFileSync(at('Badge/versions.json'), 'utf8')
    const error = await remove('Badge/v02.vue').then(
      () => null,
      (caught: unknown) => caught,
    )
    expect(error).toBeInstanceOf(FileServiceError)
    expect((error as FileServiceError).message).toBe(
      'v02 is this view’s only version. Delete the view’s folder to delete the view.',
    )
    expect(fs.existsSync(at('Badge/v02.vue'))).toBe(true)
    expect(fs.readFileSync(at('Badge/versions.json'), 'utf8')).toBe(before)
    // The folder itself deletes as any folder does.
    await remove('Badge')
    expect(fs.existsSync(at('Badge'))).toBe(false)
  })

  test('[VER-70] files that aren’t versions delete as before', async () => {
    const before = fs.readFileSync(at('Card/versions.json'), 'utf8')
    await remove('Notes.vue')
    expect(fs.existsSync(at('Notes.vue'))).toBe(false)
    expect(fs.readFileSync(at('Card/versions.json'), 'utf8')).toBe(before)
  })
})
