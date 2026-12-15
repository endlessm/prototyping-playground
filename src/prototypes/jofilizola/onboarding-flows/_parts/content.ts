// Content for the new home, Make, Explore Games, the Threadbare roadmap, Resources and Collaborate.
// Sources: the new Make page (ea-studios-new.up.railway.app/make, 15 Dec 2026) for the Tailor tools; the system's
// Programs context (program sessions and workshops);
// endlessm/threadbare on GitHub, read 15 Dec 2026 (open issues, labels and milestones: titles and numbers are real);
// Steam's listing for Neighborhoods (app 3922000, E-Line Media, coming soon); Endstar art from endlessstudios.com/endstar
// and Threadbare's logo from its repo (assets/first_party/logo), Godot's from its press kit, all fetched 15 Dec 2026. XP per issue,
// the roadmap's grouping and the non-money bounties are proposals, labelled on screen. External links are real sites.
import endstarArt from './art/brand/endstar-friends.png'
import endstarCard from './art/brand/endstar-pressplay.png'
import godotLogo from './art/brand/godot-logo.svg'
import threadbareLogo from './art/brand/threadbare-logo.png'
import threadbareArt from './finder/art/core-threadbare.jpg'
import exploreArt from './art/explore-threadbare.png'
import pixelStitch from './art/tools/pixel-stitch.jpeg'
import godotMark from './art/brand/godot-icon.svg'
import unityMark from './art/tools/unity-mark.svg'
import blenderMark from './art/tools/blender-mark.svg'
import asepriteMark from './art/tools/aseprite-mark.svg'
import githubMark from './art/tools/github-mark.svg'

export type Domain = 'Art' | 'Game Design' | 'Engineering' | 'Go to Market' | 'Management & Production'

/** The app's skill-domain palettes (App conventions, Colour): Game Design cyan, Art purple, Go to Market green,
 *  Engineering orange, Management & Production rose. */
export const DOMAIN_TINT: Record<Domain, { soft: string; ink: string; dot: string }> = {
  'Game Design': { soft: 'bg-cyan-50', ink: 'text-cyan-700', dot: 'bg-cyan-500' },
  Art: { soft: 'bg-purple-50', ink: 'text-purple-700', dot: 'bg-purple-500' },
  'Go to Market': { soft: 'bg-green-50', ink: 'text-green-700', dot: 'bg-green-500' },
  Engineering: { soft: 'bg-orange-50', ink: 'text-orange-700', dot: 'bg-orange-500' },
  'Management & Production': { soft: 'bg-rose-50', ink: 'text-rose-700', dot: 'bg-rose-500' },
}

/** Subdomain → domain, as Skills and recognition names them (Threadbare's GitHub labels use the same names). */
export const SUBDOMAIN: Record<string, Domain> = {
  'Core Gameplay & Mechanics': 'Game Design',
  'Game Feel & UX': 'Game Design',
  'Narrative & Storytelling': 'Game Design',
  'Progression & Motivation': 'Game Design',
  'Animation & Effects': 'Art',
  'Aesthetics & Visual Design': 'Art',
  'Music & Sound': 'Art',
  Marketing: 'Go to Market',
  'Publishing & Distribution': 'Go to Market',
  'Gameplay & Systems Programming': 'Engineering',
  'Optimization & Performance': 'Engineering',
  'QA & Playtesting': 'Management & Production',
  'Quality Assurance & Playtesting': 'Management & Production',
  'Project & Workflow Management': 'Management & Production',
}
export const SUBDOMAIN_ICON: Record<string, string> = {
  'Core Gameplay & Mechanics': 'i-lucide-gamepad-2',
  'Game Feel & UX': 'i-lucide-mouse-pointer-click',
  'Narrative & Storytelling': 'i-lucide-book-open',
  'Progression & Motivation': 'i-lucide-trending-up',
  'Animation & Effects': 'i-lucide-film',
  'Aesthetics & Visual Design': 'i-lucide-palette',
  'Music & Sound': 'i-lucide-music',
  Marketing: 'i-lucide-megaphone',
  'Publishing & Distribution': 'i-lucide-package',
  'Gameplay & Systems Programming': 'i-lucide-code-xml',
  'Optimization & Performance': 'i-lucide-gauge',
  'QA & Playtesting': 'i-lucide-bug',
  'Quality Assurance & Playtesting': 'i-lucide-bug',
  'Project & Workflow Management': 'i-lucide-kanban',
}

