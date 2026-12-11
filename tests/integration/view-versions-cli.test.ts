// View versions, ticket 04: `yarn studio versions <view> [next]`. Agents list
// a versioned view's versions with their statuses and directions, and make
// the next version from the picked one (else the newest): a copy with fresh
// permanent IDs that keeps the source's named states, the Next direction
// moved onto the version it came from. Making one previews first and needs
// --yes, and whoever may change the prototype. Runs on a disposable studio
// holding tests/fixtures/view-versions (Ada owns Card Explorations).
import { cpSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, test } from 'vitest'
import { ADA, BEN, tempStudio, type TempStudio } from './setup/temp-studio'

const PROTOTYPE = 'vv00000000000001'
const FOLDER = 'src/prototypes/ada/card-explorations'
const CARD = `${FOLDER}/Card`
const BADGE = `${FOLDER}/Badge`
const V02 = 'vvc2000000000001'
const NEXT = "Move the rule over the card's bottom edge, inset from its sides."

let studio: TempStudio
beforeEach(() => {
  // Inside the checkout: making a version loads the studio's packages.
  studio = tempStudio({ inside: true })
  studio.withModule('prototypes')
  cpSync(
    path.resolve('tests/fixtures/view-versions'),
    path.join(studio.root, 'src/prototypes'),
    { recursive: true },
  )
})
afterEach(() => {
  studio.remove()
})

const versions = (...args: string[]) => studio.studio('versions', ...args)
const ID = /^[0-9a-z]{16}$/

