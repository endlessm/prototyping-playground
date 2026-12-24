// Footer v03's horizon, in the art's own pixels: x from the horizon's centre, every piece standing on the band's
// top edge. Far pieces are pale and stand behind; near pieces are drawn in greens whose darkest step is the band's
// own colour, so their outlines run into the band and picture and band read as one shape. Near pieces never overlap.
// The art is Threadbare's (github.com/endlessm/threadbare, CC BY-SA 4.0), copied from Home/_closing-cta/art and
// redrawn in greens by .scratch/marketing-home/notes/proof/14/silhouettes.py.
import barley from './art/barley-near.png'
import bunny from './art/bunny-near.png'
import bushGreen from './art/bush-green-near.png'
import bushYellow from './art/bush-yellow-far.png'
import carrot from './art/carrot-near.png'
import elder from './art/elder-near.png'
import houseBlue from './art/house-blue-near.png'
import housePurple from './art/house-purple-far.png'
import houseRed from './art/house-red-near.png'
import houseYellow from './art/house-yellow-far.png'
import musician from './art/musician-near.png'
import sheep from './art/sheep-white-near.png'
import storyvore from './art/storyvore-near.png'
import tree from './art/tree-green-far.png'
import woolBlue from './art/wool-blue-far.png'
import woolYellow from './art/wool-yellow-near.png'

// The colours silhouettes.py paints: the band (the near ramp's darkest step) and the far ramp's darkest step.
export const tones = { near: '#166534', far: '#9ccfab' } as const

export interface Shape {
  src: string
  w: number
  h: number
  frames: number
  // The piece's centre, from its left edge.
  cx: number
}

export interface Placed {
  shape: Shape
  x: number
  fps?: number
  phase?: number
  flip?: boolean
}

const shape = (src: string, w: number, h: number, frames = 1, cx = Math.round(w / 2)): Shape => ({
  src,
  w,
  h,
  frames,
  cx,
})

const art = {
  tree: shape(tree, 151, 182, 6, 74),
  woolBlue: shape(woolBlue, 125, 151),
  housePurple: shape(housePurple, 127, 126),
  houseYellow: shape(houseYellow, 126, 127),
  bushYellow: shape(bushYellow, 42, 35, 4),
  houseRed: shape(houseRed, 127, 126),
  houseBlue: shape(houseBlue, 128, 124),
  woolYellow: shape(woolYellow, 125, 152),
  elder: shape(elder, 117, 130),
  musician: shape(musician, 94, 108),
  storyvore: shape(storyvore, 78, 78),
  sheep: shape(sheep, 55, 48, 23, 27),
  bunny: shape(bunny, 39, 46, 14, 19),
  bushGreen: shape(bushGreen, 63, 55, 4),
  barley: shape(barley, 32, 47, 4, 9),
  carrot: shape(carrot, 46, 55, 4),
}

// How tall the horizon is: the tallest piece.
export const horizonHeight = 182

// Behind: a row of quilted trees with a few houses between them.
export const far: Placed[] = [
  { shape: art.tree, x: -1000, phase: 0.3 },
  { shape: art.houseYellow, x: -860 },
  { shape: art.tree, x: -720, phase: 0.8 },
  { shape: art.tree, x: -470, phase: 0.1 },
  { shape: art.houseYellow, x: -250 },
  { shape: art.tree, x: -150, phase: 0.6 },
  { shape: art.woolBlue, x: -10 },
  { shape: art.tree, x: 170, phase: 0.4 },
  { shape: art.housePurple, x: 250 },
  { shape: art.tree, x: 480, phase: 0.9 },
  { shape: art.bushYellow, x: 580, phase: 0.2 },
  { shape: art.tree, x: 700, phase: 0.5 },
  { shape: art.housePurple, x: 880 },
  { shape: art.tree, x: 1020, phase: 0.7 },
]

// In front: houses, the villagers and their animals, with room between every piece.
// One screen pixel per art pixel at every width: the section shows x ±195 on a 390 phone, ±608 at 1216 and ±720 at
// 1440. People sit wholly inside or wholly outside each; houses may be cut by the edge as a frame.
export const near: Placed[] = [
  { shape: art.houseRed, x: -1080 },
  { shape: art.bushGreen, x: -930, phase: 0.4 },
  { shape: art.woolYellow, x: -800 },
  { shape: art.carrot, x: -690, fps: 4, phase: 0.2 },
  { shape: art.houseBlue, x: -580 },
  { shape: art.bushGreen, x: -460, phase: 0.1 },
  { shape: art.houseRed, x: -360 },
  { shape: art.storyvore, x: -250 },
  { shape: art.elder, x: -120 },
  { shape: art.sheep, x: -10, fps: 8, phase: 0.6 },
  { shape: art.musician, x: 100, flip: true },
  { shape: art.barley, x: 170, fps: 4, phase: 0.3 },
  { shape: art.bunny, x: 250, fps: 8, phase: 0.2 },
  { shape: art.houseBlue, x: 380 },
  { shape: art.carrot, x: 490, fps: 4, phase: 0.5 },
  { shape: art.woolYellow, x: 600 },
  { shape: art.bushGreen, x: 760, phase: 0.7 },
  { shape: art.houseRed, x: 862 },
  { shape: art.sheep, x: 960, fps: 8, phase: 1.4, flip: true },
  { shape: art.houseBlue, x: 1080 },
]
