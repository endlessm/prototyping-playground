// Making a plain view versioned through the file service: `Home.vue` becomes
// `Home/v01.vue` beside a `versions.json`, keeping its permanent ID, its
// place in the tree and the references to it and in it. A temp studio where
// Ben owns a prototype.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, test } from 'vitest'
import { references as canvasReferences } from '../../src/modules/canvas/references'
import { references as documentReferences } from '../../src/modules/document/references'
import { identity as document } from '../../src/modules/document/types/document/identity'
import { references as viewReferences } from '../../src/modules/prototypes/references'
import { identity as view } from '../../src/modules/prototypes/types/view/identity'
import { FileServiceError } from '../../tooling/files/source'
import { createFileTree, type TreeOptions } from '../../tooling/files/tree'
import { parseVersionsFile } from '../../tooling/manifest/versions'

const BEN_DEMO = 'dem0000000000002'
const HOME_ID = 'vw00000000000001'
const DEMO = 'src/prototypes/ben/demo'
const VIEW = (id: string, body = '<template><p>Hi</p></template>\n') =>
  `<!-- @studio-id ${id} -->\n${body}`
const HOME = VIEW(
  HOME_ID,
  `<script setup lang="ts">
import Card from './_parts/Card.vue'
</script>

<template>
  <Card />
</template>
`,
)

let root: string
let actor: string | null
beforeEach(() => {
  root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'versioned-')))
  fs.cpSync('tests/fixtures/contributors', path.join(root, 'contributors'), {
    recursive: true,
  })
  fs.writeFileSync(
    path.join(root, 'studio.config.json'),
    JSON.stringify({ name: 'Test', admins: ['ada0000000000001'] }),
  )
  write(
    `${DEMO}/meta.json`,
    `${JSON.stringify(
      {
        title: 'Demo',
        studioId: BEN_DEMO,
        ownerContributorId: 'ben0000000000002',
        systemId: null,
        order: ['About.vue', 'Home.vue', 'notes'],
      },
      null,
      2,
    )}\n`,
  )
  write(`${DEMO}/Home.vue`, HOME)
  write(`${DEMO}/_parts/Card.vue`, '<template><div /></template>\n')
  write(
    `${DEMO}/About.vue`,
    VIEW(
      'vw00000000000002',
      `<template>\n  <PrototypeLink to="Home.vue">Home</PrototypeLink>\n</template>\n`,
    ),
  )
  write(
    `${DEMO}/notes/Brief.md`,
    '---\nstudioId: dc00000000000001\n---\n\nSee [home](../Home.vue) and [by address](/prototypes/dem0000000000002/artifacts/vw00000000000001).\n',
  )
  actor = 'ben'
})
afterEach(() => {
  fs.rmSync(root, { recursive: true, force: true })
})

const at = (file: string) => path.join(root, file)
function write(file: string, text: string) {
  fs.mkdirSync(path.dirname(at(file)), { recursive: true })
  fs.writeFileSync(at(file), text)
}
const read = (file: string) => fs.readFileSync(at(file), 'utf8')
const exists = (file: string) => fs.existsSync(at(file))
const tree = (options: Partial<TreeOptions> = {}) =>
  createFileTree({
    root,
    fileTypes: [
      { id: 'view', extensions: ['.vue'], identity: view },
      { id: 'document', extensions: ['.md'], identity: document },
    ],
    identify: () => ({ key: actor, email: `${actor}@endless.example` }),
    trash: async (file) => fs.rmSync(file, { recursive: true }),
    launch: async () => {},
    platform: 'win32',
    editors: [],
    references: [...viewReferences, ...documentReferences],
    ...options,
  })

async function refusal(promise: Promise<unknown>) {
  const error = await promise.then(
    () => null,
    (caught: unknown) => caught,
  )
  expect(error).toBeInstanceOf(FileServiceError)
  return error as FileServiceError
}

/** Every file under the prototype with its text, to tell nothing changed. */
function snapshot() {
  const files: Record<string, string> = {}
  const walk = (folder: string, prefix: string) => {
    for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
      const file = path.join(folder, entry.name)
      if (entry.isDirectory()) walk(file, `${prefix}${entry.name}/`)
      else files[`${prefix}${entry.name}`] = fs.readFileSync(file, 'utf8')
    }
  }
  walk(at(DEMO), '')
  return files
}

