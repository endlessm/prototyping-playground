import coreThreadbare from './art/core-threadbare.jpg'
import exploreGodot from './art/explore-godot.jpg'
import exploreThreadbare from './art/explore-threadbare.png'
import esMechanics from './art/brand/endstar-mechanics.png'
import esWorld from './art/brand/endstar-world.png'
import c11 from './art/c11.jpg'
import c12 from './art/c12.jpg'
import monk from './art/community/monk.png'
import elder from './art/community/elder.png'
import musician from './art/community/musician.png'
import player from './art/community/player.png'
import storyvore from './art/community/storyvore.png'
import c13 from './art/c13.jpg'
import pixelStitch from './art/tools/pixel-stitch.jpeg'
import { STUDIO_URL } from './content'

// The onramp from Joana's Phase II memo ("Platform: Phases II and III", 15 Dec 2026): one clear place to start, then
// short self-serve lessons by mentors that branch out ("brain candy"), after GenHQ and Higgsfield Academy. The first
// course makes a Threadbare quest in seven lessons with the Tailor workshops, so a beginner makes art, music and
// dialogue before code, then shares it (the memo's flywheel). Mentors, lengths and the library are samples.

export type Skill = 'Art' | 'Music' | 'Story' | 'Code' | 'Design' | 'Worlds' | 'Sharing' | 'AI'
export const SKILL_ICON: Record<Skill, string> = {
  Art: 'i-lucide-palette',
  Music: 'i-lucide-music',
  Story: 'i-lucide-book-open',
  Code: 'i-lucide-code-xml',
  Design: 'i-lucide-puzzle',
  Worlds: 'i-lucide-mountain',
  Sharing: 'i-lucide-megaphone',
  AI: 'i-lucide-sparkles',
}

export interface Mentor {
  id: string
  name: string
  role: string
}
export const MENTORS: Mentor[] = [
  { id: 'nia', name: 'Nia Okafor', role: 'Pixel artist on Threadbare' },
  { id: 'tomas', name: 'Tomás Rivera', role: 'Composer and sound designer' },
  { id: 'priya', name: 'Priya Raman', role: 'Narrative designer' },
  { id: 'kenji', name: 'Kenji Mori', role: 'Godot engineer' },
  { id: 'amara', name: 'Amara Diallo', role: 'Endstar world builder' },
  { id: 'leo', name: 'Leo Fischer', role: 'Indie publisher' },
]
export const mentorById = (id: string) => MENTORS.find((m) => m.id === id) ?? MENTORS[0]!

export interface Lesson {
  id: string
  title: string
  /** What the lesson has you make: the first thing the card says. */
  make: string
  mins: number
  mentor: string
  skill: Skill
  tool: string
  toolUrl?: string
  art: string
  pixel?: boolean
  /** "Your turn": what to do after watching. */
  steps: string[]
  level?: 'Beginner' | 'Next step'
}

const TAILOR = (path: string) => `${STUDIO_URL}/make/${path}`

/** The first course: the one clear place to start. */
export const COURSE = {
  id: 'first-quest',
  title: 'Make your first game',
  line: 'Seven short lessons. By the end you’ll have a quest of your own in Threadbare that your friends can play.',
  welcome: { title: 'Welcome to the Workshop', mins: 2, mentor: 'nia', art: coreThreadbare },
  lessons: [
    {
      id: 'q1', title: 'Play a quest, then pull it apart', make: 'Find out what a quest is made of', mins: 5, mentor: 'nia', skill: 'Design', tool: 'Threadbare', art: exploreThreadbare,
      steps: ['Play the Void quest to the end.', 'Write down three things you liked.', 'Spot the art, the music and the words: you’ll make each one.'],
    },
    {
      id: 'q2', title: 'Draw your hero', make: 'A 32-pixel hero', mins: 8, mentor: 'nia', skill: 'Art', tool: 'Pixel Stitch', toolUrl: TAILOR('pixel-stitch'), art: player, pixel: true,
      steps: ['Open Pixel Stitch.', 'Start from the hero outline, or a blank canvas.', 'Pick four colours and fill your hero in.'],
    },
    {
      id: 'q3', title: 'Give your hero a friend', make: 'A character to talk to', mins: 6, mentor: 'priya', skill: 'Art', tool: 'Patches', toolUrl: TAILOR('tool/patches'), art: monk, pixel: true,
      steps: ['Open Patches.', 'Mix a head, a body and a hat.', 'Name your character.'],
    },
    {
      id: 'q4', title: 'Write what they say', make: 'A conversation with a choice', mins: 7, mentor: 'priya', skill: 'Story', tool: 'Whispering Well', toolUrl: TAILOR('tool/whispering-well'), art: elder, pixel: true,
      steps: ['Open Whispering Well.', 'Write three lines for your character.', 'Add one choice the player can make.'],
    },
    {
      id: 'q5', title: 'Make a theme song', make: 'An eight-bar loop', mins: 6, mentor: 'tomas', skill: 'Music', tool: 'Melody Loom', toolUrl: TAILOR('melody-loom'), art: musician, pixel: true,
      steps: ['Open Melody Loom.', 'Pick a mood: brave, sleepy or spooky.', 'Loom eight bars and loop them.'],
    },
    {
      id: 'q6', title: 'Stitch your scene together', make: 'Your quest, playable', mins: 10, mentor: 'nia', skill: 'Design', tool: 'PatchWorkShop', toolUrl: TAILOR('patchworkshop'), art: pixelStitch,
      steps: ['Open PatchWorkShop.', 'Drop in your hero, your friend, the talk and the song.', 'Press play and walk through it.'],
    },
    {
      id: 'q7', title: 'Share it and play a friend’s', make: 'Your first players', mins: 4, mentor: 'leo', skill: 'Sharing', tool: 'The Workshop', art: storyvore, pixel: true,
      steps: ['Post your quest in New and noteworthy.', 'Send the link to two friends.', 'Play someone else’s quest and leave a reaction.'],
    },
  ] as Lesson[],
}