// ---------------------------------------------------------------------------------------------------------------
// Make

export interface Tool {
  name: string
  what: string
  icon: string
  /** A real address, opened in a new tab. */
  url?: string
  badge?: string
  /** The card's picture; a mark is a small logo, an art is a full picture. */
  mark?: string
  art?: string
  /** A product logo for the picture's corner. */
  logo?: string
  kind?: string
}

export const STUDIO_URL = 'https://ea-studios-new.up.railway.app'
const STUDIO = STUDIO_URL

// From the live Make page (ea-studios-new.up.railway.app/make, read 15 Dec 2026): names, kinds, lines and links.
export const MAKE_ENGINES: (Tool & { line: string; cta: string })[] = [
  {
    name: 'Godot in the browser',
    kind: 'Game engine',
    line: 'The full Godot editor, no install',
    what: 'Build and export real games right in your browser. Open Threadbare’s project or start blank, on any computer, school Chromebooks included.',
    icon: 'i-lucide-code-xml',
    url: 'https://editor.godotengine.org/releases/latest/',
    cta: 'Open the Godot editor',
    mark: godotMark,
    logo: godotLogo,
    art: threadbareArt,
  },
  {
    name: 'Endstar in the browser',
    kind: 'Entry-level engine',
    line: 'Build, remix and share from inside the world',
    what: 'Endless’s flagship adventure and game maker. Today it downloads through the Endless Launcher; playing it in the browser is Proposed.',
    icon: 'i-lucide-star',
    url: 'https://endlessstudios.com/endstar',
    badge: 'Browser version proposed',
    cta: 'Open Endstar',
    art: endstarArt,
  },
]

/** The Threadbare Tailor suite: creation apps for the Threadbare world, live on the new Make page. Pictures: the
 *  page's own art for three of them; screenshots of the live tool for Patches, Builder's Bench and Swag Lab; Melody
 *  Loom's card draws its sequencer. */
/** Threadbare Tailor: one tool, opened once, with seven workshops inside it. Each workshop has a pixel icon (PixelIcon). */
export const TAILOR = {
  name: 'Threadbare Tailor',
  what: 'One tool for making everything a quest needs. Make the pieces in its workshops and drop them straight into Threadbare.',
  url: `${STUDIO}/make/pixel-stitch`,
  art: pixelStitch,
}
export const TAILOR_TOOLS: (Tool & { id: string })[] = [
  { id: 'pixel-stitch', name: 'Pixel Stitch', kind: 'Sprites & pixel art', what: 'Stitch sprites and pixel art.', icon: 'i-lucide-grid-3x3', url: `${STUDIO}/make/pixel-stitch` },
  { id: 'patchworkshop', name: 'PatchWorkShop', kind: 'Scenes', what: 'Piece art into scenes.', icon: 'i-lucide-layout-grid', url: `${STUDIO}/make/patchworkshop` },
  { id: 'whispering-well', name: 'Whispering Well', kind: 'Story & dialogue', what: 'Write branching dialogue.', icon: 'i-lucide-git-branch', url: `${STUDIO}/make/tool/whispering-well` },
  { id: 'melody-loom', name: 'Melody Loom', kind: 'Music & sound', what: 'Loom melodies and sounds.', icon: 'i-lucide-music', url: `${STUDIO}/make/melody-loom` },
  { id: 'patches', name: 'Patches', kind: 'Characters', what: 'Design your characters.', icon: 'i-lucide-shirt', url: `${STUDIO}/make/tool/patches` },
  { id: 'builders-bench', name: 'Builder’s Bench', kind: 'Props & objects', what: 'Craft props and contraptions.', icon: 'i-lucide-hammer', url: `${STUDIO}/make/tool/builders-bench` },
  { id: 'swag-lab', name: 'Swag Lab', kind: 'Items & loot', what: 'Cook up loot to discover.', icon: 'i-lucide-sticker', url: `${STUDIO}/make/tool/swag-lab` },
]

