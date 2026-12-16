// Galleries of things makers made (Joana, 15 Dec 2026: "show galleries of maker things, to inspire people to make
// their own"). From the Figma board "Workshop Platform Core: what comes after learning": the game page as the
// contribution hub (play, see who made what, explore assets), the shared library with Library, Curated and Canon
// badges, the shared village of houses, and a gallery where others play, react and comment.
// Pictures: single frames cropped from Threadbare's real sprites and tiles (endlessm/threadbare on GitHub, open
// source, fetched 15 Dec 2026) and the prototype's community game covers. Makers, counts and badges are made up.
import bridge from './art/community/bridge.png'
import c1 from './art/c1.jpg'
import c10 from './art/c10.jpg'
import c11 from './art/c11.jpg'
import c12 from './art/c12.jpg'
import c13 from './art/c13.jpg'
import c3 from './art/c3.jpg'
import cat from './art/community/cat.png'
import cliffTiles from './art/community/cliff-tiles.png'
import elder from './art/community/elder.png'
import esMechanics from './art/brand/endstar-mechanics.png'
import esPlay from './art/brand/endstar-play.png'
import esWorld from './art/brand/endstar-world.png'
import fence from './art/community/fence.png'
import grassTiles from './art/community/grass-tiles.png'
import guard from './art/community/guard.png'
import monk from './art/community/monk.png'
import musician from './art/community/musician.png'
import player from './art/community/player.png'
import rock from './art/community/rock.png'
import storyvore from './art/community/storyvore.png'
import thrower from './art/community/thrower.png'
import wonderwing from './art/community/wonderwing.png'
import { GAMES } from './data'

export type AssetKind = 'Character' | 'Enemy' | 'Tiles' | 'Prop' | 'Sound' | 'Story'
/** Library: submitted and usable. Curated: picked by the team, with community XP. Canon: in the shipped game. */
export type AssetStatus = 'Library' | 'Curated' | 'Canon'
export type Asset = {
  id: string
  title: string
  kind: AssetKind
  tool: string
  by: string
  art?: string
  /** For sounds: a short line; for stories: the first line of the dialogue. */
  line?: string
  tint: string
  status: AssetStatus
  reactions: number
  uses: number
}

export const ASSET_KINDS: AssetKind[] = ['Character', 'Enemy', 'Tiles', 'Prop', 'Sound', 'Story']

/** Status badge colours: Canon is the top (primary), Curated is secondary, Library stays neutral. */
export const STATUS_COLOR: Record<AssetStatus, 'primary' | 'secondary' | 'neutral'> = { Canon: 'primary', Curated: 'secondary', Library: 'neutral' }

