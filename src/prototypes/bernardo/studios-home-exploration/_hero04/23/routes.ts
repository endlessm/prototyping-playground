export const spans = [
  { label: 'Bridge', charge: 0, verb: 'Crossed on a bridge' },
  { label: 'Spring pad', charge: 1, verb: 'Vaulted on a spring pad' },
] as const
export const doors = [
  { label: 'Find a key', charge: 0, verb: 'picked up a key' },
  { label: 'Power the gate', charge: 1, verb: 'powered the gate' },
] as const
type Point = readonly [number, number]
export const tileX = (i: number, j: number) => 470 + (i - j) * 67
export const tileY = (i: number, j: number) => 174 + (i + j) * 37
const start = [3, 4] as const
const finish = [0, 0] as const
const gapA: Point[] = [
  [3, 3],
  [3, 2],
  [2, 2],
]
const gapB: Point[] = [
  [3, 3],
  [2, 2],
]
const keyA: Point[] = [
  [1, 2],
  [1, 1],
  [0, 1],
]
const keyB: Point[] = [
  [2, 1],
  [1, 1],
  [0, 1],
]
export function path(span: number, door: number, pass: boolean): Point[] {
  return [
    start,
    ...(span === 0 ? gapA : gapB),
    ...(door === 0 ? keyA : keyB),
    ...(pass ? [finish] : []),
  ]
}