/** Other engines and tools, all external. The four the Make page lists come first, with their marks. */
export const OTHER_ENGINES: Tool[] = [
  { name: 'Unity', what: 'Real-time 3D engine', icon: 'i-lucide-box', url: 'https://unity.com/', mark: unityMark },
  { name: 'Blender', what: '3D modeling and animation', icon: 'i-lucide-cuboid', url: 'https://www.blender.org/', mark: blenderMark },
  { name: 'Aseprite', what: 'Pixel art and sprites', icon: 'i-lucide-brush', url: 'https://www.aseprite.org/', mark: asepriteMark },
  { name: 'GitHub', what: 'Version control', icon: 'i-lucide-github', url: 'https://github.com/', mark: githubMark },
  { name: 'Unreal Engine', what: 'Engine', icon: 'i-lucide-mountain', url: 'https://www.unrealengine.com/' },
  { name: 'GameMaker', what: '2D engine', icon: 'i-lucide-joystick', url: 'https://gamemaker.io/' },
  { name: 'GDevelop', what: 'No-code engine', icon: 'i-lucide-puzzle', url: 'https://gdevelop.io/' },
  { name: 'Defold', what: 'Engine', icon: 'i-lucide-hexagon', url: 'https://defold.com/' },
  { name: 'PICO-8', what: 'Fantasy console', icon: 'i-lucide-monitor', url: 'https://www.lexaloffle.com/pico-8.php' },
  { name: 'Twine', what: 'Interactive stories', icon: 'i-lucide-git-branch', url: 'https://twinery.org/' },
  { name: 'Bitsy', what: 'Tiny browser games', icon: 'i-lucide-square-dashed', url: 'https://bitsy.org/' },
  { name: 'Scratch', what: 'Block coding', icon: 'i-lucide-blocks', url: 'https://scratch.mit.edu/' },
  { name: 'Tiled', what: 'Level maps', icon: 'i-lucide-map', url: 'https://www.mapeditor.org/' },
]

// ---------------------------------------------------------------------------------------------------------------
// Featured games

export const FEATURED = [
  {
    id: 'threadbare',
    title: 'Threadbare',
    by: 'Endless Access & community',
    line: 'Rebuild an unraveling world. An open-source adventure made by the people who play it.',
    art: threadbareArt,
    logo: threadbareLogo,
    pixel: true,
    tags: ['Open source', 'Adventure', 'Plays in your browser'],
    action: 'Play and contribute',
  },
  {
    id: 'neighborhoods',
    title: 'Neighborhoods',
    by: 'E-Line Media',
    line: 'A cozy city sim where you shape streets to help people thrive, gather, and have strong opinions about a bench.',
    // A screenshot from its Steam page (the header image carries the logo, which would sit under our title).
    art: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3922000/9840e0c09e5edf064c2c101f4d200b48d267ad31/ss_9840e0c09e5edf064c2c101f4d200b48d267ad31.1920x1080.jpg',
    url: 'https://store.steampowered.com/app/3922000/',
    tags: ['City sim', 'Coming soon on Steam'],
    action: 'Wishlist on Steam',
  },
  {
    id: 'endstar',
    title: 'Endstar',
    by: 'Endless Studios',
    line: 'Play games made by the community, then make your own: game creation that feels like playing.',
    art: endstarCard,
    url: 'https://www.endlessstudios.com/endstar',
    tags: ['Make & play', 'Windows & Mac', '13+'],
    action: 'Get Endstar',
  },
]

// ---------------------------------------------------------------------------------------------------------------
// The Threadbare roadmap, from its open GitHub issues (endlessm/threadbare, read 15 Dec 2026)

