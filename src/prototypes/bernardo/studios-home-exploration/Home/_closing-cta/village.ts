// Threadbare's village for Closing CTA v01, in the art's own pixels. x is measured from the world's centre, y is
// where a piece stands (its feet), from the world's top. Pieces lower on the screen are drawn in front.
import barley from './art/barley.png'
import bunny from './art/bunny.png'
import bushGreen from './art/bush-green.png'
import bushPurple from './art/bush-purple.png'
import bushYellow from './art/bush-yellow.png'
import carrot from './art/carrot.png'
import elder from './art/elder.png'
import flower from './art/flower.png'
import houseBlue from './art/house-blue.png'
import houseGreen from './art/house-green.png'
import housePurple from './art/house-purple.png'
import houseRed from './art/house-red.png'
import houseYellow from './art/house-yellow.png'
import musician from './art/musician.png'
import radish from './art/radish.png'
import sheepPink from './art/sheep-pink.png'
import sheepWhite from './art/sheep-white.png'
import storyvore from './art/storyvore.png'
import tomato from './art/tomato.png'
import treeBlue from './art/tree-blue.png'
import treeGreen from './art/tree-green.png'
import treePurple from './art/tree-purple.png'
import treeRed from './art/tree-red.png'
import treeYellow from './art/tree-yellow.png'
import woolBlue from './art/wool-blue.png'
import woolYellow from './art/wool-yellow.png'
export { default as plotArt } from './art/plot.png'
export { default as grassFill } from './art/grass-fill.png'
export { default as grassEdge } from './art/grass-edge.png'

// A picture's size in art pixels, its number of frames side by side, and where it stands (cx, foot).
export interface Art {
  src: string
  w: number
  h: number
  frames: number
  cx: number
  foot: number
}

export interface Sprite {
  art: Art
  x: number
  y: number
  // Frames per second for a sheet, and how far into its loop it starts, so neighbours don't move in step.
  fps?: number
  phase?: number
  flip?: boolean
  z?: number
  class?: string
}

const art = (src: string, w: number, h: number, frames = 1, cx = Math.round(w / 2), foot = h): Art => ({
  src,
  w,
  h,
  frames,
  cx,
  foot,
})

const house = {
  red: art(houseRed, 127, 131),
  blue: art(houseBlue, 128, 129),
  yellow: art(houseYellow, 126, 131),
  green: art(houseGreen, 128, 129),
  purple: art(housePurple, 127, 131),
  woolBlue: art(woolBlue, 125, 154),
  woolYellow: art(woolYellow, 125, 154),
}

const tree = {
  green: art(treeGreen, 151, 186, 6, 74),
  red: art(treeRed, 151, 186, 6, 74),
  purple: art(treePurple, 151, 186, 6, 74),
  yellow: art(treeYellow, 151, 186, 6, 74),
  blue: art(treeBlue, 151, 186, 6, 74),
}

const piece = {
  bushGreen: art(bushGreen, 63, 57, 4),
  bushYellow: art(bushYellow, 42, 38, 4),
  bushPurple: art(bushPurple, 42, 38, 4),
  carrot: art(carrot, 46, 57, 4),
  tomato: art(tomato, 44, 49, 4),
  barley: art(barley, 32, 47, 4, 9),
  radish: art(radish, 47, 58, 4, 26),
  sheepWhite: art(sheepWhite, 55, 50, 23, 27),
  sheepPink: art(sheepPink, 55, 50, 23, 27),
  bunny: art(bunny, 39, 48, 14, 19),
  flower: art(flower, 32, 34),
  elder: art(elder, 117, 133),
  musician: art(musician, 94, 113),
  storyvore: art(storyvore, 78, 83),
}

// The empty plot: 128 by 128 art pixels of Threadbare's stitched dirt, a gap in the row of houses at x = 0.
export const plot = { w: 128, h: 128, x: 0, y: 166 }

// The house that appears on the plot while Start Today is pointed at or focused.
export const ghost: Sprite = { art: house.green, x: 0, y: 150, z: 167 }

// The musician walks over from the right and stops beside the plot, looking at it.
export const walker: Sprite = { art: piece.musician, x: 126, y: 280, flip: true }
export const walkFrom = 190

// Where the meadow's stitched edge runs, and how tall the world is.
export const meadowTop = 22
export const worldHeight = 300
// Art above the world's top (the crowns of the back row's trees) needs this much room.
export const worldOverhang = 44

// Every piece has ground of its own. The section shows x ±360 at 1440 and ±304 at 1216 (2 screen pixels per art
// pixel), ±195 on a 390 phone (1 to 1): people sit wholly inside or wholly outside each of those; houses and trees
// may be cut by the edge as a frame.
export const scene: Sprite[] = [
  // Back row: houses and trees along the meadow's far edge, with a wide gap in the middle for the plot.
  { art: house.blue, x: -172, y: 150 },
  { art: house.purple, x: 172, y: 150 },
  // The trees stand whole inside ±360 (1440 wide), just behind their neighbours' houses.
  { art: tree.yellow, x: -280, y: 140, phase: 0.9 },
  { art: tree.red, x: 280, y: 140, phase: 0.6 },
  { art: house.woolBlue, x: -440, y: 150 },
  { art: house.woolYellow, x: 440, y: 150 },
  { art: tree.purple, x: -575, y: 140, phase: 0.4 },
  { art: tree.green, x: 575, y: 140, phase: 0.2 },
  { art: house.yellow, x: -700, y: 150 },
  { art: house.red, x: 700, y: 150 },

  // Neighbours' gardens, in rows just in front of the houses.
  { art: piece.carrot, x: -268, y: 206, fps: 4, phase: 0.2 },
  { art: piece.radish, x: -222, y: 206, fps: 4, phase: 0.4 },
  { art: piece.tomato, x: 222, y: 206, fps: 4, phase: 0.5 },
  { art: piece.tomato, x: 268, y: 206, fps: 4, phase: 0.1 },
  { art: piece.bushGreen, x: -400, y: 196, phase: 0.3 },
  { art: piece.bushYellow, x: 400, y: 192, phase: 0.5 },

  // Two flowers at the edge of the plot's clearing.
  { art: piece.flower, x: -44, y: 252 },
  { art: piece.flower, x: 52, y: 240 },

  // The villagers. The elder faces the plot from the left.
  { art: piece.elder, x: -128, y: 284 },
  { art: piece.storyvore, x: -258, y: 290 },
  { art: piece.sheepWhite, x: 250, y: 270, fps: 8, phase: 0.6 },
  { art: piece.bunny, x: -470, y: 262, fps: 8, phase: 0.3 },
  { art: piece.sheepPink, x: 520, y: 268, fps: 8, phase: 1.9, flip: true },
  { art: piece.flower, x: -620, y: 250 },
  { art: piece.flower, x: 630, y: 256 },
]