export const ASSETS: Asset[] = [
  { id: 'musician', title: 'The village musician', kind: 'Character', tool: 'Pixel Stitch', by: 'luna_builds', art: musician, tint: 'bg-amber-50', status: 'Canon', reactions: 48, uses: 12 },
  { id: 'storyvore', title: 'Blue storyvore', kind: 'Enemy', tool: 'Pixel Stitch', by: 'mateo.k', art: storyvore, tint: 'bg-sky-50', status: 'Curated', reactions: 31, uses: 9 },
  { id: 'meadow', title: 'Meadow and sand tiles', kind: 'Tiles', tool: 'Patch Workshop', by: 'Rosmery', art: grassTiles, tint: 'bg-lime-50', status: 'Canon', reactions: 27, uses: 34 },
  { id: 'theme', title: 'Mill theme, calm loop', kind: 'Sound', tool: 'Melody Loom', by: 'indie7', line: '0:42 · loop', tint: 'bg-violet-50', status: 'Curated', reactions: 22, uses: 15 },
  { id: 'cat', title: 'Mill cat, idle', kind: 'Character', tool: 'Pixel Stitch', by: 'BrightFox482', art: cat, tint: 'bg-orange-50', status: 'Library', reactions: 64, uses: 7 },
  { id: 'elder', title: 'Elder of the loom', kind: 'Character', tool: 'Pixel Stitch', by: 'pip_makes', art: elder, tint: 'bg-rose-50', status: 'Library', reactions: 18, uses: 3 },
  { id: 'well', title: 'What the well remembers', kind: 'Story', tool: 'Whispering Well', by: 'Rosmery', line: '“You came back. The thread said you would.”', tint: 'bg-cyan-50', status: 'Curated', reactions: 25, uses: 4 },
  { id: 'bridge', title: 'Rope bridge set', kind: 'Prop', tool: 'Builder’s Bench', by: 'CalmComet57', art: bridge, tint: 'bg-emerald-50', status: 'Library', reactions: 12, uses: 11 },
  { id: 'guard', title: 'Night guard', kind: 'Enemy', tool: 'Pixel Stitch', by: 'arizagadd', art: guard, tint: 'bg-indigo-50', status: 'Library', reactions: 15, uses: 5 },
  { id: 'monk', title: 'Wandering monk', kind: 'Character', tool: 'Patches', by: 'MossyLark310', art: monk, tint: 'bg-yellow-50', status: 'Library', reactions: 9, uses: 2 },
  { id: 'baa', title: 'Sheep, very annoyed', kind: 'Sound', tool: 'Melody Loom', by: 'SwiftOtter26', line: '0:02 · one shot', tint: 'bg-pink-50', status: 'Library', reactions: 41, uses: 22 },
  { id: 'cliffs', title: 'Cliff edge tiles', kind: 'Tiles', tool: 'Patch Workshop', by: 'luna_builds', art: cliffTiles, tint: 'bg-stone-100', status: 'Curated', reactions: 14, uses: 19 },
  { id: 'thrower', title: 'Pebble thrower', kind: 'Enemy', tool: 'Pixel Stitch', by: 'Rosmery', art: thrower, tint: 'bg-red-50', status: 'Library', reactions: 11, uses: 1 },
  { id: 'wonderwing', title: 'Wonderwing on a flower', kind: 'Prop', tool: 'Pixel Stitch', by: 'pip_makes', art: wonderwing, tint: 'bg-fuchsia-50', status: 'Curated', reactions: 29, uses: 8 },
  { id: 'rock', title: 'Breakable rock', kind: 'Prop', tool: 'Builder’s Bench', by: 'mateo.k', art: rock, tint: 'bg-slate-100', status: 'Library', reactions: 6, uses: 13 },
  { id: 'fence', title: 'Village fence', kind: 'Prop', tool: 'Builder’s Bench', by: 'indie7', art: fence, tint: 'bg-amber-50', status: 'Library', reactions: 8, uses: 16 },
  { id: 'hero', title: 'Weaver, new idle', kind: 'Character', tool: 'Pixel Stitch', by: 'Ms. Cho’s class', art: player, tint: 'bg-teal-50', status: 'Library', reactions: 19, uses: 0 },
]

/** Games makers built with the Workshop's tools: mini games from Scene Stitcher, Godot mods, team StoryQuests in
 *  Backstitch, jam entries. Covers are the prototype's community game art. */
export type MadeGame = { id: string; title: string; by: string; art: string; made: string; tag: string; plays: number; reactions: number; pixel?: boolean }
const covers = Object.fromEntries(GAMES.map((g) => [g.id, g]))
export const MADE_GAMES: MadeGame[] = [
  { id: 'lantern', title: 'Lantern Keeper', by: 'pip_makes', art: covers.lantern!.art, made: 'Backstitch', tag: 'StoryQuest', plays: 1240, reactions: 88 },
  { id: 'night', title: 'Night Market', by: 'Rosmery', art: covers.night!.art, made: 'Scene Stitcher', tag: 'Lore Jam winner', plays: 3105, reactions: 212 },
  { id: 'moth', title: 'Moth Run', by: 'arizagadd', art: covers.moth!.art, made: 'Godot', tag: 'Mod', plays: 860, reactions: 57 },
  { id: 'loom', title: 'Loom & Larks', by: 'Ms. Cho’s class', art: covers.loom!.art, made: 'Backstitch', tag: 'Class game', plays: 412, reactions: 39 },
  { id: 'tide', title: 'Low Tide', by: 'indie7', art: covers.tide!.art, made: 'Scene Stitcher', tag: 'Mini game', plays: 655, reactions: 44 },
  { id: 'kites', title: 'Kite Fight', by: 'BrightFox482', art: covers.kites!.art, made: 'Godot', tag: 'Jam entry', plays: 990, reactions: 73 },
]

/** The shared village (board: "Shared village: sees others' houses"): houses players built in Patch Workshop. */
export const VILLAGE = { built: 1284, thisWeek: 96 }

/** This month's make challenge, pulled from the game (board: "In-game prompt: build a house for the village"). */
export const CHALLENGE = { title: 'Build a house for the village', line: 'Design a house in Patch Workshop. The best ones move into Threadbare’s village.', ends: 'Ends Jan 15', entries: 214 }

