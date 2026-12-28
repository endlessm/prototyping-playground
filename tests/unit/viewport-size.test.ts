// Viewport size, ticket 01: the size a view believes its screen has, as the
// address carries it, the presets and how much a size is shrunk to fit.
import { describe, expect, test } from 'vitest'
import {
  fitScale,
  formatViewport,
  matchPreset,
  parseViewport,
  rotateViewport,
  VIEWPORT_PRESETS,
} from '../../src/modules/prototypes/utils/viewportSize'

describe('[VP-01] the address', () => {
  test('reads a width and a height, rotated sizes included', () => {
    expect(parseViewport('390x844')).toEqual({ width: 390, height: 844 })
    expect(parseViewport('844x390')).toEqual({ width: 844, height: 390 })
    expect(parseViewport('240x3840')).toEqual({ width: 240, height: 3840 })
  })

  test('anything unreadable or out of range means Fit to window', () => {
    for (const value of [
      undefined,
      null,
      '',
      'phone',
      '390',
      '390x',
      'x844',
      '390X844',
      '390x844x2',
      ' 390x844',
      '390.5x844',
      '-390x844',
      '239x844',
      '390x3841',
      '0x0',
      '0390x844',
    ])
      expect(parseViewport(value), String(value)).toBeNull()
  })

  test('a repeated parameter counts its first value', () => {
    expect(parseViewport(['1280x800', '390x844'])).toEqual({
      width: 1280,
      height: 800,
    })
    expect(parseViewport([null, '390x844'])).toBeNull()
  })

  test('writes a size back the way it reads it', () => {
    expect(formatViewport({ width: 390, height: 844 })).toBe('390x844')
    expect(
      parseViewport(formatViewport({ width: 3840, height: 2160 })),
    ).toEqual({ width: 3840, height: 2160 })
  })
})

describe('[VP-02] presets', () => {
  test('the seven sizes, smallest first', () => {
    expect(
      VIEWPORT_PRESETS.map(({ id, size }) => [id, size.width, size.height]),
    ).toEqual([
      ['smallPhone', 360, 800],
      ['phone', 390, 844],
      ['tablet', 820, 1180],
      ['laptop', 1280, 800],
      ['desktop', 1920, 1080],
      ['largeDesktop', 2560, 1440],
      ['fourK', 3840, 2160],
    ])
  })

  test('a size matches its preset, rotated or not, and nothing else', () => {
    expect(matchPreset({ width: 390, height: 844 })?.id).toBe('phone')
    expect(matchPreset({ width: 844, height: 390 })?.id).toBe('phone')
    expect(matchPreset({ width: 2160, height: 3840 })?.id).toBe('fourK')
    expect(matchPreset({ width: 391, height: 844 })).toBeUndefined()
    expect(matchPreset(null)).toBeUndefined()
  })

  test('rotating swaps width and height', () => {
    expect(rotateViewport({ width: 390, height: 844 })).toEqual({
      width: 844,
      height: 390,
    })
  })
})

describe('[VP-03] fitting a size to the space', () => {
  test('a size that fits is shown at 100%, never larger', () => {
    expect(
      fitScale({ width: 390, height: 844 }, { width: 1200, height: 900 }),
    ).toBe(1)
    expect(
      fitScale({ width: 240, height: 240 }, { width: 4000, height: 4000 }),
    ).toBe(1)
  })

  test('a larger size shrinks by the side that runs out first', () => {
    expect(
      fitScale({ width: 3840, height: 2160 }, { width: 1920, height: 2160 }),
    ).toBe(0.5)
    expect(
      fitScale({ width: 1000, height: 2000 }, { width: 1000, height: 500 }),
    ).toBe(0.25)
  })

  test('no space yet shows nothing rather than a broken scale', () => {
    expect(fitScale({ width: 390, height: 844 }, { width: 0, height: 0 })).toBe(
      0,
    )
    expect(
      fitScale({ width: 390, height: 844 }, { width: -10, height: 500 }),
    ).toBe(0)
  })
})
