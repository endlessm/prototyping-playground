import endstar from '~/assets/images/endstar-bg.webp'
import { domains, type DomainId } from '../_kit/tokens'
import backstitchShot from './art/tool-backstitch.webp'
import godotShot from './art/tool-godot.webp'
import melodyLoomShot from './art/tool-melody-loom.webp'
import nameForgeShot from './art/tool-nameforge.webp'
import patchWorkShopShot from './art/tool-patchworkshop.webp'
import pixelStitchShot from './art/tool-pixel-stitch.webp'
import signpostingShot from './art/tool-signposting.webp'
import skillWeaverShot from './art/tool-skillweaver.webp'
import whisperingWellShot from './art/tool-whispering-well.webp'
import clayCodeChip from './art/clay-code-chip.webp'
import clayGameStall from './art/clay-game-stall.webp'
import clayPalette from './art/clay-palette.webp'
import godotIcon from './art/godot-icon.svg'
import backstitchThumb from './art/thumb-backstitch.webp'
import endstarThumb from './art/thumb-endstar.webp'
import godotThumb from './art/thumb-godot.webp'
import melodyLoomThumb from './art/thumb-melody-loom.webp'
import nameForgeThumb from './art/thumb-nameforge.webp'
import patchWorkShopThumb from './art/thumb-patchworkshop.webp'
import pixelStitchThumb from './art/thumb-pixel-stitch.webp'
import signpostingThumb from './art/thumb-signposting.webp'
import skillWeaverThumb from './art/thumb-skillweaver.webp'
import whisperingWellThumb from './art/thumb-whispering-well.webp'
import backstitchSquare from './art/square-backstitch.webp'
import endstarSquare from './art/square-endstar.webp'
import godotSquare from './art/square-godot.webp'
import melodyLoomSquare from './art/square-melody-loom.webp'
import nameForgeSquare from './art/square-nameforge.webp'
import patchWorkShopSquare from './art/square-patchworkshop.webp'
import pixelStitchSquare from './art/square-pixel-stitch.webp'
import signpostingSquare from './art/square-signposting.webp'
import skillWeaverSquare from './art/square-skillweaver.webp'
import whisperingWellSquare from './art/square-whispering-well.webp'

// The Workshop tools, worded once for every version. What each one makes comes from the system's Programs document
// (Maker tools); Endstar's line comes from its own page. Block Coding is left out: it is no longer in the programs.

export type GroupId = 'pieces' | 'game' | 'together'

export const groups: { id: GroupId; number: number; label: string; line: string; art: string }[] = [
  {
    id: 'pieces',
    number: 1,
    label: 'Make the pieces',
    line: 'Art, sound, stories and names, ready for the game.',
    art: clayPalette,
  },
  {
    id: 'game',
    number: 2,
    label: 'Build the game',
    line: 'Levels, rules and the engine that runs them.',
    art: clayCodeChip,
  },
  {
    id: 'together',
    number: 3,
    label: 'Work together',
    line: 'Build as a team and share what you made.',
    art: clayGameStall,
  },
]

export type ToolId =
  | 'pixel-stitch'
  | 'melody-loom'
  | 'patchworkshop'
  | 'whispering-well'
  | 'nameforge'
  | 'godot'
  | 'baby-godot'
  | 'signposting'
  | 'skillweaver'
  | 'backstitch'
  | 'endstar'

export interface Tool {
  id: ToolId
  name: string
  group: GroupId
  // A word or two for what it is for, as a small label.
  tag: string
  // What a learner makes with it.
  makes: string
  // The files it gives back, when its source names them.
  exports?: string
  // Where it runs.
  runs: string
  icon: string
  // An image mark instead of an icon (Godot's own logo).
  mark?: string
  domain: DomainId
  // A picture of the real tool, taken from its page, and the part of it worth showing in a small crop.
  shot?: string
  focus?: string
  // The web address it lives at, opened in a new tab. Baby Godot has none.
  url?: string
  soon?: boolean
}