describe('yarn studio versions', () => {
  test('[VER-36] lists a view’s versions oldest first, with status, direction, what opens and the Next direction', () => {
    const result = versions(CARD)
    expect(result.stderr).toBe('')
    expect(result.status).toBe(0)
    expect(result.stdout).toBe(
      [
        `Card has 4 versions in ${CARD}, oldest first:`,
        '  v01  In the running  vvc1000000000001',
        '       Direction: Make the art bigger.',
        '  v02  Picked          vvc2000000000001  (its address opens this one)',
        '  v03  Rejected        vvc3000000000001',
        '       Direction: Too dark. Go back to the light card and add a rule.',
        '  v04  In the running  vvc4000000000001',
        `Next (v05): ${NEXT}`,
        '',
      ].join('\n'),
    )
    // A version's file names its view too.
    expect(versions(`${CARD}/v03.vue`).stdout).toBe(result.stdout)
  })

  test('[VER-36] --json gives the same as data; a view with no pick opens its newest', () => {
    const card = JSON.parse(versions(CARD, '--json').stdout)
    expect(card).toEqual({
      view: 'Card',
      folder: CARD,
      prototype: PROTOTYPE,
      opens: V02,
      versions: [
        {
          id: 'vvc1000000000001',
          number: 1,
          name: 'v01',
          status: 'running',
          direction: 'Make the art bigger.',
          path: `${CARD}/v01.vue`,
        },
        {
          id: V02,
          number: 2,
          name: 'v02',
          status: 'picked',
          path: `${CARD}/v02.vue`,
        },
        {
          id: 'vvc3000000000001',
          number: 3,
          name: 'v03',
          status: 'rejected',
          direction: 'Too dark. Go back to the light card and add a rule.',
          path: `${CARD}/v03.vue`,
        },
        {
          id: 'vvc4000000000001',
          number: 4,
          name: 'v04',
          status: 'running',
          path: `${CARD}/v04.vue`,
        },
      ],
      next: { name: 'v05', direction: NEXT },
    })
    const badge = JSON.parse(versions(BADGE, '--json').stdout)
    expect(badge.opens).toBe('vvb2000000000001')
    expect(badge.next).toEqual({ name: 'v03', direction: null })
    expect(versions(BADGE).stdout).toContain('Next (v03): no direction yet.\n')
  })

  test('[VER-37] next previews the copy and changes nothing', () => {
    const before = studio.read(`${CARD}/versions.json`)
    const result = versions(CARD, 'next')
    expect(result.status).toBe(0)
    expect(result.stdout).toBe(
      [
        `Make v05 in ${CARD}: a copy of v02 (picked) with new permanent IDs, keeping its named states.`,
        'The Next direction becomes the direction from v02, and Next clears:',
        `  ${NEXT}`,
        'Nothing was changed. To apply it, run the same command with --yes.',
        '',
      ].join('\n'),
    )
    expect(studio.exists(`${CARD}/v05.vue`)).toBe(false)
    expect(studio.read(`${CARD}/versions.json`)).toBe(before)
    expect(JSON.parse(versions(CARD, 'next', '--json').stdout)).toEqual({
      folder: CARD,
      name: 'v05',
      path: `${CARD}/v05.vue`,
      from: { id: V02, name: 'v02', status: 'picked' },
      direction: NEXT,
    })
  })

  test('[VER-37] next --yes copies the picked version with fresh IDs and moves the Next direction onto it', () => {
    const result = versions(CARD, 'next', '--yes', '--json')
    expect(result.stderr).toBe('')
    expect(result.status).toBe(0)
    const answer = JSON.parse(result.stdout)
    expect(answer).toMatchObject({
      folder: CARD,
      name: 'v05',
      path: `${CARD}/v05.vue`,
      from: { id: V02, name: 'v02', status: 'picked' },
      direction: NEXT,
    })
    const id = answer.id as string
    expect(id).toMatch(ID)
    expect(answer.address).toBe(`/prototypes/${PROTOTYPE}/artifacts/${id}`)

    const copy = studio.read(`${CARD}/v05.vue`)
    const source = studio.read(`${CARD}/v02.vue`)
    expect(copy).toContain(`<!-- @studio-id ${id} -->`)
    expect(copy).not.toContain(V02)
    // The states keep their titles, with new IDs of their own.
    const states = [...copy.matchAll(/@studio-state (\S+) (\w+)/g)]
    expect(states.map(([, , title]) => title)).toEqual(['Empty', 'Full'])
    for (const [, state] of states) {
      expect(state).toMatch(ID)
      expect(source).not.toContain(state)
      expect(state).not.toBe(id)
    }
    expect(copy.replace(/<!--.*-->\n/g, '')).toBe(
      source.replace(/<!--.*-->\n/g, ''),
    )

    expect(studio.json(`${CARD}/versions.json`)).toEqual({
      order: [
        'vvc1000000000001',
        V02,
        'vvc3000000000001',
        'vvc4000000000001',
        id,
      ],
      status: { [V02]: 'picked', vvc3000000000001: 'rejected' },
      direction: {
        vvc1000000000001: 'Make the art bigger.',
        [V02]: NEXT,
        vvc3000000000001: 'Too dark. Go back to the light card and add a rule.',
      },
    })
    expect(studio.studio('identity-audit').status).toBe(0)
    expect(versions(CARD).stdout).toContain('Next (v06): no direction yet.\n')
  })

  test('[VER-37] next --yes, as text, copies the newest version when none is picked', () => {
    const result = versions(BADGE, 'next', '--yes')
    expect(result.status).toBe(0)
    const id = /\(([0-9a-z]{16})\)/.exec(result.stdout)?.[1]
    expect(result.stdout).toBe(
      [
        `Made v03 (${id}) in ${BADGE}/v03.vue, a copy of v02.`,
        `Open it at /prototypes/${PROTOTYPE}/artifacts/${id}. A running studio updates by itself.`,
        '',
      ].join('\n'),
    )
    expect(studio.read(`${BADGE}/v03.vue`)).toContain(
      `<!-- @studio-id ${id} -->`,
    )
    expect(studio.json(`${BADGE}/versions.json`).order).toEqual([
      'vvb1000000000001',
      'vvb2000000000001',
      id,
    ])
  })

  test('[VER-38] only whoever may change the prototype makes a version; anyone may list', () => {
    studio.identify(BEN)
    const before = studio.read(`${CARD}/versions.json`)
    expect(versions(CARD).status).toBe(0)
    for (const args of [['next'], ['next', '--yes']]) {
      const refused = versions(CARD, ...args)
      expect(refused.status).toBe(1)
      expect(refused.stderr).toMatch(/\S/)
    }
    expect(studio.exists(`${CARD}/v05.vue`)).toBe(false)
    expect(studio.read(`${CARD}/versions.json`)).toBe(before)
  })

  test('[VER-38] refuses an archived prototype', () => {
    const meta = studio.json(`${FOLDER}/meta.json`)
    studio.write(
      `${FOLDER}/meta.json`,
      `${JSON.stringify({ ...meta, status: 'archived' }, null, 2)}\n`,
    )
    const refused = versions(CARD, 'next', '--yes')
    expect(refused.status).toBe(1)
    expect(refused.stderr).toContain('archived')
    expect(studio.exists(`${CARD}/v05.vue`)).toBe(false)
  })

  test('[VER-38] refuses what isn’t a versioned view, and a versions.json it can’t read', () => {
    for (const target of [
      `${FOLDER}/Notes.vue`,
      FOLDER,
      'src/prototypes/ada/missing/Card',
    ]) {
      const refused = versions(target)
      expect(refused.status).toBe(1)
      expect(refused.stderr).toContain('Usage: yarn studio versions')
    }
    expect(versions(CARD, 'later').stderr).toContain(
      'Usage: yarn studio versions',
    )
    writeFileSync(
      path.join(studio.root, `${CARD}/versions.json`),
      '{ "order": [',
    )
    for (const args of [[], ['next', '--yes']]) {
      const refused = versions(CARD, ...args)
      expect(refused.status).toBe(1)
      expect(refused.stderr).toContain(`${CARD}/versions.json can’t be read`)
    }
    expect(studio.exists(`${CARD}/v05.vue`)).toBe(false)
  })
})

