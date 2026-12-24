// The geometry of one sheet folding over from its top-right corner along a 45° line, for v06's board.
// A place W wide and H high folds `f` px in: the fold line joins (W - f, 0) and (W, f). What hasn't folded yet stays
// where it lies; the folded part is turned over onto it, mirrored across the fold line. As `f` grows to W + H the
// whole sheet has turned away and what lay under it shows.
type Point = [number, number]

// Keeps the part of a polygon where `side` is zero or more (one pass of Sutherland–Hodgman).
const cut = (polygon: Point[], side: (p: Point) => number): Point[] => {
  const out: Point[] = []
  polygon.forEach((a, i) => {
    const b = polygon[(i + 1) % polygon.length]!
    const sa = side(a)
    const sb = side(b)
    if (sa >= 0) out.push(a)
    if ((sa >= 0) !== (sb >= 0)) {
      const t = sa / (sa - sb)
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])
    }
  })
  return out
}

const css = (polygon: Point[]) =>
  polygon.length < 3
    ? 'polygon(0 0, 0 0, 0 0)'
    : `polygon(${polygon.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(', ')})`

export function fold(width: number, height: number, f: number) {
  const sheet: Point[] = [
    [0, 0],
    [width, 0],
    [width, height],
    [0, height],
  ]
  // Positive on the side that hasn't folded yet.
  const side = ([x, y]: Point) => width - x + y - f
  const rest = cut(sheet, side)
  const folded = cut(sheet, (p) => -side(p))
  const c = width - f
  // Mirrored across the fold line x - y = W - f.
  const flap = folded.map(([x, y]): Point => [y + c, x - c])
  return { rest: css(rest), flap: css(flap) }
}
