import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, test } from 'vitest'
import { buildManifest } from '../../tooling/manifest/build'
import type { InstalledSystem } from '../../tooling/systems/registry'
import { identity as viewIdentity } from '../../src/modules/prototypes/types/view/identity'
import { check as viewCheck } from '../../src/modules/prototypes/types/view/states'
import { auditIdentities } from '../../tooling/identity/audit'
import { editVersionsText } from '../../tooling/files/view-versions'
import {
  addVersion,
  formatVersionsFile,
  nextVersionNumber,
  openedVersion,
  parseVersionsFile,
  removeVersion,
  resolveVersions,
  setDirection,
  setNext,
  setStatus,
  versionName,
  versionNumber,
} from '../../tooling/manifest/versions'

const A = 'va01000000000001'
const B = 'va02000000000001'
const C = 'va03000000000001'
const D = 'va04000000000001'

const files = [
  { id: A, number: 1 },
  { id: B, number: 2 },
  { id: C, number: 3 },
  { id: D, number: 4 },
]

describe('versions.json', () => {
  test('[VER-00] reads the order, statuses, directions and next', () => {
    const { value, problems } = parseVersionsFile(
      JSON.stringify({
        order: [A, B, C, D],
        status: { [B]: 'picked', [C]: 'rejected' },
        direction: { [A]: 'Bigger art.' },
        next: 'Try a darker card.',
      }),
    )
    expect(problems).toEqual([])
    expect(value).toEqual({
      order: [A, B, C, D],
      status: { [B]: 'picked', [C]: 'rejected' },
      direction: { [A]: 'Bigger art.' },
      next: 'Try a darker card.',
    })
  })

  test('[VER-00] an empty object is a view whose versions are all in the running', () => {
    expect(parseVersionsFile('{}')).toEqual({
      value: { order: [], status: {}, direction: {} },
      problems: [],
    })
  })

  test('[VER-00] names what is wrong: bad JSON, an unknown status, two picks', () => {
    expect(parseVersionsFile('{').problems).toEqual(['it is not valid JSON.'])
    expect(parseVersionsFile('[]').problems).toEqual([
      'it must hold a JSON object.',
    ])
    expect(
      parseVersionsFile(JSON.stringify({ status: { [A]: 'maybe' } })).problems,
    ).toEqual([
      `the status "maybe" of ${A} is unknown; use "picked" or "rejected" (versions are in the running unless marked).`,
    ])
    expect(
      parseVersionsFile(
        JSON.stringify({ status: { [A]: 'picked', [B]: 'picked' } }),
      ).problems,
    ).toEqual([`it picks two versions (${A} and ${B}); a view has one pick.`])
    expect(
      parseVersionsFile(JSON.stringify({ order: 'nope', next: 3 })).problems,
    ).toEqual([
      '"order" must be a list of permanent IDs.',
      '"next" must be text.',
    ])
  })

  test('[VER-00] a written "running" is the default and reads as no status', () => {
    const { value, problems } = parseVersionsFile(
      JSON.stringify({ status: { [A]: 'running' } }),
    )
    expect(problems).toEqual([])
    expect(value.status).toEqual({})
  })
})

describe('a view’s versions', () => {
  test('[VER-00] follow the saved order, then the numbers of files it doesn’t list', () => {
    const { value } = parseVersionsFile(
      JSON.stringify({
        order: [B, A],
        status: { [C]: 'picked', [D]: 'rejected' },
        direction: { [B]: 'Move the rule.' },
      }),
    )
    const { versions, problems } = resolveVersions(value, [...files].reverse())
    expect(problems).toEqual([])
    expect(versions).toEqual([
      {
        id: B,
        number: 2,
        name: 'v02',
        status: 'running',
        direction: 'Move the rule.',
      },
      { id: A, number: 1, name: 'v01', status: 'running' },
      { id: C, number: 3, name: 'v03', status: 'picked' },
      { id: D, number: 4, name: 'v04', status: 'rejected' },
    ])
  })

  test('[VER-00] an ID no version file holds is named', () => {
    const missing = 'vzzz000000000001'
    const { value } = parseVersionsFile(
      JSON.stringify({ order: [A, missing], direction: { [missing]: 'x' } }),
    )
    expect(resolveVersions(value, files).problems).toEqual([
      `it names ${missing}, which no version file in the folder holds.`,
    ])
  })

  test('[VER-00] the picked version opens the view, else the newest', () => {
    const { value } = parseVersionsFile(
      JSON.stringify({ status: { [B]: 'picked' } }),
    )
    expect(openedVersion(resolveVersions(value, files).versions)).toBe(B)
    const none = resolveVersions(parseVersionsFile('{}').value, files)
    expect(openedVersion(none.versions)).toBe(D)
  })

  test('[VER-00] version files are named v01, v02 … v100', () => {
    expect(versionNumber('v01.vue')).toBe(1)
    expect(versionNumber('v12.vue')).toBe(12)
    expect(versionNumber('v100.vue')).toBe(100)
    expect(versionNumber('v1.vue')).toBe(1)
    expect(versionNumber('Home.vue')).toBeNull()
    expect(versionNumber('v0.vue')).toBeNull()
    expect(versionNumber('v02.md')).toBeNull()
    expect(versionName(1)).toBe('v01')
    expect(versionName(100)).toBe('v100')
  })
})

