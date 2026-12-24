// Colours for the grid hero's canvases (v09), which can't read a CSS variable or mix two colours themselves.

const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true })

// A CSS colour as red, green and blue, whatever way it was written (a variable included): `element` resolves it,
// then one pixel is painted with it and read back.
function channels(element: HTMLElement, color: string): [number, number, number] {
  if (!probe) return [0, 0, 0]
  const before = element.style.color
  element.style.color = color
  probe.clearRect(0, 0, 1, 1)
  probe.fillStyle = getComputedStyle(element).color
  probe.fillRect(0, 0, 1, 1)
  element.style.color = before
  const [red, green, blue] = probe.getImageData(0, 0, 1, 1).data
  return [red!, green!, blue!]
}

// The gradient between two colours, cut into `count` colours a canvas can paint with.
export function gradientSteps(element: HTMLElement, from: string, to: string, count: number): string[] {
  const a = channels(element, from)
  const b = channels(element, to)
  return Array.from({ length: count }, (_, step) => {
    const at = count > 1 ? step / (count - 1) : 0
    return `rgb(${a.map((value, index) => Math.round(value + (b[index]! - value) * at)).join(' ')})`
  })
}