describe('making a view versioned', () => {
  test('[VER-40] the view becomes v01 of a folder named after it, with its permanent ID and a versions.json listing it', async () => {
    expect(
      await tree().version({ prototype: BEN_DEMO, path: 'Home.vue' }),
    ).toMatchObject({ path: 'Home', artifact: HOME_ID })
    expect(exists(`${DEMO}/Home.vue`)).toBe(false)
    const v01 = read(`${DEMO}/Home/v01.vue`)
    expect(v01.startsWith(`<!-- @studio-id ${HOME_ID} -->`)).toBe(true)
    const { value, problems } = parseVersionsFile(
      read(`${DEMO}/Home/versions.json`),
    )
    expect(problems).toEqual([])
    expect(value).toEqual({ order: [HOME_ID], status: {}, direction: {} })
    expect(read(`${DEMO}/Home/versions.json`)).toBe(
      `{\n  "order": [\n    "${HOME_ID}"\n  ]\n}\n`,
    )
  })

  test('[VER-41] the view keeps its place in the saved order, and the references to it and in it follow', async () => {
    const reply = await tree().version({
      prototype: BEN_DEMO,
      path: 'Home.vue',
    })
    expect(reply.relinked).toBeGreaterThan(0)
    expect(JSON.parse(read(`${DEMO}/meta.json`)).order).toEqual([
      'About.vue',
      'Home',
      'notes',
    ])
    expect(read(`${DEMO}/Home/v01.vue`)).toContain(
      `import Card from '../_parts/Card.vue'`,
    )
    expect(read(`${DEMO}/About.vue`)).toContain(
      '<PrototypeLink to="Home/v01.vue">',
    )
    const brief = read(`${DEMO}/notes/Brief.md`)
    expect(brief).toContain('[home](../Home/v01.vue)')
    // A link by permanent address needs nothing.
    expect(brief).toContain(
      '[by address](/prototypes/dem0000000000002/artifacts/vw00000000000001)',
    )
  })

  test('[VER-41] a canvas element’s link to the view follows; one by permanent address stays', async () => {
    const element = (id: string, link: string) => ({
      id,
      link,
      type: 'rectangle',
      version: 1,
      versionNonce: 1,
    })
    write(
      `${DEMO}/Board.excalidraw`,
      `${JSON.stringify(
        {
          type: 'excalidraw',
          version: 2,
          studioVersion: 1,
          studioId: 'cv00000000000001',
          elements: [
            element('a', 'Home.vue'),
            element('b', `/prototypes/${BEN_DEMO}/artifacts/${HOME_ID}`),
          ],
          appState: { viewBackgroundColor: '#ffffff' },
          files: {},
        },
        null,
        2,
      )}\n`,
    )
    await tree({
      references: [
        ...viewReferences,
        ...documentReferences,
        ...canvasReferences,
      ],
    }).version({ prototype: BEN_DEMO, path: 'Home.vue' })
    const [a, b] = JSON.parse(read(`${DEMO}/Board.excalidraw`)).elements
    expect(a.link).toBe('Home/v01.vue')
    expect(b.link).toBe(`/prototypes/${BEN_DEMO}/artifacts/${HOME_ID}`)
  })

  test('[VER-42] only someone who may change the prototype can make a view versioned', async () => {
    // Ada is registered but neither the owner nor an Admin here.
    fs.writeFileSync(
      at('studio.config.json'),
      JSON.stringify({ name: 'Test', admins: [] }),
    )
    actor = 'ada'
    const before = snapshot()
    expect(
      (await refusal(tree().version({ prototype: BEN_DEMO, path: 'Home.vue' })))
        .status,
    ).toBe(403)
    expect(snapshot()).toEqual(before)
  })

  test('[VER-42] only a plain view with a permanent ID can become versioned', async () => {
    write(`${DEMO}/Card/v01.vue`, VIEW('vw00000000000005'))
    write(
      `${DEMO}/Card/versions.json`,
      '{\n  "order": [\n    "vw00000000000005"\n  ]\n}\n',
    )
    write(`${DEMO}/Loose.vue`, '<template><p>No ID</p></template>\n')
    const before = snapshot()
    const refused = async (file: string) =>
      refusal(tree().version({ prototype: BEN_DEMO, path: file }))
    for (const file of [
      'notes/Brief.md',
      '_parts/Card.vue',
      'Card/v01.vue',
      'notes',
      'Loose.vue',
    ])
      expect((await refused(file)).status, file).toBe(400)
    expect((await refused('Gone.vue')).status).toBe(404)
    expect(snapshot()).toEqual(before)
  })

  test('[VER-42] a folder already named after the view is refused, and nothing moves', async () => {
    write(`${DEMO}/Home/readme.txt`, 'taken\n')
    const before = snapshot()
    const error = await refusal(
      tree().version({ prototype: BEN_DEMO, path: 'Home.vue' }),
    )
    expect(error.status).toBe(409)
    expect(error.message).toContain('Home')
    expect(snapshot()).toEqual(before)
  })

  test('[VER-42] when a reference can’t be repaired, nothing moves and no folder is left', async () => {
    const broken = tree({
      references: [
        ...viewReferences,
        {
          extensions: ['.md'],
          move: () => {
            throw new Error('Broken grammar.')
          },
        },
      ],
    })
    const before = snapshot()
    const error = await refusal(
      broken.version({ prototype: BEN_DEMO, path: 'Home.vue' }),
    )
    expect(error.message).toContain('Broken grammar.')
    expect(exists(`${DEMO}/Home`)).toBe(false)
    expect(snapshot()).toEqual(before)
  })
})
