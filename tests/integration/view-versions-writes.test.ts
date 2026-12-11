// View versions, ticket 03: the Prototypes module's dev-server handler at
// `_studio/modules/prototypes/versions`, which changes a version's status in
// its view's `versions.json`. It runs behind the studio's module route, as
// the dev server mounts it, on a disposable copy of
// tests/fixtures/view-versions (Ada owns Card Explorations; Ben may not
// change it). Who is working comes from Git, as on a real computer.
import { spawn } from 'node:child_process'
import {
  cpSync,
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import type { IncomingMessage, ServerResponse } from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { Readable } from 'node:stream'
import { pathToFileURL } from 'node:url'
import { afterAll, beforeAll, beforeEach, describe, expect, test } from 'vitest'
import prototypes from '../../src/modules/prototypes/module'
import { serverPlugin } from '../../tooling/modules/nuxt-module'

const ROUTE = '/_studio/modules/prototypes/versions'
const PROTOTYPE = 'vv00000000000001'
const CARD = {
  v01: 'vvc1000000000001',
  v02: 'vvc2000000000001',
  v03: 'vvc3000000000001',
  v04: 'vvc4000000000001',
}
const NOTES = 'vv0n000000000001'

const root = process.cwd()
const scratch = mkdtempSync(path.join(os.tmpdir(), 'versions-writes-'))
const content = path.join(scratch, 'prototypes')
const versionsFile = path.join(
  content,
  'ada/card-explorations/Card/versions.json',
)
const saved = { ...process.env }

type Middleware = (req: IncomingMessage, res: ServerResponse) => Promise<void>
let middleware: Middleware

beforeAll(() => {
  const config = path.join(scratch, 'studio.config.json')
  writeFileSync(config, JSON.stringify({ name: 'Test', admins: [] }))
  Object.assign(process.env, {
    STUDIO_PROTOTYPES: content,
    STUDIO_CONTRIBUTORS: 'tests/fixtures/contributors',
    STUDIO_CONFIG: config,
    STUDIO_GITHUB: '',
    GIT_CONFIG_COUNT: '2',
    GIT_CONFIG_KEY_0: 'user.name',
    GIT_CONFIG_KEY_1: 'user.email',
  })
  const plugin = serverPlugin(
    [
      { spec: prototypes, dir: path.join(root, 'src/modules/prototypes') },
    ] as never,
    root,
    '/',
  )
  const configure = plugin.configureServer as (server: unknown) => void
  configure({
    middlewares: {
      use: (prefix: string, handler: Middleware) => {
        expect(prefix).toBe('/_studio/modules/')
        middleware = handler
      },
    },
  })
})
afterAll(() => {
  process.env = saved
  rmSync(scratch, { recursive: true, force: true })
})
beforeEach(() => {
  rmSync(content, { recursive: true, force: true })
  cpSync('tests/fixtures/view-versions', content, { recursive: true })
  working('ada')
})

function working(who: 'ada' | 'ben') {
  process.env.GIT_CONFIG_VALUE_0 = who === 'ada' ? 'Ada Lovelace' : 'Ben Okafor'
  process.env.GIT_CONFIG_VALUE_1 = `${who}@endless.example`
}

/** A request through the module route, as the dev server receives it. */
async function post(body: unknown, headers: Record<string, string> = {}) {
  const req = Readable.from([
    JSON.stringify(body),
  ]) as unknown as IncomingMessage
  Object.assign(req, {
    method: 'POST',
    // Connect strips the mount prefix before calling the middleware.
    url: ROUTE.replace('/_studio/modules', ''),
    headers: {
      host: 'localhost:3000',
      'sec-fetch-site': 'same-origin',
      ...headers,
    },
  })
  let text = ''
  const res = {
    statusCode: 200,
    setHeader: () => undefined,
    end: (chunk?: string) => {
      text = chunk ?? ''
    },
  } as unknown as ServerResponse
  await middleware(req, res)
  return {
    status: res.statusCode,
    body: text ? (JSON.parse(text) as Record<string, unknown>) : undefined,
  }
}

const stored = () => JSON.parse(readFileSync(versionsFile, 'utf8'))
const status = (version: string, value: string) => ({
  action: 'status',
  prototype: PROTOTYPE,
  version,
  status: value,
})

describe('view versions: the versions handler', () => {
  test('picking a version puts the previous pick back in the running, keeping the rest of the file', async () => {
    const before = stored()
    const answer = await post(status(CARD.v04, 'picked'))
    expect(answer.status).toBe(200)
    const after = stored()
    expect(after.status).toEqual({
      [CARD.v03]: 'rejected',
      [CARD.v04]: 'picked',
    })
    expect(after.order).toEqual(before.order)
    expect(after.direction).toEqual(before.direction)
    expect(after.next).toBe(before.next)
    expect(answer.body).toEqual({ versions: after })
  })

  test('rejecting, and going back to the running, which is never written', async () => {
    expect((await post(status(CARD.v02, 'rejected'))).status).toBe(200)
    expect(stored().status).toEqual({
      [CARD.v02]: 'rejected',
      [CARD.v03]: 'rejected',
    })
    expect((await post(status(CARD.v02, 'running'))).status).toBe(200)
    expect((await post(status(CARD.v03, 'running'))).status).toBe(200)
    expect(stored().status).toBeUndefined()
    expect(readFileSync(versionsFile, 'utf8')).not.toContain('running')
  })

  test('refuses someone who may not change the prototype, and leaves the file alone', async () => {
    working('ben')
    const before = readFileSync(versionsFile, 'utf8')
    const answer = await post(status(CARD.v04, 'picked'))
    expect(answer.status).toBe(403)
    expect(String(answer.body?.error)).not.toBe('')
    expect(readFileSync(versionsFile, 'utf8')).toBe(before)
  })

  test('refuses a request from another site before anything runs', async () => {
    const before = readFileSync(versionsFile, 'utf8')
    const crossSite = await post(status(CARD.v04, 'picked'), {
      'sec-fetch-site': 'cross-site',
    })
    expect(crossSite.status).toBe(403)
    const otherOrigin = await post(status(CARD.v04, 'picked'), {
      'sec-fetch-site': '',
      origin: 'http://evil.example',
    })
    expect(otherOrigin.status).toBe(403)
    expect(readFileSync(versionsFile, 'utf8')).toBe(before)
  })

  test('refuses an unknown status or action, a plain view and a missing version', async () => {
    const before = readFileSync(versionsFile, 'utf8')
    expect((await post(status(CARD.v04, 'exploring'))).status).toBe(400)
    expect(
      (await post({ ...status(CARD.v04, 'picked'), action: 'delete' })).status,
    ).toBe(400)
    const plain = await post(status(NOTES, 'picked'))
    expect(plain.status).toBe(400)
    expect(plain.body?.error).toBe('This view has no versions.')
    expect((await post(status('vvzz000000000009', 'picked'))).status).toBe(404)
    expect(readFileSync(versionsFile, 'utf8')).toBe(before)
  })

  test('refuses to rewrite a versions.json it can’t read', async () => {
    writeFileSync(versionsFile, '{ "order": [')
    const answer = await post(status(CARD.v04, 'picked'))
    expect(answer.status).toBe(409)
    expect(readFileSync(versionsFile, 'utf8')).toBe('{ "order": [')
  })
})

describe('view versions: directions and New version through the handler', () => {
  const NEXT =
    "Move the rule over the card's bottom edge, inset from its sides."
  const request = (action: string, version: string, extra = {}) => ({
    action,
    prototype: PROTOTYPE,
    version,
    ...extra,
  })

  test('[VER-30] writes a version’s direction, and empty text removes it, keeping the rest', async () => {
    const before = stored()
    const answer = await post(
      request('direction', CARD.v04, { text: 'Try a warmer rule.' }),
    )
    expect(answer.status).toBe(200)
    expect(stored()).toEqual({
      ...before,
      direction: { ...before.direction, [CARD.v04]: 'Try a warmer rule.' },
    })
    expect(
      (await post(request('direction', CARD.v01, { text: '  ' }))).status,
    ).toBe(200)
    expect(Object.keys(stored().direction)).toEqual([CARD.v03, CARD.v04])
  })

  test('[VER-31] writes the Next direction from any of the view’s versions, and clears it', async () => {
    await post(request('next', CARD.v01, { text: 'Round the corners.' }))
    expect(stored().next).toBe('Round the corners.')
    await post(request('next', CARD.v03, { text: '' }))
    expect(stored()).not.toHaveProperty('next')
  })

  test('[VER-32] New version copies the picked version and moves the Next direction onto it', async () => {
    const answer = await post(request('new-version', CARD.v04))
    expect(answer.status).toBe(200)
    const created = answer.body?.created as { id: string; name: string }
    expect(created.name).toBe('v05')
    const after = stored()
    expect(answer.body?.versions).toEqual(after)
    expect(after.order.at(-1)).toBe(created.id)
    expect(after.direction[CARD.v02]).toBe(NEXT)
    expect(after).not.toHaveProperty('next')
    const copy = readFileSync(
      path.join(content, 'ada/card-explorations/Card/v05.vue'),
      'utf8',
    )
    expect(copy).toContain(`@studio-id ${created.id}`)
    expect(copy).toContain('<h1>Card v02</h1>')
  })

  test('[VER-34] refuses someone who may not change the prototype, and non-text directions', async () => {
    const before = readFileSync(versionsFile, 'utf8')
    expect(
      (await post(request('direction', CARD.v04, { text: 3 }))).status,
    ).toBe(400)
    working('ben')
    for (const body of [
      request('direction', CARD.v04, { text: 'Mine.' }),
      request('next', CARD.v04, { text: 'Mine.' }),
      request('new-version', CARD.v04),
    ])
      expect((await post(body)).status).toBe(403)
    expect(readFileSync(versionsFile, 'utf8')).toBe(before)
    expect(
      existsSync(path.join(content, 'ada/card-explorations/Card/v05.vue')),
    ).toBe(false)
  })
})

describe('view versions: one writer at a time, inside the prototype, keeping the file (fix round)', () => {
  const request = (action: string, version: string, extra = {}) => ({
    action,
    prototype: PROTOTYPE,
    version,
    ...extra,
  })

  /**
   * Another process (a `yarn studio versions` run) holds the versions lock,
   * read the file before us and writes its own change from that read after
   * a pause. Resolves once it holds the lock; `done` when it has released.
   */
  async function anotherWriter() {
    const lock = pathToFileURL(path.join(root, 'tooling/identity/assign.ts'))
    const script = `
      import { readFileSync, writeFileSync } from 'node:fs'
      import { versionsLock } from ${JSON.stringify(lock.href)}
      const release = versionsLock(${JSON.stringify(root)})
      const file = ${JSON.stringify(versionsFile)}
      const data = JSON.parse(readFileSync(file, 'utf8'))
      console.log('locked')
      await new Promise((resolve) => setTimeout(resolve, 1500))
      data.status = { ${JSON.stringify(CARD.v03)}: 'rejected', ${JSON.stringify(CARD.v04)}: 'picked' }
      writeFileSync(file, JSON.stringify(data, null, 2) + '\\n')
      release()
    `
    const child = spawn(process.execPath, ['--input-type=module', '-e', script])
    let errors = ''
    child.stderr.on('data', (chunk) => (errors += chunk))
    const done = new Promise<number | null>((resolve) =>
      child.on('exit', resolve),
    )
    await new Promise<void>((resolve, reject) => {
      child.stdout.on('data', (chunk) => {
        if (String(chunk).includes('locked')) resolve()
      })
      child.on('exit', () => reject(new Error(errors)))
    })
    return { done: done.then((code) => ({ code, errors })) }
  }

  test('[VER-71] a change waits for another process’s write and keeps it, Next and New version included', async () => {
    // The first request loads the modules; the race below needs a warm handler.
    expect((await post(status(CARD.v04, 'exploring'))).status).toBe(400)
    for (const body of [
      request('next', CARD.v01, { text: 'Round the corners.' }),
      request('direction', CARD.v01, { text: 'Bigger art.' }),
      request('new-version', CARD.v01),
    ]) {
      cpSync(
        'tests/fixtures/view-versions/ada/card-explorations/Card/versions.json',
        versionsFile,
      )
      rmSync(path.join(content, 'ada/card-explorations/Card/v05.vue'), {
        force: true,
      })
      const other = await anotherWriter()
      const answer = await post(body)
      expect(await other.done).toEqual({ code: 0, errors: '' })
      expect(answer.status).toBe(200)
      const after = stored()
      // The other process's pick survived our write…
      expect(after.status[CARD.v04]).toBe('picked')
      expect(after.status[CARD.v02]).toBeUndefined()
      // …and ours survived theirs.
      if (body.action === 'next') expect(after.next).toBe('Round the corners.')
      if (body.action === 'direction')
        expect(after.direction[CARD.v01]).toBe('Bigger art.')
      if (body.action === 'new-version') {
        const created = answer.body?.created as { id: string; name: string }
        // Made from the other process's pick, and listed.
        expect(after.order.at(-1)).toBe(created.id)
        expect(
          readFileSync(
            path.join(content, 'ada/card-explorations/Card/v05.vue'),
            'utf8',
          ),
        ).toContain('<h1>Card v04</h1>')
      }
    }
  }, 20_000)

  test('[VER-72] refuses a versions.json that links outside the prototype, leaving its target alone', async (context) => {
    const outside = path.join(scratch, 'outside.json')
    const text = readFileSync(versionsFile, 'utf8')
    writeFileSync(outside, text)
    rmSync(versionsFile)
    try {
      symlinkSync(outside, versionsFile, 'file')
    } catch {
      // Windows without Developer Mode can't make links; nothing to test.
      context.skip()
    }
    for (const body of [
      status(CARD.v04, 'picked'),
      request('direction', CARD.v04, { text: 'Mine.' }),
      request('next', CARD.v04, { text: 'Mine.' }),
      request('new-version', CARD.v04),
    ]) {
      const answer = await post(body)
      expect(answer.status).toBe(400)
      expect(answer.body?.error).toBe('This view has no versions.')
    }
    expect(readFileSync(outside, 'utf8')).toBe(text)
  })

  test('[VER-73] a status change keeps the file’s other fields, lines and indentation', async () => {
    const fixture = stored()
    writeFileSync(
      versionsFile,
      `${JSON.stringify({ reviewerNote: 'Ask Ada.', ...fixture }, null, 4)}\n`,
    )
    expect((await post(status(CARD.v04, 'picked'))).status).toBe(200)
    expect(readFileSync(versionsFile, 'utf8')).toBe(
      `${JSON.stringify(
        {
          reviewerNote: 'Ask Ada.',
          ...fixture,
          status: { [CARD.v03]: 'rejected', [CARD.v04]: 'picked' },
        },
        null,
        4,
      )}\n`,
    )
  })

  test('[VER-74] New version on a versions.json that lists no order goes last, after every version', async () => {
    writeFileSync(versionsFile, '{}\n')
    const answer = await post(request('new-version', CARD.v02))
    expect(answer.status).toBe(200)
    const created = answer.body?.created as { id: string; name: string }
    expect(created.name).toBe('v05')
    expect(stored().order).toEqual([
      CARD.v01,
      CARD.v02,
      CARD.v03,
      CARD.v04,
      created.id,
    ])
  })
})