export interface Issue {
  n: number
  title: string
  labels: string[]
  /** Sample XP: the app's levels (Minimal 50, Moderate 75, Extensive 150) per subdomain the issue is labelled with. */
  xp: number
  good?: boolean
}
const i = (n: number, title: string, labels: string[], xp: number, good = false): Issue => ({ n, title, labels, xp, good })

/** Suggestions by the learner's XP: three bands, each with issues sized for it. */
export const XP_BANDS = [
  {
    id: 'new',
    name: 'First stitches',
    range: 'Under 150 XP',
    min: 0,
    max: 149,
    why: 'Small, self-contained changes. A sound, a line of lore, a tile. Good first issues, picked by the maintainers.',
    issues: [
      i(2819, 'Door: Add door closed sound effect', ['Music & Sound'], 50, true),
      i(2459, 'Add checkpoint activation sound effect', ['Music & Sound'], 50, true),
      i(2445, 'Write Memory helper lore dialogue for music puzzle', ['Narrative & Storytelling'], 75, true),
      i(1056, 'Write five snippets of lore a player could find in the game', ['Narrative & Storytelling'], 75),
      i(1783, 'Add shadow tiles to scenes', ['Game Feel & UX'], 50, true),
      i(2297, 'Add another clothes style/body shape to character randomizer', ['Animation & Effects'], 75, true),
    ],
  },
  {
    id: 'apprentice',
    name: 'Apprentice weaver',
    range: '150 to 499 XP',
    min: 150,
    max: 499,
    why: 'You’ve shipped something. Now: a new creature, a puzzle, a bug in the stealth tutorial, a playtest.',
    issues: [
      i(3161, 'PrickleTufts 1/5 · Concept art', ['Aesthetics & Visual Design'], 150),
      i(3162, 'PrickleTufts 2/5 · Sprite sheet', ['Animation & Effects', 'Aesthetics & Visual Design'], 225),
      i(2894, 'Invisible collision on grass tile blocks downward movement near wooden bridge in stealth tutorial', ['Core Gameplay & Mechanics'], 75, true),
      i(2893, 'Patrolling torch guard detects player inside intended safe alcove in stealth tutorial', ['Core Gameplay & Mechanics'], 75, true),
      i(1025, 'Design a new music puzzle', ['Core Gameplay & Mechanics'], 150, true),
      i(1040, 'Host playtest with at least 8 of your peers and present your findings in a playtesting document', ['QA & Playtesting'], 150),
    ],
  },
  {
    id: 'weaver',
    name: 'Master weaver',
    range: '500 XP and up',
    min: 500,
    max: Infinity,
    why: 'Systems the whole game uses. Pair with a maintainer: these span several files and need a design talk first.',
    issues: [
      i(3164, 'PrickleTufts 4/5 · Integrate as an ambient animal', ['Animation & Effects', 'Gameplay & Systems Programming'], 225),
      i(1747, 'Implement character health', ['Gameplay & Systems Programming'], 150),
      i(2354, 'Quest Log in Inventory: Show the player which quests they know about and what to do next', [], 150),
      i(2444, 'Add generator for Threadlings names', ['Gameplay & Systems Programming', 'Narrative & Storytelling'], 225),
      i(1095, 'Make it possible to have different footstep sounds for different terrain materials', ['Music & Sound', 'Gameplay & Systems Programming'], 225),
      i(3054, 'Localization: Integrate with a web platform for translations', [], 150),
    ],
  },
]

