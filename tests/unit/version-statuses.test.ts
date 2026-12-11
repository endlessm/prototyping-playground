// View versions, round 2: the statuses the strip shows at once after Pick,
// Reject or Put back, before the file is written.
import { describe, expect, test } from 'vitest'
import type { ViewVersion } from '../../tooling/manifest/versions'
import {
  showsStatuses,
  withStatus,
} from '../../src/modules/prototypes/utils/versionStatuses'

const version = (
  number: number,
  status: ViewVersion['status'] = 'running',
): ViewVersion => ({
  id: `vs0${number}000000000001`,
  number,
  name: `v0${number}`,
  status,
})
const card = [
  version(1),
  version(2, 'picked'),
  version(3, 'rejected'),
  version(4),
]
const statuses = (versions: ViewVersion[]) =>
  versions.map(({ name, status }) => `${name} ${status}`)

describe('a status shown before it is saved', () => {
  test('[VER-83] a new pick puts the previous one back in the running', () => {
    expect(statuses(withStatus(card, card[3]!.id, 'picked'))).toEqual([
      'v01 running',
      'v02 running',
      'v03 rejected',
      'v04 picked',
    ])
  })

  test('[VER-84] rejecting or putting back changes only that version', () => {
    expect(statuses(withStatus(card, card[1]!.id, 'rejected'))).toEqual([
      'v01 running',
      'v02 rejected',
      'v03 rejected',
      'v04 running',
    ])
    expect(statuses(withStatus(card, card[2]!.id, 'running'))).toEqual([
      'v01 running',
      'v02 picked',
      'v03 running',
      'v04 running',
    ])
    // The versions given stay as they were.
    expect(card[1]!.status).toBe('picked')
  })

  test('is settled once the file shows every status shown', () => {
    const shown = Object.fromEntries(
      withStatus(card, card[3]!.id, 'picked').map(({ id, status }) => [
        id,
        status,
      ]),
    )
    expect(showsStatuses(card, shown)).toBe(false)
    expect(showsStatuses(withStatus(card, card[3]!.id, 'picked'), shown)).toBe(
      true,
    )
  })
})