/** After the course: the paths it branches into, each a filter on the lesson library. */
export const PATHS: { skill: Skill; title: string; line: string }[] = [
  { skill: 'Art', title: 'Draw and animate', line: 'Sprites, tiles and animation.' },
  { skill: 'Code', title: 'Code it in Godot', line: 'Your first script, in the browser.' },
  { skill: 'Worlds', title: 'Build worlds in Endstar', line: 'Big 3D worlds, no code to start.' },
  { skill: 'Music', title: 'Make the sound', line: 'Songs, loops and sound effects.' },
]

/** The library: short lessons by mentors. Each makes one thing in under 15 minutes. */
export const LIBRARY: Lesson[] = [
  { id: 'l-walk', title: 'Make your hero walk', make: 'A four-frame walk cycle', mins: 9, mentor: 'nia', skill: 'Art', tool: 'Pixel Stitch', toolUrl: TAILOR('pixel-stitch'), art: player, pixel: true, steps: ['Duplicate your hero four times.', 'Move the legs a pixel each frame.', 'Play it back at 8 frames a second.'] },
  { id: 'l-tiles', title: 'Paint a meadow that tiles', make: 'A seamless grass tile', mins: 7, mentor: 'nia', skill: 'Art', tool: 'Pixel Stitch', toolUrl: TAILOR('pixel-stitch'), art: exploreThreadbare, steps: ['Start a 16 × 16 canvas.', 'Turn on tile preview.', 'Paint until you can’t see the seams.'] },
  { id: 'l-script', title: 'Your first script in Godot', make: 'A hero that moves with the arrows', mins: 12, mentor: 'kenji', skill: 'Code', tool: 'Godot', toolUrl: 'https://editor.godotengine.org/releases/latest/', art: exploreGodot, steps: ['Open Godot in the browser.', 'Add a CharacterBody2D and a script.', 'Read the arrow keys and move.'] },
  { id: 'l-coins', title: 'Coins, a counter and a sound', make: 'Something to collect', mins: 11, mentor: 'kenji', skill: 'Code', tool: 'Godot', toolUrl: 'https://editor.godotengine.org/releases/latest/', art: c13, steps: ['Make a coin scene.', 'Count it when the hero touches it.', 'Play a sound and show the score.'], level: 'Next step' },
  { id: 'l-world', title: 'Build an island in Endstar', make: 'A world to explore', mins: 10, mentor: 'amara', skill: 'Worlds', tool: 'Endstar', toolUrl: 'https://endlessstudios.com/endstar', art: esWorld, steps: ['Start from the island template.', 'Raise a hill and place a path.', 'Drop in a chest to find.'] },
  { id: 'l-rules', title: 'Add a rule: the floor is lava', make: 'A game with a rule', mins: 8, mentor: 'amara', skill: 'Worlds', tool: 'Endstar', toolUrl: 'https://endlessstudios.com/endstar', art: esMechanics, steps: ['Pick a floor tile.', 'Add the rule: touching it sends you back.', 'Playtest it with a friend.'], level: 'Next step' },
  { id: 'l-sfx', title: 'Sound effects from your kitchen', make: 'Three footstep sounds', mins: 6, mentor: 'tomas', skill: 'Music', tool: 'Melody Loom', toolUrl: TAILOR('melody-loom'), art: musician, pixel: true, steps: ['Record a spoon, a pan and a box.', 'Trim each one short.', 'Try them under your hero’s feet.'] },
  { id: 'l-branch', title: 'A choice that matters', make: 'Two endings', mins: 8, mentor: 'priya', skill: 'Story', tool: 'Whispering Well', toolUrl: TAILOR('tool/whispering-well'), art: elder, pixel: true, steps: ['Give the player a choice.', 'Write what happens each way.', 'Bring both back together, or don’t.'] },
  { id: 'l-ai-ideas', title: 'Brainstorm enemies with AI', make: 'Ten enemy ideas, three good ones', mins: 5, mentor: 'priya', skill: 'AI', tool: 'Claude', art: storyvore, pixel: true, steps: ['Describe your world in two lines.', 'Ask for ten enemies that fit it.', 'Keep three, and make them yours.'] },
  { id: 'l-ai-code', title: 'Ask AI why your code breaks', make: 'A bug, fixed and understood', mins: 7, mentor: 'kenji', skill: 'AI', tool: 'Godot', art: c11, steps: ['Copy the error and the script.', 'Ask what it means, not just the fix.', 'Fix it yourself, then explain it back.'], level: 'Next step' },
  { id: 'l-trailer', title: 'A 15-second trailer', make: 'A clip your friends will watch', mins: 9, mentor: 'leo', skill: 'Sharing', tool: 'Your phone', art: c12, steps: ['Record the best 15 seconds of play.', 'Start on the action, not the title.', 'End with where to play it.'] },
  { id: 'l-feel', title: 'Make a jump feel good', make: 'A jump you want to repeat', mins: 8, mentor: 'kenji', skill: 'Design', tool: 'Godot', toolUrl: 'https://editor.godotengine.org/releases/latest/', art: exploreGodot, steps: ['Make the fall faster than the rise.', 'Let the jump start a moment after a ledge.', 'Squash the hero when they land.'], level: 'Next step' },
]

export const ALL_LESSONS: Lesson[] = [...COURSE.lessons, ...LIBRARY]
export const lessonById = (id: string) => ALL_LESSONS.find((l) => l.id === id) ?? COURSE.lessons[0]!
export const inCourse = (id: string) => COURSE.lessons.some((l) => l.id === id)