/** What's being built, grouped from the open issues. The grouping is a proposal; each links to its issues. */
export const ROADMAP = [
  { when: 'Now', title: 'PrickleTufts, a new animal', body: 'Five steps from concept art to placing it in levels.', issues: [3161, 3162, 3163, 3164, 3165], icon: 'i-lucide-rabbit' },
  { when: 'Now', title: 'Four new regions’ tile sets', body: 'Drowsy Downs, WeaveWatch Wale, SunSpun Sands and InkWell.', issues: [3097, 3096, 3093, 3092], icon: 'i-lucide-map' },
  { when: 'Now', title: 'Dev Archipelago', body: 'A hub off Fray’s End where every mechanic is unlocked: stealth, enemies, collectibles, new islands.', issues: [2578, 2541, 2540, 2538], icon: 'i-lucide-palmtree' },
  { when: 'Next', title: 'Health and lives', body: 'Health, a health indicator, collectibles, and what happens when you run out.', issues: [1740, 1747, 1750, 1748, 1385], icon: 'i-lucide-heart' },
  { when: 'Next', title: 'Inventory and quest log', body: 'Collected threads in the inventory, and a log of the quests you know about.', issues: [2419, 2280, 2354], icon: 'i-lucide-backpack' },
  { when: 'Later', title: 'Threadbare in every language', body: 'A web platform for translations, after setting up localization.', issues: [55, 3054], icon: 'i-lucide-languages' },
  { when: 'Later', title: 'Godot 4.8', body: 'Update the project, then use the new theme sound effects.', issues: [3073, 2980], icon: 'i-lucide-arrow-up-circle' },
]

/** Bounties that pay in recognition, not money: for learners of any age, on Threadbare's own issues. Proposed. */
export const TB_BOUNTIES = [
  { title: 'Draw PrickleTufts’ concept art', issue: 3161, reward: 'Spotlight at the next Loom Lounge', rewardIcon: 'i-lucide-mic', body: 'Your concept is shown and talked through live, with you there if you want.', domain: 'Art' as Domain, left: '21 days left' },
  { title: 'Footsteps for stone, sand and wood', issue: 1046, reward: 'Your name in the credits + a Loom Lounge shout-out', rewardIcon: 'i-lucide-scroll-text', body: 'Three short footstep sounds. Freesound and your own recordings both count.', domain: 'Art' as Domain, left: '14 days left' },
  { title: 'Host a playtest with 8 peers', issue: 1040, reward: 'An invitation to play the next build with the Threadbare team', rewardIcon: 'i-lucide-ticket', body: 'Run it, write up what you found, and present it in a playtesting document.', domain: 'Management & Production' as Domain, left: '30 days left' },
  { title: 'Paint the SunSpun Sands tile set', issue: 3093, reward: 'An invitation to show your work with us at an Endless event', rewardIcon: 'i-lucide-calendar-heart', body: 'A tile set for a new desert region, in the game’s pixel style.', domain: 'Art' as Domain, left: '28 days left' },
  { title: 'Write five snippets of lore', issue: 1056, reward: 'Featured in the Storybook + Loom Lounge spotlight', rewardIcon: 'i-lucide-book-open', body: 'Five things a player could find. Notes, carvings, overheard lines.', domain: 'Game Design' as Domain, left: '10 days left' },
]

// ---------------------------------------------------------------------------------------------------------------
// Resources: inside programs and open to everyone

export type ResourceKind = 'Video' | 'Guide' | 'Tool' | 'Template' | 'Slides' | 'Asset library' | 'Course' | 'Community'
export interface Resource {
  title: string
  kind: ResourceKind
  domain: Domain | 'All'
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  /** The program it comes from, or none for open resources. */
  program?: string
  source: string
  url?: string
  minutes?: number
  lang: ('EN' | 'ES')[]
  free: boolean
}

const EXPLORE_WORKSHOPS: [string, Domain, string][] = [
  ['Aesthetics & Visual Design', 'Art', 'Make a pixel-art asset for the game world'],
  ['Animation & Effects', 'Art', 'Animate a static asset from the community gallery'],
  ['Music & Sound', 'Art', 'Make a sound effect'],
  ['Narrative & Storytelling', 'Game Design', 'Write an Artifact that fits Threadbare’s lore'],
  ['Core Gameplay & Mechanics', 'Game Design', 'A new gameplay loop for an NPC'],
  ['Game Feel & UX', 'Game Design', 'Sketch visual cues that guide the player'],
  ['Progression & Motivation', 'Game Design', 'Design a simple skill tree'],
  ['Gameplay & Systems Programming', 'Engineering', 'Adjust a character mechanic in Godot'],
  ['Optimization & Performance', 'Engineering', 'Improve or stress performance'],
  ['Project Workflow & Management', 'Management & Production', 'A moodboard and plan for an Adventure Pack'],
  ['QA & Playtesting', 'Management & Production', 'Find bugs in a Threadbare-themed platformer'],
  ['Marketing', 'Go to Market', 'A merchandise concept'],
  ['Publishing & Distribution', 'Go to Market', 'A poster with an AI-made tagline'],
]