describe('changing versions.json', () => {
  const base = () =>
    parseVersionsFile(
      JSON.stringify({
        order: [A, B, C],
        status: { [B]: 'picked', [C]: 'rejected' },
        next: 'Darker card.',
      }),
    ).value

  test('[VER-00] picking another version puts the old pick back in the running', () => {
    const picked = setStatus(base(), A, 'picked')
    expect(picked.status).toEqual({ [A]: 'picked', [C]: 'rejected' })
    expect(setStatus(base(), C, 'running').status).toEqual({ [B]: 'picked' })
  })

  test('[VER-00] the next number follows the highest, gaps included', () => {
    expect(nextVersionNumber([])).toBe(1)
    expect(nextVersionNumber([{ number: 1 }, { number: 4 }])).toBe(5)
  })

  test('[VER-00] a new version takes next as the direction of the one it came from', () => {
    const added = addVersion(base(), D, A, [A, B, C])
    expect(added.order).toEqual([A, B, C, D])
    expect(added.direction).toEqual({ [A]: 'Darker card.' })
    expect(added.next).toBeUndefined()
    // A direction already there is kept, with next after it.
    const again = addVersion(
      { ...setDirection(base(), A, 'Bigger.'), next: 'Darker.' },
      D,
      A,
      [A, B, C],
    )
    expect(again.direction[A]).toBe('Bigger.\n\nDarker.')
  })

  test('[VER-00] directions and next clear when emptied, and running is never written', () => {
    const cleared = setNext(setDirection(base(), A, '  '), '')
    expect(cleared.direction).toEqual({})
    expect(cleared.next).toBeUndefined()
    const text = formatVersionsFile(setStatus(base(), C, 'running'))
    expect(JSON.parse(text)).toEqual({
      order: [A, B, C],
      status: { [B]: 'picked' },
      next: 'Darker card.',
    })
    expect(text.endsWith('\n')).toBe(true)
    expect(text).not.toContain('running')
  })
})