/** Threadbare's jams (shared by Home, the game page and Collaborate). Covers are winning or sample entries. */
export type Jam = { id: string; name: string; when: string; theme: string; who: string; teams: number; art: string; status: 'Open' | 'Soon' | 'Elsewhere'; url?: string }
export const JAMS: Jam[] = [
  { id: 'lore', name: 'Lore Jam', when: 'Jan 22–24', theme: 'Theme revealed at the start', who: 'Threadbare', teams: 31, art: covers.night!.art, status: 'Open' },
  { id: 'mini', name: 'Threadbare mini-game jam', when: 'Feb 12–21', theme: 'A mini-game for an existing StoryQuest', who: 'Threadbare', teams: 12, art: covers.tide!.art, status: 'Soon' },
  { id: 'ggj', name: 'Global Game Jam', when: 'Jan 2027', theme: 'Join a site near you, or online', who: 'globalgamejam.org', teams: 0, art: covers.kites!.art, status: 'Elsewhere', url: 'https://globalgamejam.org/' },
]

// ---------------------------------------------------------------------------------------------------------------
// Games collections on Play (Joana, 15 Dec 2026): each section opens its own page (the Collection view).

export type CollectionGame = { id: string; title: string; by: string; art: string; genre: string; award: string; made: string }
export type Collection = { id: 'goty' | 'g4c'; title: string; line: string; about: string; icon: string; games: CollectionGame[] }

export const COLLECTIONS: Collection[] = [
  {
    id: 'goty',
    title: 'Learner games of the year',
    line: 'The best games made by learners in a program this year, picked by the community and mentors.',
    about: 'Every program can put one game forward. The community plays them all in December and votes; mentors pick the rest.',
    icon: 'i-lucide-award',
    games: [
      { id: 'night', title: 'Night Market', by: 'Rosmery', art: c13, genre: 'Story', award: 'Game of the year', made: 'Core: Threadbare' },
      { id: 'moth', title: 'Moth Run', by: 'arizagadd', art: c3, genre: 'Platformer', award: 'Best first game', made: 'Explore: Godot' },
      { id: 'lantern', title: 'Lantern Keeper', by: 'pip_makes', art: c1, genre: 'Puzzle', award: 'Best story', made: 'Core: Threadbare' },
      { id: 'loom', title: 'Loom & Larks', by: 'Ms. Cho’s class', art: c10, genre: 'Adventure', award: 'Best class game', made: 'Explorers' },
      { id: 'tide', title: 'Low Tide', by: 'indie7', art: c11, genre: 'Puzzle', award: 'Best sound', made: 'Explore: Godot' },
      { id: 'kites', title: 'Kite Fight', by: 'BrightFox482', art: c12, genre: 'Arcade', award: 'Community pick', made: 'Explore: Threadbare' },
    ],
  },
  {
    id: 'g4c',
    title: 'Games for Change arcade winners',
    line: 'Games about the world we live in, from the Games for Change arcade. Sample winners.',
    about: 'Games for Change runs a yearly arcade for games with a social purpose. Winners made in the Workshop show up here.',
    icon: 'i-lucide-globe',
    games: [
      { id: 'roots', title: 'Roots of the Valley', by: 'Team Ceiba', art: esWorld, genre: 'Sim', award: 'Grand prize', made: 'Endstar' },
      { id: 'flood', title: 'High Water', by: 'mateo.k', art: c11, genre: 'Strategy', award: 'Climate award', made: 'Godot' },
      { id: 'voices', title: 'Many Voices', by: 'Rosmery', art: c13, genre: 'Story', award: 'Youth jury pick', made: 'Backstitch' },
      { id: 'build', title: 'Block by Block', by: 'luna_builds', art: esPlay, genre: 'Builder', award: 'Best design', made: 'Endstar' },
      { id: 'spark', title: 'Spark Circuit', by: 'SwiftOtter26', art: esMechanics, genre: 'Puzzle', award: 'Learning award', made: 'Endstar' },
      { id: 'kites2', title: 'Kites over Kabul', by: 'BrightFox482', art: c12, genre: 'Arcade', award: 'Honourable mention', made: 'Godot' },
    ],
  },
]
export const collectionById = (id: string) => COLLECTIONS.find((c) => c.id === id) ?? COLLECTIONS[0]!