export const RESOURCES: Resource[] = [
  // Inside programs
  ...EXPLORE_WORKSHOPS.map(([t, d, what]): Resource => ({ title: `Workshop: ${t} · ${what}`, kind: 'Slides', domain: d, level: 'Beginner', program: 'Explore: Threadbare', source: 'Endless Access', minutes: 60, lang: ['EN', 'ES'], free: true })),
  { title: 'Milestone 1 · Ideation: brainstorm and write your StoryQuest GDD', kind: 'Slides', domain: 'Game Design', level: 'Intermediate', program: 'Core: Threadbare', source: 'Endless Access', minutes: 180, lang: ['EN', 'ES'], free: true },
  { title: 'Milestone 2 · Intro & Outro: from GitHub setup to a playable flow', kind: 'Slides', domain: 'Engineering', level: 'Intermediate', program: 'Core: Threadbare', source: 'Endless Access', minutes: 120, lang: ['EN', 'ES'], free: true },
  { title: 'Milestone 3 · Mini-game: tilemaps, characters, narrative, sound', kind: 'Slides', domain: 'Art', level: 'Intermediate', program: 'Core: Threadbare', source: 'Endless Access', minutes: 480, lang: ['EN', 'ES'], free: true },
  { title: 'Milestone 4 · Playtesting & Iteration', kind: 'Slides', domain: 'Management & Production', level: 'Intermediate', program: 'Core: Threadbare', source: 'Endless Access', minutes: 180, lang: ['EN', 'ES'], free: true },
  { title: 'Milestone 5 · Production & Launch: pitch, present, publish', kind: 'Slides', domain: 'Go to Market', level: 'Intermediate', program: 'Core: Threadbare', source: 'Endless Access', minutes: 120, lang: ['EN', 'ES'], free: true },
  { title: 'StoryQuest Game Design Document template', kind: 'Template', domain: 'Game Design', level: 'Intermediate', program: 'Core: Threadbare', source: 'Endless Access', lang: ['EN', 'ES'], free: true },
  { title: 'Let’s get started: GitHub account, Godot, Git and your fork', kind: 'Guide', domain: 'Engineering', level: 'Beginner', program: 'Core: Threadbare', source: 'Endless Access', minutes: 45, lang: ['EN', 'ES'], free: true },
  { title: 'Game Design Glossary', kind: 'Guide', domain: 'All', level: 'Beginner', program: 'Explore: Threadbare', source: 'Endless Access', lang: ['EN', 'ES'], free: true },
  { title: 'Compliment, Coach, Encourage: how we give feedback', kind: 'Guide', domain: 'All', level: 'Beginner', program: 'Endless Access Facilitators', source: 'Endless Access', minutes: 10, lang: ['EN', 'ES'], free: true },
  { title: 'Explore: Godot · Session 1: install Godot, then play and mod Pong', kind: 'Slides', domain: 'Engineering', level: 'Beginner', program: 'Explore: Godot', source: 'Endless Access', minutes: 60, lang: ['EN', 'ES'], free: true },
  { title: 'Explore: Godot · Sessions 5–8: build and playtest a platformer level', kind: 'Slides', domain: 'Game Design', level: 'Beginner', program: 'Explore: Godot', source: 'Endless Access', minutes: 240, lang: ['EN', 'ES'], free: true },
  // Open to everyone: Threadbare
  { title: 'Threadbare Guides & Resources (GitHub Discussions)', kind: 'Community', domain: 'All', level: 'Intermediate', source: 'Threadbare', url: 'https://github.com/endlessm/threadbare/discussions', lang: ['EN'], free: true },
  { title: 'Threadbare on GitHub: the code, art and issues', kind: 'Guide', domain: 'Engineering', level: 'Intermediate', source: 'Threadbare', url: 'https://github.com/endlessm/threadbare', lang: ['EN'], free: true },
  { title: 'Play Threadbare in your browser', kind: 'Tool', domain: 'All', level: 'Beginner', source: 'Threadbare', url: 'https://play.threadbare.game/', lang: ['EN', 'ES'], free: true },
  // Open to everyone: learning
  { title: 'Your first 2D game (Godot’s step-by-step tutorial)', kind: 'Course', domain: 'Engineering', level: 'Beginner', source: 'Godot docs', url: 'https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html', minutes: 120, lang: ['EN', 'ES'], free: true },
  { title: 'Godot Engine documentation', kind: 'Guide', domain: 'Engineering', level: 'Intermediate', source: 'Godot docs', url: 'https://docs.godotengine.org/', lang: ['EN', 'ES'], free: true },
  { title: 'GDQuest: free Godot tutorials and courses', kind: 'Video', domain: 'Engineering', level: 'Beginner', source: 'GDQuest', url: 'https://www.youtube.com/@Gdquest', lang: ['EN'], free: true },
  { title: 'Brackeys: game dev tutorials, now in Godot', kind: 'Video', domain: 'Engineering', level: 'Beginner', source: 'Brackeys', url: 'https://www.youtube.com/@Brackeys', lang: ['EN'], free: true },
  { title: 'HeartBeast: Godot action RPG and pixel art', kind: 'Video', domain: 'Engineering', level: 'Intermediate', source: 'HeartBeast', url: 'https://www.youtube.com/@uheartbeast', lang: ['EN'], free: true },
  { title: 'Game Maker’s Toolkit: why games work', kind: 'Video', domain: 'Game Design', level: 'Beginner', source: 'Game Maker’s Toolkit', url: 'https://www.youtube.com/@GMTK', lang: ['EN'], free: true },
  { title: 'Extra Credits: game design, history and careers', kind: 'Video', domain: 'Game Design', level: 'Beginner', source: 'Extra Credits', url: 'https://www.youtube.com/@ExtraCreditz', lang: ['EN'], free: true },
  { title: 'GitHub Skills: learn Git and pull requests by doing', kind: 'Course', domain: 'Management & Production', level: 'Beginner', source: 'GitHub', url: 'https://skills.github.com/', lang: ['EN'], free: true },
  { title: 'Lospec palette list', kind: 'Asset library', domain: 'Art', level: 'Beginner', source: 'Lospec', url: 'https://lospec.com/palette-list', lang: ['EN'], free: true },
  { title: 'Kenney: thousands of free game assets', kind: 'Asset library', domain: 'Art', level: 'Beginner', source: 'Kenney', url: 'https://kenney.nl/assets', lang: ['EN'], free: true },
  { title: 'OpenGameArt', kind: 'Asset library', domain: 'Art', level: 'Beginner', source: 'OpenGameArt', url: 'https://opengameart.org/', lang: ['EN'], free: true },
  { title: 'Freesound: Creative Commons sounds', kind: 'Asset library', domain: 'Art', level: 'Beginner', source: 'Freesound', url: 'https://freesound.org/', lang: ['EN', 'ES'], free: true },
  { title: 'Incompetech: royalty-free music (credit the creator)', kind: 'Asset library', domain: 'Art', level: 'Beginner', source: 'Incompetech', url: 'https://incompetech.com/', lang: ['EN'], free: true },
  { title: 'Piskel: sprites and animations in the browser', kind: 'Tool', domain: 'Art', level: 'Beginner', source: 'Piskel', url: 'https://www.piskelapp.com/', lang: ['EN'], free: true },
  { title: 'Kleki: quick sketches in the browser', kind: 'Tool', domain: 'Art', level: 'Beginner', source: 'Kleki', url: 'https://kleki.com/', lang: ['EN', 'ES'], free: true },
  { title: 'Krita: detailed painting', kind: 'Tool', domain: 'Art', level: 'Intermediate', source: 'Krita', url: 'https://krita.org/', lang: ['EN', 'ES'], free: true },
  { title: 'GIMP: image editing and textures', kind: 'Tool', domain: 'Art', level: 'Intermediate', source: 'GIMP', url: 'https://www.gimp.org/', lang: ['EN', 'ES'], free: true },
  { title: 'Excalidraw: a whiteboard for planning', kind: 'Tool', domain: 'Management & Production', level: 'Beginner', source: 'Excalidraw', url: 'https://excalidraw.com/', lang: ['EN', 'ES'], free: true },
  { title: 'tldraw: whiteboard, no account needed', kind: 'Tool', domain: 'Management & Production', level: 'Beginner', source: 'tldraw', url: 'https://www.tldraw.com/', lang: ['EN'], free: true },
  { title: 'Twine: write interactive stories', kind: 'Tool', domain: 'Game Design', level: 'Beginner', source: 'Twine', url: 'https://twinery.org/', lang: ['EN', 'ES'], free: true },
  { title: 'itch.io game jams: join one this month', kind: 'Community', domain: 'All', level: 'Beginner', source: 'itch.io', url: 'https://itch.io/jams', lang: ['EN'], free: true },
  ...['pixel-stitch', 'patchworkshop', 'melody-loom'].map((t): Resource => ({ title: `Threadbare ${t === 'pixel-stitch' ? 'Pixel Stitch' : t === 'patchworkshop' ? 'PatchWorkShop' : 'Melody Loom'}`, kind: 'Tool', domain: 'Art', level: 'Beginner', source: 'Threadbare Tailor', url: `${STUDIO}/make/${t}`, lang: ['EN', 'ES'], free: true })),
  { title: 'Godot web editor', kind: 'Tool', domain: 'Engineering', level: 'Beginner', source: 'Godot', url: 'https://editor.godotengine.org/', lang: ['EN', 'ES'], free: true },
]

