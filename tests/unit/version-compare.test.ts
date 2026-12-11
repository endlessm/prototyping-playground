// View versions, ticket 06: which version Compare puts beside the open one.
import { describe, expect, test } from 'vitest'
import type { ViewVersion } from '../../tooling/manifest/versions'
import { comparedVersion } from '../../src/modules/prototypes/utils/compare'

const version = (
  number: number,
  status: ViewVersion['status'] = 'running',
): ViewVersion => ({
  id: `vc0${number}000000000001`,
  number,
  name: `v0${number}`,
  status,
})

// Oldest first, as the manifest lists them.
const card = [
  version(1),
  version(2, 'picked'),
  version(3, 'rejected'),
  version(4),
]
const badge = [version(1), version(2)]

describe('the version Compare shows beside the open one', () => {
  test('is the picked version when another one is open', () => {
    expect(comparedVersion(card, card[3]!.id)?.name).toBe('v02')
    expect(comparedVersion(card, card[0]!.id)?.name).toBe('v02')
  })

  test('[VER-77] is the nearest newer one that isn’t rejected when the picked version is open, or none is picked', () => {
    expect(comparedVersion(card, card[1]!.id)?.name).toBe('v04')
    expect(comparedVersion(badge, badge[0]!.id)?.name).toBe('v02')
  })

  test('[VER-77] is the nearest older one that isn’t rejected when every newer one is, and a rejected one only when nothing else is left', () => {
    const late = [
      version(1),
      version(2, 'rejected'),
      version(3),
      version(4, 'rejected'),
    ]
    expect(comparedVersion(late, late[2]!.id)?.name).toBe('v01')
    const dropped = [version(1, 'rejected'), version(2)]
    expect(comparedVersion(dropped, dropped[1]!.id)?.name).toBe('v01')
  })

  test('is the next older one when the open version is the newest and none is picked', () => {
    expect(comparedVersion(badge, badge[1]!.id)?.name).toBe('v01')
  })

  test('is the chosen one, unless it is the open one or no longer exists', () => {
    expect(comparedVersion(card, card[3]!.id, card[0]!.id)?.name).toBe('v01')
    expect(comparedVersion(card, card[0]!.id, card[0]!.id)?.name).toBe('v02')
    expect(comparedVersion(card, card[3]!.id, 'gone000000000001')?.name).toBe(
      'v02',
    )
  })

  test('is none with a single version, or when the open one is not a version', () => {
    expect(comparedVersion([version(1)], 'vc01000000000001')).toBeUndefined()
    expect(comparedVersion(card, 'other00000000001')).toBeUndefined()
  })
})
