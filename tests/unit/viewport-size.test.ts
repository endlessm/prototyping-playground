// Viewport size, tickets 01 and 02: the size a view believes its screen
// has, as the address carries it, the presets, how much a size is shrunk to
// fit, typed sides and where a drag takes the size.
import { describe, expect, test } from 'vitest'
import {
  dragViewport,
  fitScale,
  formatViewport,
  matchPreset,
  parseViewport,
  readViewportSide,
  rotateViewport,
  startViewportDrag,
  VIEWPORT_PRESETS,
  type ViewportDrag,
  type ViewportEdge,
  type ViewportSize,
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

describe('[VP-20] typed sides', () => {
  test('a whole number of pixels is held between 240 and 3840', () => {
    expect(readViewportSide('500')).toBe(500)
    expect(readViewportSide(' 1366 ')).toBe(1366)
    expect(readViewportSide('100')).toBe(240)
    expect(readViewportSide('0')).toBe(240)
    expect(readViewportSide('9999')).toBe(3840)
    expect(readViewportSide('99999999999999999999')).toBe(3840)
  })

  test('[VP-69] a trailing px, in either case, is read too', () => {
    expect(readViewportSide('400px')).toBe(400)
    expect(readViewportSide('400 PX')).toBe(400)
    expect(readViewportSide(' 820Px ')).toBe(820)
    for (const text of ['px', '400 px px', 'px400', '400pt'])
      expect(readViewportSide(text), text).toBeNull()
  })

  test('an empty or unreadable value gives nothing, so the field returns to the current size', () => {
    for (const text of [
      '',
      '  ',
      'abc',
      '50.5',
      '-400',
      '1e3',
      '390x844',
      '4 00',
    ])
      expect(readViewportSide(text), text).toBeNull()
  })
})

// A stage whose room inside the margins is 1000 × 800.
const ROOM = { width: 1000, height: 800 }
const rounded = (drag: ViewportDrag) => ({
  width: Math.round(drag.size.width),
  height: Math.round(drag.size.height),
})
function drag(
  from: ViewportSize,
  edge: ViewportEdge,
  steps: { width?: number; height?: number; elapsed?: number }[],
) {
  let state = startViewportDrag(from, ROOM)
  for (const step of steps)
    state = dragViewport(state, {
      edge,
      room: ROOM,
      reach: { width: step.width ?? 0, height: step.height ?? 0 },
      elapsed: step.elapsed ?? 0.016,
    })
  return state
}

describe('[VP-21] dragging inside the space keeps the edge under the pointer', () => {
  test('a side sets the width shown, the bottom the height, a corner both', () => {
    const from = { width: 390, height: 600 }
    expect(rounded(drag(from, 'right', [{ width: 600 }]))).toEqual({
      width: 600,
      height: 600,
    })
    expect(rounded(drag(from, 'left', [{ width: 480 }]))).toEqual({
      width: 480,
      height: 600,
    })
    expect(rounded(drag(from, 'bottom', [{ height: 700 }]))).toEqual({
      width: 390,
      height: 700,
    })
    expect(
      rounded(drag(from, 'bottomRight', [{ width: 500, height: 450 }])),
    ).toEqual({ width: 500, height: 450 })
    expect(
      rounded(drag(from, 'bottomLeft', [{ width: 720, height: 300 }])),
    ).toEqual({ width: 720, height: 300 })
  })

  test('on a shrunk view, the size grows by the distance divided by the scale', () => {
    // 1600 tall in 800: shown at 50%, so 300 pixels on screen are 600.
    expect(
      rounded(drag({ width: 400, height: 1600 }, 'right', [{ width: 300 }])),
    ).toEqual({ width: 600, height: 1600 })
    // 2000 wide in 1000: shown at 50%.
    expect(
      rounded(drag({ width: 2000, height: 500 }, 'bottom', [{ height: 200 }])),
    ).toEqual({ width: 2000, height: 400 })
  })

  test('a size is held between 240 and 3840', () => {
    expect(
      rounded(drag({ width: 390, height: 600 }, 'bottomRight', [{}])),
    ).toEqual({ width: 240, height: 240 })
  })
})

describe('[VP-22] dragging past the space keeps growing the size', () => {
  test('held past the edge, the size grows with time, faster further out, up to 3840', () => {
    const from = { width: 800, height: 600 }
    const second = drag(from, 'right', [{ width: 1010, elapsed: 1 }])
    const two = drag(from, 'right', [
      { width: 1010, elapsed: 1 },
      { width: 1010, elapsed: 1 },
    ])
    const further = drag(from, 'right', [{ width: 1040, elapsed: 1 }])
    expect(second.size.width).toBeGreaterThan(1000)
    expect(two.size.width).toBeGreaterThan(second.size.width)
    expect(further.size.width).toBeGreaterThan(second.size.width)
    expect(second.size.height).toBe(600)
    expect(
      drag(from, 'right', [{ width: 1040, elapsed: 120 }]).size.width,
    ).toBe(3840)
    expect(drag(from, 'bottom', [{ height: 830, elapsed: 120 }]).size).toEqual({
      width: 800,
      height: 3840,
    })
  })

  test('right at the edge, the size rests', () => {
    const at = drag({ width: 800, height: 600 }, 'right', [
      { width: 1000, elapsed: 5 },
    ])
    expect(rounded(at).width).toBe(1000)
  })

  test('coming back, it eases down to the pointer within a short distance, never jumping', () => {
    const grown = [{ width: 1040, elapsed: 3 }]
    const peak = drag({ width: 800, height: 600 }, 'right', grown).size.width
    expect(peak).toBeGreaterThan(1500)
    const back = (width: number) =>
      drag({ width: 800, height: 600 }, 'right', [...grown, { width }]).size
        .width
    expect(back(999)).toBeGreaterThan(peak * 0.95)
    expect(back(980)).toBeLessThan(back(999))
    expect(back(980)).toBeGreaterThan(980)
    expect(Math.round(back(900))).toBe(900)
  })

  test('a size already larger than the space starts from itself, not from the space', () => {
    const fourK = { width: 3840, height: 2160 }
    expect(drag(fourK, 'right', [{ width: 999 }]).size.width).toBeGreaterThan(
      3700,
    )
    // Past the easing, the edge is under the pointer again: 900 shown at
    // the height's 800 / 2160.
    expect(Math.round(drag(fourK, 'right', [{ width: 900 }]).size.width)).toBe(
      Math.round((900 * 2160) / 800),
    )
  })
})