describe('yarn studio versions <view> make (fix round)', () => {
  const NOTES = `${FOLDER}/Notes.vue`
  const NOTES_ID = 'vv0n000000000001'

  test('[VER-75] make previews turning a plain view into v01 and changes nothing', () => {
    const result = versions(NOTES, 'make')
    expect(result.stderr).toBe('')
    expect(result.status).toBe(0)
    expect(result.stdout).toBe(
      [
        `Make Notes versioned: ${NOTES} becomes ${FOLDER}/Notes/v01.vue beside ${FOLDER}/Notes/versions.json, keeping its permanent ID ${NOTES_ID}, so its address, comments and named states stay. Links to it and in it are repaired.`,
        'Nothing was changed. To apply it, run the same command with --yes.',
        '',
      ].join('\n'),
    )
    expect(JSON.parse(versions(NOTES, 'make', '--json').stdout)).toEqual({
      path: NOTES,
      id: NOTES_ID,
      folder: `${FOLDER}/Notes`,
      version: `${FOLDER}/Notes/v01.vue`,
    })
    expect(studio.exists(NOTES)).toBe(true)
    expect(studio.exists(`${FOLDER}/Notes`)).toBe(false)
  })

  test('[VER-75] make --yes moves the view into its folder as v01, keeping its ID, its place and the links to it', () => {
    const source = studio.read(NOTES)
    // A view that links it by its path, repaired by the move.
    studio.write(
      `${FOLDER}/Links.vue`,
      '<!-- @studio-id vvk0000000000001 -->\n<template>\n  <PrototypeLink to="Notes.vue">Notes</PrototypeLink>\n</template>\n',
    )
    const result = versions(NOTES, 'make', '--yes', '--json')
    expect(result.stderr).toBe('')
    expect(result.status).toBe(0)
    expect(JSON.parse(result.stdout)).toEqual({
      folder: `${FOLDER}/Notes`,
      id: NOTES_ID,
      version: `${FOLDER}/Notes/v01.vue`,
      relinked: 1,
      address: `/prototypes/${PROTOTYPE}/artifacts/${NOTES_ID}`,
    })
    expect(studio.exists(NOTES)).toBe(false)
    expect(studio.read(`${FOLDER}/Notes/v01.vue`)).toBe(source)
    expect(studio.read(`${FOLDER}/Notes/versions.json`)).toBe(
      `{\n  "order": [\n    "${NOTES_ID}"\n  ]\n}\n`,
    )
    expect(studio.read(`${FOLDER}/Links.vue`)).toContain('to="Notes/v01.vue"')
    expect(studio.json(`${FOLDER}/meta.json`).order).toEqual([
      'Card',
      'Badge',
      'Notes',
    ])
    expect(studio.studio('identity-audit').status).toBe(0)
    // Now a versioned view: it lists, and the next version comes from it.
    expect(versions(`${FOLDER}/Notes`).stdout).toContain(
      `  v01  In the running  ${NOTES_ID}  (its address opens this one)`,
    )
  })

  test('[VER-76] make refuses someone who may not change the prototype, a version and what isn’t a view’s file', () => {
    studio.identify(BEN)
    for (const args of [['make'], ['make', '--yes']]) {
      const refused = versions(NOTES, ...args)
      expect(refused.status).toBe(1)
      expect(refused.stderr).toMatch(/\S/)
    }
    expect(studio.exists(NOTES)).toBe(true)
    studio.identify(ADA)
    const version = versions(`${CARD}/v02.vue`, 'make', '--yes')
    expect(version.status).toBe(1)
    expect(version.stderr).toContain('This view is already a version.')
    for (const target of [CARD, `${FOLDER}/missing.vue`]) {
      const refused = versions(target, 'make')
      expect(refused.status).toBe(1)
      expect(refused.stderr).toContain('Usage: yarn studio versions')
    }
    // Something already named after the view.
    studio.write(`${FOLDER}/Notes/readme.txt`, 'Mine.\n')
    const clash = versions(NOTES, 'make', '--yes')
    expect(clash.status).toBe(1)
    expect(clash.stderr).toContain('Something named “Notes” already exists')
    expect(studio.exists(NOTES)).toBe(true)
  })
})