export const RESOURCE_KIND_ICON: Record<ResourceKind, string> = {
  Video: 'i-lucide-circle-play',
  Guide: 'i-lucide-book-open-text',
  Tool: 'i-lucide-wrench',
  Template: 'i-lucide-file-text',
  Slides: 'i-lucide-presentation',
  'Asset library': 'i-lucide-images',
  Course: 'i-lucide-graduation-cap',
  Community: 'i-lucide-messages-square',
}

// ---------------------------------------------------------------------------------------------------------------
// Collaborate (sample people and projects)

export const LOOKING = [
  { who: 'luna_builds', role: 'Artist', wants: 'A coder for a cat-bakery game', tags: ['Godot', 'Pixel art'], domain: 'Art' as Domain },
  { who: 'mateo.k', role: 'Programmer', wants: 'Someone who writes dialogue', tags: ['Platformer', 'GDScript'], domain: 'Engineering' as Domain },
  { who: 'Rosmery', role: 'Writer', wants: 'A team for the next Lore Jam', tags: ['Narrative', 'Spanish'], domain: 'Game Design' as Domain },
  { who: 'indie7', role: 'Sound designer', wants: 'Any game that needs music', tags: ['Melody Loom', 'SFX'], domain: 'Art' as Domain },
]
export const OPEN_PROJECTS = [
  { title: 'Lantern Keeper', by: 'pip_makes', needs: ['Music & Sound', 'QA & Playtesting'], art: exploreArt, line: 'A puzzle StoryQuest about keeping lights on in the Void.' },
  { title: 'Night Market', by: 'Rosmery', needs: ['Aesthetics & Visual Design'], art: threadbareArt, line: 'Lore Jam winner, now growing into a full quest.' },
]