export const tools: Tool[] = [
  {
    id: 'pixel-stitch',
    name: 'Pixel Stitch',
    group: 'pieces',
    tag: 'Pixel art',
    makes: 'Pixel art, from one sprite to a whole animation',
    exports: 'PNG, sprite sheet or GIF',
    runs: 'In the browser',
    icon: 'i-lucide-grid-3x3',
    domain: 'art',
    shot: pixelStitchShot,
    focus: '18% 62%',
    url: 'https://endlessm.github.io/threadbare-pixelstitch/',
  },
  {
    id: 'melody-loom',
    name: 'Melody Loom',
    group: 'pieces',
    tag: 'Sound',
    makes: 'Sound effects and looping melodies',
    exports: 'WAV',
    runs: 'In the browser',
    icon: 'i-lucide-audio-waveform',
    domain: 'art',
    shot: melodyLoomShot,
    focus: '20% 42%',
    url: 'https://endlessm.github.io/threadbare-melodyloom/',
  },
  {
    id: 'patchworkshop',
    name: 'PatchWorkShop',
    group: 'pieces',
    tag: 'Houses',
    makes: 'Houses and scenes built from ready-made parts',
    exports: 'Game-ready PNG',
    runs: 'In the browser',
    icon: 'i-lucide-house',
    domain: 'art',
    shot: patchWorkShopShot,
    focus: '62% 30%',
    url: 'https://endlessm.github.io/threadbare-patchworkshop/',
  },
  {
    id: 'whispering-well',
    name: 'Whispering Well',
    group: 'pieces',
    tag: 'Story',
    makes: 'Story starters: who, what, when and where',
    runs: 'In the browser',
    icon: 'i-lucide-scroll-text',
    domain: 'game-design',
    shot: whisperingWellShot,
    focus: '50% 28%',
    url: 'https://endlessm.github.io/threadbare-whisperingwell/',
  },
  {
    id: 'nameforge',
    name: 'NameForge',
    group: 'pieces',
    tag: 'Names',
    makes: 'Names for characters in the Threadbare world',
    runs: 'In the browser',
    icon: 'i-lucide-signature',
    domain: 'game-design',
    shot: nameForgeShot,
    focus: '50% 58%',
    url: 'https://endlessm.github.io/threadbare-nameforge/',
  },
  {
    id: 'godot',
    name: 'Godot',
    group: 'game',
    tag: 'Game engine',
    makes: 'Levels and whole StoryQuests (Threadbare’s short story games), in the engine Threadbare is built in',
    runs: 'In the browser, or installed',
    icon: 'i-lucide-gamepad-2',
    mark: godotIcon,
    domain: 'engineering',
    shot: godotShot,
    focus: '50% 30%',
    url: 'https://editor.godotengine.org/releases/latest/',
  },
  {
    id: 'baby-godot',
    name: 'Baby Godot',
    group: 'game',
    tag: 'First engine',
    makes: 'A gentle first step into Godot',
    runs: 'Coming soon',
    icon: 'i-lucide-gamepad-2',
    mark: godotIcon,
    domain: 'engineering',
    soon: true,
  },
  {
    id: 'signposting',
    name: 'Signposting',
    group: 'game',
    tag: 'Level design',
    makes: 'A level map that leads the player, with a note for each choice',
    exports: 'PDF or picture',
    runs: 'In the browser',
    icon: 'i-lucide-signpost',
    domain: 'game-design',
    shot: signpostingShot,
    focus: '48% 50%',
    url: 'https://endlessm.github.io/threadbare-signposting/',
  },
  {
    id: 'skillweaver',
    name: 'SkillWeaver',
    group: 'game',
    tag: 'Progression',
    makes: 'Skill trees for how a player grows',
    runs: 'In the browser',
    icon: 'i-lucide-network',
    domain: 'game-design',
    shot: skillWeaverShot,
    focus: '30% 72%',
    url: 'https://endlessm.github.io/threadbare-skillweaver/',
  },
  {
    id: 'backstitch',
    name: 'Backstitch',
    group: 'together',
    tag: 'Teamwork',
    makes: 'One shared Godot project: changes sync and merge as the team builds',
    runs: 'Inside Godot',
    icon: 'i-lucide-users',
    domain: 'management-production',
    shot: backstitchShot,
    focus: '50% 62%',
    url: 'https://backstitch.dev/',
  },
  {
    id: 'endstar',
    name: 'Endstar',
    group: 'together',
    tag: 'Worlds',
    makes: 'Games built as worlds, with friends, in real time',
    runs: 'Installed on Windows or macOS',
    icon: 'i-lucide-earth',
    domain: 'go-to-market',
    shot: endstar,
    focus: '50% 50%',
    url: 'https://endlessstudios.com/endstar',
  },
]

// The same pictures cropped to the tool's most telling part, for small tiles.
export const thumbs: Record<ToolId, string | undefined> = {
  'pixel-stitch': pixelStitchThumb,
  'melody-loom': melodyLoomThumb,
  patchworkshop: patchWorkShopThumb,
  'whispering-well': whisperingWellThumb,
  nameforge: nameForgeThumb,
  godot: godotThumb,
  'baby-godot': undefined,
  signposting: signpostingThumb,
  skillweaver: skillWeaverThumb,
  backstitch: backstitchThumb,
  endstar: endstarThumb,
}

// The phone's own square crops, so a small square tile never slices the thing in its picture.
export const squares: Record<ToolId, string | undefined> = {
  'pixel-stitch': pixelStitchSquare,
  'melody-loom': melodyLoomSquare,
  patchworkshop: patchWorkShopSquare,
  'whispering-well': whisperingWellSquare,
  nameforge: nameForgeSquare,
  godot: godotSquare,
  'baby-godot': undefined,
  signposting: signpostingSquare,
  skillweaver: skillWeaverSquare,
  backstitch: backstitchSquare,
  endstar: endstarSquare,
}

// Pictures that set a part of the tool on its own background colour. A tile of another shape shows the whole
// picture and fills the rest with that colour, so nothing in it is ever cut.
export const grounds: Partial<Record<ToolId, string>> = {
  'melody-loom': '#e8f5f7',
  nameforge: '#fff8ea',
  godot: '#262626',
  skillweaver: '#140f19',
  backstitch: '#1d161e',
}

export const toolById = (id: ToolId) => tools.find((tool) => tool.id === id)!

export const toolsIn = (group: GroupId) => tools.filter((tool) => tool.group === group)

// A tool's colours: the domain of the workshop that uses it.
export const toolColor = (tool: Tool) => domains[tool.domain]

// The Our tools page, which lists every tool.
export const allToolsUrl = 'https://access.endlessstudios.com/tools'
