// The pond the frog lives in, on the same pixel grid as the frog: shapes are built from whole pixels, so the scene
// and the character read as one piece of pixel art. Units are the drawing's pixels.

// A lily pad seen from the side: a flat pixel ellipse, its top rows lighter where the light falls, and its
// shadow on the water as one darker row under it.
export function lilyPad(cx: number, cy: number, rx: number, ry: number) {
  let leaf = ''
  let edge = ''
  const top = Math.round(cy - ry)
  const bottom = Math.round(cy + ry)
  for (let y = top; y < bottom; y++) {
    const t = (y + 0.5 - cy) / ry
    const half = Math.round(rx * Math.sqrt(Math.max(0, 1 - t * t)))
    if (half <= 0) continue
    const line = `M${Math.round(cx - half)} ${y}h${half * 2}v1h-${half * 2}z`
    if (y < top + 2) edge += line
    else leaf += line
  }
  const sw = Math.round(rx * 1.6)
  const shadow = `M${Math.round(cx - sw / 2)} ${bottom}h${sw}v1h-${sw}z`
  return { leaf, edge, shadow }
}

// A checkerboard of 2 × 2 cells, the drawing tool's empty canvas.
export function checker(x: number, y: number, w: number, h: number, size = 2) {
  let d = ''
  for (let j = 0; j < h / size; j++) {
    for (let i = 0; i < w / size; i++) {
      if ((i + j) % 2 === 0) d += `M${x + i * size} ${y + j * size}h${size}v${size}h-${size}z`
    }
  }
  return d
}

// A cattail: a stalk, a soft seed head with rounded pixel ends and a thin tip, and one leaf leaning out.
export function reed(x: number, base: number, height: number, lean: 1 | -1 = 1) {
  const top = base - height
  const leafX = lean === 1 ? x + 1 : x - 1
  return {
    stalk: `M${x} ${top - 2}h1v${height + 2}h-1z` + `M${leafX} ${base - 5}h1v3h-1z` + `M${leafX + lean} ${base - 8}h1v3h-1z`,
    head: `M${x} ${top}h1v1h-1z` + `M${x - 1} ${top + 1}h3v5h-3z` + `M${x} ${top + 6}h1v1h-1z`,
  }
}

// A sound wave as pixel bars around a centre line: two bursts, "rib" and "bit".
export const croakBars = [1, 3, 6, 9, 6, 3, 1, 0, 2, 5, 9, 12, 9, 5, 2, 1]

// A plain arrow pointer, drawn with the frog's letters (o outline, b fill), for a person's cursor.
export const pointer = [
  'o........',
  'oo.......',
  'obo......',
  'obbo.....',
  'obbbo....',
  'obbbbo...',
  'obbbbbo..',
  'obbbbbbo.',
  'obbbbbbbo',
  'obbbbbooo',
  'obboobo..',
  'obo.obbo.',
  'oo..obbo.',
  '.....oo..',
]

export const pond = {
  sky: '#ecf9f9',
  chalk: '#f5f5f3',
  water: '#a3dfe2',
  deep: '#86d2d7',
  ripple: '#e7f8f8',
  leaf: '#2e8a4a',
  leafEdge: '#5cb06c',
  stalk: '#145a29',
  head: '#8f3600',
  wave: '#6a32b0',
  // Godot's own blue, for its selection handles.
  godot: '#478cbf',
  cursor: '#d3205f',
}
