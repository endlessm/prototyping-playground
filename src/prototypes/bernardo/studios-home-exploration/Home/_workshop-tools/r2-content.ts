import { allToolsUrl, toolById, type ToolId } from './tools'

// Words shared by the second look's versions of this section.
export const title = 'Streamline across Workshop Tools'
export const lede = 'Follow one frog from a blank grid to a game your team shares.'
export const primary = 'Create free account'
export const seeAll = { label: 'See all tools', href: allToolsUrl }

export type PassId = 'draw' | 'sound' | 'scene' | 'play' | 'share'

export interface Pass {
  id: PassId
  // The verb that chooses it.
  word: string
  tool: ToolId
  // What the visitor does with the frog in this tool.
  line: string
  // The tool's own link, named for what it opens.
  open: string
  // Where it runs, in a few words.
  runs: string
}

export const passes: Pass[] = [
  {
    id: 'draw',
    word: 'Draw',
    tool: 'pixel-stitch',
    line: 'Draw the frog one pixel at a time, then save it as a PNG, a sprite sheet or a GIF.',
    open: 'Open Pixel Stitch',
    runs: 'In your browser',
  },
  {
    id: 'sound',
    word: 'Sound',
    tool: 'melody-loom',
    line: 'Give it a croak and a little tune, then save them as WAV files for the game.',
    open: 'Open Melody Loom',
    runs: 'In your browser',
  },
  {
    id: 'scene',
    word: 'Place',
    tool: 'patchworkshop',
    line: 'Build a place for it from ready-made parts, saved as pictures the game can use.',
    open: 'Open PatchWorkShop',
    runs: 'In your browser',
  },
  {
    id: 'play',
    word: 'Play',
    tool: 'godot',
    line: 'Bring everything into Godot, a free game engine, and make the frog hop.',
    open: 'Open the Godot editor',
    runs: 'In your browser, or installed',
  },
  {
    id: 'share',
    word: 'Share',
    tool: 'backstitch',
    line: 'You drew the green frog. Your teammate added the blue one in the same Godot project.',
    open: 'Learn about Backstitch',
    runs: '',
  },
]

export const passById = (id: PassId) => passes.find((p) => p.id === id)!

// The tools the frog's story doesn't use, for one quiet line of links. Baby Godot has no link yet.
export const otherTools = (['whispering-well', 'nameforge', 'signposting', 'skillweaver', 'endstar', 'baby-godot'] as ToolId[]).map(
  toolById,
)