describe('a versioned view in the manifest', () => {
  let root: string
  const SYSTEM = 'hrbr000000000001'
  const systems = [
    {
      key: 'harbor',
      id: SYSTEM,
      dir: '',
      folder: 'src/systems/harbor',
      spec: { label: 'Harbor', status: 'active', colorModes: ['light'] },
    },
  ] as unknown as InstalledSystem[]
  const fileTypes = [
    { id: 'view', extensions: ['.vue'], identity: viewIdentity },
    { id: 'document', extensions: ['.md'], identity: viewIdentity },
  ]
  const write = (file: string, content: string) => {
    const full = path.join(root, 'src/prototypes', file)
    mkdirSync(path.dirname(full), { recursive: true })
    writeFileSync(full, content)
  }
  const view = (id: string) =>
    `<!-- @studio-id ${id} -->\n<template><p /></template>\n`
  const build = () =>
    buildManifest({
      root,
      prototypesFolder: 'src/prototypes',
      systems,
      fileTypes,
    })
  const PROTOTYPE = 'tracer0000000001'
  const VERSIONS = 'src/prototypes/bernardo/tracer/Card/versions.json'

  beforeEach(() => {
    root = mkdtempSync(path.join(os.tmpdir(), 'studio-versions-'))
    write(
      'bernardo/tracer/meta.json',
      JSON.stringify({
        studioId: PROTOTYPE,
        title: 'Tracer',
        systemId: SYSTEM,
      }),
    )
    write('bernardo/tracer/Home.vue', view('vhme000000000001'))
    for (const [index, id] of [A, B, C, D].entries())
      write(`bernardo/tracer/Card/v0${index + 1}.vue`, view(id))
  })
  afterEach(() => rmSync(root, { recursive: true, force: true }))

  test('[VER-00] lists each version as an artifact of the view, which carries the versions and next', () => {
    write(
      'bernardo/tracer/Card/versions.json',
      JSON.stringify({
        order: [A, B, C, D],
        status: { [B]: 'picked', [C]: 'rejected' },
        direction: { [A]: 'Bigger art.' },
        next: 'Darker card.',
      }),
    )
    const { artifacts, problems } = build()
    expect(problems).toEqual([])
    const list = artifacts[PROTOTYPE]!
    expect(list.map(({ id, title, path }) => [id, title, path])).toEqual([
      ['vhme000000000001', 'Home', 'Home'],
      [A, 'Card · v01', 'Card/v01'],
      [B, 'Card · v02', 'Card/v02'],
      [C, 'Card · v03', 'Card/v03'],
      [D, 'Card · v04', 'Card/v04'],
    ])
    expect(list[1]!.versionOf).toEqual({
      path: 'Card',
      title: 'Card',
      file: VERSIONS,
      opens: B,
      next: 'Darker card.',
      versions: [
        {
          id: A,
          number: 1,
          name: 'v01',
          status: 'running',
          direction: 'Bigger art.',
        },
        { id: B, number: 2, name: 'v02', status: 'picked' },
        { id: C, number: 3, name: 'v03', status: 'rejected' },
        { id: D, number: 4, name: 'v04', status: 'running' },
      ],
    })
    expect(
      list.slice(1).every(({ versionOf }) => versionOf?.path === 'Card'),
    ).toBe(true)
    expect(list[0]!.versionOf).toBeUndefined()
  })

  test('[VER-00] with no pick the newest opens, and an empty file is allowed', () => {
    write('bernardo/tracer/Card/versions.json', '{}')
    const { artifacts, problems } = build()
    expect(problems).toEqual([])
    expect(artifacts[PROTOTYPE]![1]!.versionOf!.opens).toBe(D)
  })

  test.each([
    [
      'a missing ID',
      { order: [A, 'vzzz000000000001'] },
      `${VERSIONS}: it names vzzz000000000001, which no version file in the folder holds.`,
    ],
    [
      'two picks',
      { status: { [A]: 'picked', [D]: 'picked' } },
      `${VERSIONS}: it picks two versions (${A} and ${D}); a view has one pick.`,
    ],
    [
      'an unknown status',
      { status: { [A]: 'chosen' } },
      `${VERSIONS}: the status "chosen" of ${A} is unknown; use "picked" or "rejected" (versions are in the running unless marked).`,
    ],
  ])(
    '[VER-00] the build names the file for %s, and the versions stay plain views',
    (_, content, problem) => {
      write('bernardo/tracer/Card/versions.json', JSON.stringify(content))
      const { artifacts, problems } = build()
      expect(problems).toEqual([problem])
      expect(artifacts[PROTOTYPE]!.map(({ id }) => id)).toContain(A)
      expect(artifacts[PROTOTYPE]!.some(({ versionOf }) => versionOf)).toBe(
        false,
      )
    },
  )

  test('[VER-00] only version views belong in the folder', () => {
    write('bernardo/tracer/Card/versions.json', '{}')
    write('bernardo/tracer/Card/Notes.md', view('vnte000000000001'))
    write('bernardo/tracer/Card/deeper/v05.vue', view('vdee000000000001'))
    write('bernardo/tracer/Card/_parts/Rule.vue', '<template><hr /></template>')
    expect(build().problems).toEqual([
      'src/prototypes/bernardo/tracer/Card/Notes.md: a versioned view holds only its version files, v01.vue, v02.vue and so on, beside versions.json.',
      'src/prototypes/bernardo/tracer/Card/deeper/v05.vue: a versioned view holds only its version files, v01.vue, v02.vue and so on, beside versions.json.',
    ])
  })
})

