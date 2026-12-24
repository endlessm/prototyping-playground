// The frog from Pixel Stitch's own sample drawing (art/tool-pixel-stitch.webp), read back cell by cell: 41 × 28
// pixels. Letters name a role, so the same drawing takes another palette (a teammate's friend).
//   o outline · b body · l light · m mid · d dark · y belly · Y belly light · s belly shade · S belly dark
//   w eye white · g eye grey · G eye shadow · c cheek · t tongue
export const frog = [
  '...................o.....................',
  '..................olo....................',
  '..........oooooo...olo..oooooo...........',
  '.........oloooolo...o..oloooobo..........',
  '........olowwwgomo....olowwwgomo.........',
  '.......olowwwwgwomo..olowwwwgwomo........',
  '.......obowwwogwomoooobowwwogwomo........',
  '.......obowwoogwomllllbowwoogwomo........',
  '.......oblogggGommlbbbblogggGommo........',
  '........obloooolmbbobobbloooobmo.........',
  '.....o...ommmmmmbbblblbbmmmmmmo....o.....',
  '....olo.olllllbbbbbbbbbbbbbbbbbo..obo....',
  '.....ololllccbbbbbbbbbbbbbbbccbboobo.....',
  '......oollbbbbobbbbbbbbbbbobbbbmo.o......',
  '......ollbbbbbbooooooooooobbbbmmmo.......',
  '......obbbbbbbbbbbottobbbbbbmmmmmo.......',
  '.....oobbbbbbbbbbbboobbbbbmmmmmddoo......',
  '...oolobbbbbbbbboYoYoYoybmmmmmdddoboo....',
  '.oollblobbbbbbYoYYYYYyyyyommddddobbbbo...',
  'oblbbbbobbbbbYYYYYYyyyyyyyodddddobbbbbo..',
  '.obbboblobbbboYYYyyyyyyysssddddobbobbbo..',
  '.obbblbblobbbYYyyyyyyyssssodddobbbbbbbmo.',
  '.ommmmommmobbbyoyyyysssssodddommmommmmomo',
  '..ommmmmmmmoobbmoyoSoSoSdddoommmmmmmmo.o.',
  '...ooddddoo.oooommddddddoooooooddddoo....',
  '.....oooo..obbbbbooooooobbbbbo.oooo......',
  '...........omomomo.....omomomo...........',
  '............o.o.o.......o.o.o............',
]

export const frogWidth = frog[0]!.length
export const frogHeight = frog.length

export type FrogRole = 'o' | 'b' | 'l' | 'm' | 'd' | 'y' | 'Y' | 's' | 'S' | 'w' | 'g' | 'G' | 'c' | 't'
export type FrogPalette = Record<FrogRole, string>

// The sample's colours, moved a little toward the origami papers: calmer greens, the butter belly, the page's ink.
export const greenFrog: FrogPalette = {
  o: '#17181c',
  b: '#7bd043',
  l: '#cbefa6',
  m: '#3b9d4a',
  d: '#1f7f3c',
  y: '#f5c02c',
  Y: '#ffe48a',
  s: '#cf9a1b',
  S: '#8a6410',
  w: '#ffffff',
  g: '#9aa0ad',
  G: '#626777',
  c: '#ff9ec4',
  t: '#d3205f',
}

// The teammate's friend: the same frog in cobalt, like a dart frog.
export const blueFrog: FrogPalette = {
  ...greenFrog,
  b: '#5f8ef0',
  l: '#c3d6ff',
  m: '#2f62d6',
  d: '#1a439f',
}

// The sample's own colours, read back from the screenshot (proof/workshop-tools-sample.py), for a frog that sits
// beside the real Pixel Stitch and must be the same drawing.
export const sampleFrog: FrogPalette = {
  o: '#000000',
  b: '#73ff00',
  l: '#caff98',
  m: '#008609',
  d: '#006407',
  y: '#fff700',
  Y: '#fffb98',
  s: '#828500',
  S: '#616301',
  w: '#ffffff',
  g: '#878787',
  G: '#656565',
  c: '#ff99d9',
  t: '#ff00a2',
}

export interface FrogRow {
  y: number
  parts: { fill: string; d: string }[]
}

// One path per colour per row, in the drawing's own units (one pixel is 1 × 1), so a row can be revealed on its own.
export function frogRows(palette: FrogPalette, rows: string[] = frog): FrogRow[] {
  return rows.map((row, y) => {
    const byFill = new Map<string, string>()
    let x = 0
    while (x < row.length) {
      const ch = row[x]!
      let end = x + 1
      while (end < row.length && row[end] === ch) end++
      if (ch !== '.') {
        const fill = palette[ch as FrogRole]
        byFill.set(fill, `${byFill.get(fill) ?? ''}M${x} ${y}h${end - x}v1h-${end - x}z`)
      }
      x = end
    }
    return { y, parts: [...byFill].map(([fill, d]) => ({ fill, d })) }
  })
}

// The colours a painter would have picked, for the drawing tool's swatches.
export const frogSwatches = (p: FrogPalette) => [p.b, p.m, p.d, p.y, p.c, p.o]

// Two more poses of the same drawing, for versions where the frog travels. Each changes only a few rows.
function pose(changes: Record<number, string>, extra: string[] = []) {
  const rows = frog.map((row, y) => changes[y] ?? row)
  return [...rows.slice(0, rows.length - 2), ...extra, ...rows.slice(rows.length - 2)]
}

// Croaking: cheeks puffed and the mouth wide open, tongue showing.
export const frogCroak = pose({
  13: '......oollcccbobbbbbbbbbbbocccbmo.o......',
  15: '......obbbbbbbbooottttoooobbmmmmmo.......',
  16: '.....oobbbbbbbbbooooooooobbmmmmddoo......',
})

// In the air: the back legs let down under it.
export const frogLeap = pose({}, [
  '...........obbbbbo.....obbbbbo...........',
  '...........ommmmmo.....ommmmmo...........',
])