// tests/fixtures/view-versions: Ada's Card Explorations, which the e2e
// scenarios of every View versions ticket share.
describe('the Card Explorations fixture', () => {
  const FOLDER = 'tests/fixtures/view-versions'
  const types = [
    {
      id: 'view',
      extensions: ['.vue'],
      identity: viewIdentity,
      check: viewCheck,
    },
  ]

  test('[VER-00] builds with a 4-version Card (v02 picked, v03 rejected) and a 2-version Badge', () => {
    const { manifest, artifacts, problems } = buildManifest({
      root: process.cwd(),
      prototypesFolder: FOLDER,
      systems: [],
      fileTypes: types,
      namedStates: true,
    })
    expect(problems).toEqual([])
    const [prototype] = manifest.prototypes
    const list = artifacts[prototype!.id]!
    expect(list.map(({ title, path }) => [title, path])).toEqual([
      ['Card · v01', 'Card/v01'],
      ['Card · v02', 'Card/v02'],
      ['Card · v03', 'Card/v03'],
      ['Card · v04', 'Card/v04'],
      ['Badge · v01', 'Badge/v01'],
      ['Badge · v02', 'Badge/v02'],
      ['Notes', 'Notes'],
    ])
    const card = list[0]!.versionOf!
    expect(card.opens).toBe('vvc2000000000001')
    expect(
      card.versions.map(({ name, status }) => `${name} ${status}`),
    ).toEqual(['v01 running', 'v02 picked', 'v03 rejected', 'v04 running'])
    expect(card.next).toMatch(/^Move the rule/)
    expect(list[1]!.states).toEqual([
      { id: 'vvs1000000000001', title: 'Empty' },
      { id: 'vvs2000000000001', title: 'Full' },
    ])
    expect(list[4]!.versionOf!.opens).toBe('vvb2000000000001')
  })

  test('[VER-00] the identity audit counts every version and its states on their own', () => {
    const audit = auditIdentities(process.cwd(), types, {
      prototypesFolder: FOLDER,
      contributorsFolder: 'tests/fixtures/contributors',
    })
    expect(audit.missing).toEqual([])
    expect(audit.missingStates).toEqual([])
    expect(audit.problems).toEqual([])
    const ids = audit.resources
      .filter(({ kind }) => kind === 'artifact' || kind === 'state')
      .map(
        ({ path: file, title, studioId }) =>
          `${file.slice(FOLDER.length + 1)}${title ? ` (${title})` : ''} ${studioId}`,
      )
    expect(ids).toEqual([
      'ada/card-explorations/Badge/v01.vue vvb1000000000001',
      'ada/card-explorations/Badge/v02.vue vvb2000000000001',
      'ada/card-explorations/Card/v01.vue vvc1000000000001',
      'ada/card-explorations/Card/v02.vue vvc2000000000001',
      'ada/card-explorations/Card/v02.vue (Empty) vvs1000000000001',
      'ada/card-explorations/Card/v02.vue (Full) vvs2000000000001',
      'ada/card-explorations/Card/v03.vue vvc3000000000001',
      'ada/card-explorations/Card/v04.vue vvc4000000000001',
      'ada/card-explorations/Notes.vue vv0n000000000001',
    ])
  })
})

describe('versions.json: writing it (fix round)', () => {
  test('[VER-74] a new version goes after every version, the ones the file doesn’t list included', () => {
    // `{}`, or an order missing versions: they resolve by number first.
    for (const partial of [{}, { order: [B] }]) {
      const file = parseVersionsFile(JSON.stringify(partial)).value
      const current = resolveVersions(file, files.slice(0, 3)).versions.map(
        ({ id }) => id,
      )
      const added = addVersion(file, D, current.at(-1), current)
      const versions = resolveVersions(added, files).versions
      expect(versions.at(-1)?.id).toBe(D)
      expect(openedVersion(versions)).toBe(D)
    }
  })

  test('[VER-70] a deleted version leaves order, status and direction; next and the others stay', () => {
    const file = {
      order: [A, B, C],
      status: { [B]: 'picked' as const, [C]: 'rejected' as const },
      direction: { [B]: 'Bigger.', [C]: 'Smaller.' },
      next: 'Darker.',
    }
    expect(removeVersion(file, B)).toEqual({
      order: [A, C],
      status: { [C]: 'rejected' },
      direction: { [C]: 'Smaller.' },
      next: 'Darker.',
    })
  })

  test('[VER-73] a change rewrites only its own field, keeping other fields, lines and indentation', () => {
    const source = [
      '{',
      '    "reviewerNote": "Keep v02 for the meeting.",',
      `    "order": ["${A}", "${B}"],`,
      `    "status": { "${A}": "rejected" },`,
      '    "next": "Darker."',
      '}',
      '',
    ].join('\n')
    const before = parseVersionsFile(source).value
    const picked = editVersionsText(
      source,
      before,
      setStatus(before, B, 'picked'),
      'versions.json',
    )
    expect(picked).toBe(
      [
        '{',
        '    "reviewerNote": "Keep v02 for the meeting.",',
        `    "order": ["${A}", "${B}"],`,
        '    "status": {',
        `        "${A}": "rejected",`,
        `        "${B}": "picked"`,
        '    },',
        '    "next": "Darker."',
        '}',
        '',
      ].join('\n'),
    )
    // Emptied fields go; a new one comes last, in the file's indentation.
    const cleared = editVersionsText(
      source,
      before,
      setDirection(setNext(setStatus(before, A, 'running'), ''), A, 'Bigger.'),
      'versions.json',
    )
    expect(cleared).toBe(
      [
        '{',
        '    "reviewerNote": "Keep v02 for the meeting.",',
        `    "order": ["${A}", "${B}"],`,
        '    "direction": {',
        `        "${A}": "Bigger."`,
        '    }',
        '}',
        '',
      ].join('\n'),
    )
    expect(JSON.parse(cleared).reviewerNote).toBe('Keep v02 for the meeting.')
    // A file holding the canonical text stays canonical.
    const canonical = formatVersionsFile(before)
    expect(
      editVersionsText(
        canonical,
        before,
        setStatus(before, B, 'picked'),
        'versions.json',
      ),
    ).toBe(formatVersionsFile(setStatus(before, B, 'picked')))
  })
})
