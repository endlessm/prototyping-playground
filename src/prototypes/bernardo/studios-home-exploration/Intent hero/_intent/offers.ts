import skillAesthetics from './clay/skill-aesthetics.webp'
import skillAnimation from './clay/skill-animation.webp'
import skillMusic from './clay/skill-music.webp'
import skillSystems from './clay/skill-systems.webp'
import skillOptimization from './clay/skill-optimization.webp'
import skillNarrative from './clay/skill-narrative.webp'
import skillCore from './clay/skill-core.webp'
import skillGameFeel from './clay/skill-gameFeel.webp'
import skillProgression from './clay/skill-progression.webp'
import skillMarketing from './clay/skill-marketing.webp'
import skillPublishing from './clay/skill-publishing.webp'
import skillProject from './clay/skill-project.webp'
import skillQa from './clay/skill-qa.webp'
import controller from './clay/controller.webp'
import rocket from './clay/rocket.webp'
import storybook from './clay/storybook.webp'
import gameStall from './clay/game-stall.webp'
import joystick from './clay/joystick.webp'
import bugLens from './clay/bug-lens.webp'
import stepsFlag from './clay/steps-flag.webp'
import checklist from './clay/checklist.webp'
import flipbook from './clay/flipbook.webp'
import gameBox from './clay/game-box.webp'
import calendar from './clay/calendar.webp'
import gauge from './clay/gauge.webp'
import shield from './clay/shield.webp'
import megaphone from './clay/megaphone.webp'
import palette from './clay/palette.webp'
import headphones from './clay/headphones.webp'
import codeChip from './clay/code-chip.webp'
import scroll from './clay/scroll.webp'
import blocks from './clay/blocks.webp'
import cursor from './clay/cursor.webp'
import diePawn from './clay/die-pawn.webp'
import target from './clay/target.webp'
import trophy from './clay/trophy.webp'

export type IntentId = 'play' | 'learn' | 'teach' | 'make'

export interface Offer {
  id: string
  name: string
  short: string
  kind: string
  line: string
  getLabel: string
  get: string
  facts: string[]
  cta: string
  then?: string
  // Not in the app today: the detail says so.
  proposed?: boolean
  // The art is a picture of the thing, shown as a cover, not a clay piece.
  cover?: boolean
  artPosition?: string
  accent: string
  art: string
}

export interface Intent {
  id: IntentId
  label: string
  icon: string
  accent: string
  title: [string, string]
  line: string
  cta: string
  ctaIcon?: string
  alt: string
  meta: string
  all: string
  offers: Offer[]
}

const accents = {
  play: '#f43f5e',
  learn: '#ff6900',
  teach: '#3b82f6',
  make: '#16a34a',
}

// The five skill domains, in the colours the Explore: Threadbare program page gives them.
const domains = {
  art: '#eab308',
  design: '#8b5cf6',
  engineering: '#ff6900',
  production: '#3b82f6',
  market: '#ef4444',
}

// Facts come from the system's Programs, Skills and recognition, Educator roles and Learning model.
// Each Learn offer is one of Explore: Threadbare's 13 one-hour workshops, with its real question, deliverable and tool.
const play: Intent = {
  id: 'play',
  label: 'Play',
  icon: 'i-lucide-gamepad-2',
  accent: accents.play,
  title: ['Play games made', 'by makers like you.'],
  line: 'Our own games and the ones learners are making. Find one you love, then see how it was made.',
  cta: 'Play Threadbare',
  alt: 'See all games',
  meta: 'Free · No account needed',
  all: 'All games',
  offers: [
    {
      id: 'threadbare',
      name: 'Threadbare',
      short: 'Threadbare',
      kind: 'Our game',
      line: 'A story-driven RPG in a world made of fabric that is slowly unraveling.',
      getLabel: 'Made by',
      get: 'Endless Access and the community',
      facts: ['Free', 'In your browser', 'No account'],
      cta: 'Play Threadbare',
      accent: accents.play,
      art: controller,
    },
    {
      id: 'endstar',
      name: 'Endstar',
      short: 'Endstar',
      kind: 'Our game',
      line: 'Our other game, installed on your computer from the app.',
      getLabel: 'Made by',
      get: 'Endless Access',
      facts: ['PC or Mac', 'Installs with a launcher'],
      cta: 'Install Endstar',
      accent: accents.play,
      art: rocket,
    },
    {
      id: 'storyquests',
      name: 'StoryQuests',
      short: 'StoryQuests',
      kind: 'Made by learners',
      line: 'Short quests written and built by teams of learners, played inside Threadbare.',
      getLabel: 'Made by',
      get: 'Teams in Core: Threadbare',
      facts: ['Inside Threadbare', 'Any language'],
      cta: 'Play a StoryQuest',
      accent: accents.play,
      art: storybook,
    },
    {
      id: 'community',
      name: 'Games by learners',
      short: 'Games by learners',
      kind: 'Made by learners',
      line: 'Games people here are making right now. Play one, then see how it was made.',
      getLabel: 'Made by',
      get: 'Learners on the platform',
      facts: ['Made on the platform'],
      cta: 'See all games',
      accent: accents.play,
      art: gameStall,
    },
    {
      id: 'pong',
      name: 'Moddable Pong',
      short: 'Moddable Pong',
      kind: 'Play, then change it',
      line: 'A tiny Godot game made to be changed. Play it, then mod it without writing code.',
      getLabel: 'Made by',
      get: 'Endless Access',
      facts: ['Godot', 'No code needed'],
      cta: 'Get Moddable Pong',
      accent: accents.play,
      art: joystick,
    },
    {
      id: 'playtests',
      name: 'Open playtests',
      short: 'Open playtests',
      kind: 'Play to help',
      line: "Play a game before it's finished and tell its makers what you found.",
      getLabel: 'You give',
      get: 'Notes its makers can use',
      facts: ['Open to everyone'],
      cta: 'Join a playtest',
      proposed: true,
      accent: accents.play,
      art: bugLens,
    },
  ],
}

const learn: Intent = {
  id: 'learn',
  label: 'Learn',
  icon: 'i-lucide-graduation-cap',
  accent: accents.learn,
  title: ['Pick a skill.', 'Make something in an hour.'],
  line: '13 skills go into every game. Each one starts with a one-hour workshop where you make one real thing.',
  cta: 'Surprise me',
  ctaIcon: 'i-lucide-dices',
  alt: 'See all programs',
  meta: 'Free · One hour each · Ages 13+',
  all: 'All 13 skills',
  offers: [
    {
      id: 'aesthetics',
      name: 'Aesthetics & Visual Design',
      short: 'Visual Design',
      kind: 'Art · One-hour workshop',
      line: 'How can one pixel art asset help shape the story of a game?',
      getLabel: 'You make',
      get: 'An original pixel-art asset',
      facts: ['1 hour', '150 XP', 'Pixel Stitch'],
      cta: 'Start this workshop',
      then: 'Then another skill, or a whole level in Explore: Godot.',
      accent: domains.art,
      art: skillAesthetics,
    },
    {
      id: 'animation',
      name: 'Animation & Effects',
      short: 'Animation & Effects',
      kind: 'Art · One-hour workshop',
      line: "How can animation deepen the player's connection to the game world?",
      getLabel: 'You make',
      get: 'Five or six frames that bring a still asset to life',
      facts: ['1 hour', '150 XP', 'Pixel Stitch'],
      cta: 'Start this workshop',
      then: 'Then another skill, or a whole level in Explore: Godot.',
      accent: domains.art,
      art: skillAnimation,
    },
    {
      id: 'music',
      name: 'Music & Sound',
      short: 'Music & Sound',
      kind: 'Art · One-hour workshop',
      line: 'How can sound deepen your connection to a moment in a game?',
      getLabel: 'You make',
      get: 'An original sound effect',
      facts: ['1 hour', '150 XP', 'Melody Loom'],
      cta: 'Start this workshop',
      then: 'Then another skill, or a whole level in Explore: Godot.',
      accent: domains.art,
      art: skillMusic,
    },
    {
      id: 'systems',
      name: 'Gameplay & Systems Programming',
      short: 'Systems Programming',
      kind: 'Engineering · One-hour workshop',
      line: 'How does programming shape what players feel and experience?',
      getLabel: 'You make',
      get: 'A character whose mechanics you changed',
      facts: ['1 hour', '150 XP', 'Godot in the browser'],
      cta: 'Start this workshop',
      then: 'Then another skill, or a whole level in Explore: Godot.',
      accent: domains.engineering,
      art: skillSystems,
    },
    {
      id: 'optimization',
      name: 'Optimization & Performance',
      short: 'Optimization',
      kind: 'Engineering · One-hour workshop',
      line: "How do unseen systems shape a player's experience moment to moment?",
      getLabel: 'You make',
      get: 'A change that speeds a game up or slows it down, and why',
      facts: ['1 hour', '150 XP', 'Godot'],
      cta: 'Start this workshop',
      then: 'Then another skill, or a whole level in Explore: Godot.',
      accent: domains.engineering,
      art: skillOptimization,
    },
    {
      id: 'narrative',
      name: 'Narrative & Storytelling',
      short: 'Storytelling',
      kind: 'Game Design · One-hour workshop',
      line: "How can writing change the player's experience?",
      getLabel: 'You make',
      get: "A written Artifact that fits Threadbare's lore",
      facts: ['1 hour', '150 XP', 'Gemini in Google Docs'],
      cta: 'Start this workshop',
      then: 'Then another skill, or a whole level in Explore: Godot.',
      accent: domains.design,
      art: skillNarrative,
    },
    {
      id: 'core',
      name: 'Core Gameplay & Mechanics',
      short: 'Core Gameplay',
      kind: 'Game Design · One-hour workshop',
      line: 'What makes the player return to a game over and over again?',
      getLabel: 'You make',
      get: 'A storyboarded core loop for a Threadbare character',
      facts: ['1 hour', '150 XP', 'Storyboard template'],
      cta: 'Start this workshop',
      then: 'Then another skill, or a whole level in Explore: Godot.',
      accent: domains.design,
      art: skillCore,
    },
    {
      id: 'gameFeel',
      name: 'Game Feel & UX',
      short: 'Game Feel & UX',
      kind: 'Game Design · One-hour workshop',
      line: 'How do designers invite players to discover their own path through a game?',
      getLabel: 'You make',
      get: 'A signposting sketch that leads the player to a house in Frays End',
      facts: ['1 hour', '150 XP', 'Threadbare Signposting'],
      cta: 'Start this workshop',
      then: 'Then another skill, or a whole level in Explore: Godot.',
      accent: domains.design,
      art: skillGameFeel,
    },
    {
      id: 'progression',
      name: 'Progression & Motivation',
      short: 'Progression',
      kind: 'Game Design · One-hour workshop',
      line: 'How do game makers give the core loop a refresh?',
      getLabel: 'You make',
      get: 'A StoryWeaver skill tree',
      facts: ['1 hour', '150 XP', 'SkillWeaver'],
      cta: 'Start this workshop',
      then: 'Then another skill, or a whole level in Explore: Godot.',
      accent: domains.design,
      art: skillProgression,
    },
    {
      id: 'marketing',
      name: 'Marketing',
      short: 'Marketing',
      kind: 'Go to Market · One-hour workshop',
      line: 'How can we bring a digital game to life for players to enjoy in the real world?',
      getLabel: 'You make',
      get: 'A swag mockup for one kind of player',
      facts: ['1 hour', '150 XP', 'Kleki'],
      cta: 'Start this workshop',
      then: 'Then another skill, or a whole level in Explore: Godot.',
      accent: domains.market,
      art: skillMarketing,
    },
    {
      id: 'publishing',
      name: 'Publishing & Distribution',
      short: 'Publishing',
      kind: 'Go to Market · One-hour workshop',
      line: 'How do players get games?',
      getLabel: 'You make',
      get: 'A promotional poster',
      facts: ['1 hour', '150 XP', 'Excalidraw or Slides'],
      cta: 'Start this workshop',
      then: 'Then another skill, or a whole level in Explore: Godot.',
      accent: domains.market,
      art: skillPublishing,
    },
    {
      id: 'project',
      name: 'Project & Workflow Management',
      short: 'Project & Workflow',
      kind: 'Management & Production · One-hour workshop',
      line: 'How can you lead a team to enhance a game experience?',
      getLabel: 'You make',
      get: 'A team moodboard, led as producer',
      facts: ['1 hour', '150 XP', 'Excalidraw or Mood.site'],
      cta: 'Start this workshop',
      then: 'Then another skill, or a whole level in Explore: Godot.',
      accent: domains.production,
      art: skillProject,
    },
    {
      id: 'qa',
      name: 'Quality Assurance & Playtesting',
      short: 'QA & Playtesting',
      kind: 'Management & Production · One-hour workshop',
      line: 'How does a development team make sure that a game is ready to be released?',
      getLabel: 'You make',
      get: 'Three annotated bug reports',
      facts: ['1 hour', '150 XP', 'Threadbare Platformer'],
      cta: 'Start this workshop',
      then: 'Then another skill, or a whole level in Explore: Godot.',
      accent: domains.production,
      art: skillQa,
    },
  ],
}

const teach: Intent = {
  id: 'teach',
  label: 'Teach',
  icon: 'i-lucide-presentation',
  accent: accents.teach,
  title: ['Bring game making', 'to your learners.'],
  line: 'A training, a playbook for every session, and room for as many cohorts as you need.',
  cta: 'Start the training',
  alt: 'See the programs',
  meta: 'Free for educators',
  all: 'Everything for educators',
  offers: [
    {
      id: 'training',
      name: 'Educator Training',
      short: 'Educator Training',
      kind: 'Start here',
      line: 'Learn to run a program before your first session, at your own pace.',
      getLabel: 'You get',
      get: 'A certificate when you finish',
      facts: ['On the platform', 'At your own pace'],
      cta: 'Start the training',
      accent: accents.teach,
      art: stepsFlag,
    },
    {
      id: 'playbooks',
      name: 'Playbooks',
      short: 'Playbooks',
      kind: 'For every program',
      line: 'What to prepare, what to say and what can go wrong, session by session.',
      getLabel: 'You get',
      get: 'One playbook per program',
      facts: ['Explore', 'Core', 'More'],
      cta: 'Read a playbook',
      accent: accents.teach,
      art: checklist,
    },
    {
      id: 'decks',
      name: 'Session decks',
      short: 'Session decks',
      kind: 'For every session',
      line: 'Slides or a guide for each session, with your notes under every slide.',
      getLabel: 'You get',
      get: 'Every session, ready to run',
      facts: ['Speaker notes', 'One hour each'],
      cta: 'Open a session',
      accent: accents.teach,
      art: flipbook,
    },
    {
      id: 'programs',
      name: 'Programs',
      short: 'Programs',
      kind: 'Ready to run',
      line: 'From a one-hour workshop to an 18-session team project. Pick what fits your group.',
      getLabel: 'You get',
      get: 'Every program open to everyone',
      facts: ['Explore: Threadbare', 'Explore: Godot', 'Core: Threadbare'],
      cta: 'See the programs',
      accent: accents.teach,
      art: gameBox,
    },
    {
      id: 'cohorts',
      name: 'Your cohorts',
      short: 'Your cohorts',
      kind: 'Your classroom',
      line: 'Create as many cohorts as you need, invite your learners with a code, and run any open program.',
      getLabel: 'You get',
      get: 'A Team of your own from day one',
      facts: ['Learner code', 'Invite link'],
      cta: 'Create a cohort',
      proposed: true,
      accent: accents.teach,
      art: calendar,
    },
    {
      id: 'progress',
      name: 'Learner progress',
      short: 'Learner progress',
      kind: 'While it runs',
      line: 'See where each learner is and whose work is waiting for you.',
      getLabel: 'You get',
      get: 'Every task, by learner',
      facts: ['Task review', 'XP milestones'],
      cta: 'See an example',
      accent: accents.teach,
      art: gauge,
    },
    {
      id: 'certificates',
      name: 'Certificates',
      short: 'Certificates',
      kind: 'When it ends',
      line: 'Learners finish with a certificate, and in some programs with an ASU microcredential.',
      getLabel: 'They get',
      get: 'Proof of what they made',
      facts: ['Certificate of completion', 'ASU microcredential'],
      cta: 'See what learners earn',
      accent: accents.teach,
      art: shield,
    },
    {
      id: 'partnership',
      name: 'Partnership',
      short: 'Partnership',
      kind: 'For schools and networks',
      line: 'An Organization with Teams, each with its own Cohorts, and programs made for you.',
      getLabel: 'You get',
      get: 'Custom programs',
      facts: ['Organization', 'Teams', 'Cohorts'],
      cta: 'Talk to us',
      proposed: true,
      accent: accents.teach,
      art: megaphone,
    },
  ],
}

const make: Intent = {
  id: 'make',
  label: 'Make',
  icon: 'i-lucide-hammer',
  accent: accents.make,
  title: ['Make something', 'right now.'],
  line: 'Tools that run in your browser, a real game to contribute to, and a new challenge every month.',
  cta: 'Open Pixel Stitch',
  alt: 'See all tools',
  meta: 'Free · In your browser · Nothing to install',
  all: 'All tools',
  offers: [
    {
      id: 'pixel-stitch',
      name: 'Pixel Stitch',
      short: 'Pixel Stitch',
      kind: 'Tool · Pixel art',
      line: 'Draw pixel art, from one still to a full animation.',
      getLabel: 'You export',
      get: 'PNG, spritesheet or GIF',
      facts: ['In your browser', 'No account'],
      cta: 'Open Pixel Stitch',
      accent: accents.make,
      art: palette,
    },
    {
      id: 'melody-loom',
      name: 'Melody Loom',
      short: 'Melody Loom',
      kind: 'Tool · Sound',
      line: 'Make sound effects and music, from one effect to a looping melody.',
      getLabel: 'You export',
      get: 'WAV',
      facts: ['In your browser', 'No account'],
      cta: 'Open Melody Loom',
      accent: accents.make,
      art: headphones,
    },
    {
      id: 'godot',
      name: 'Godot',
      short: 'Godot',
      kind: 'Engine',
      line: 'The full Godot editor, running in your browser.',
      getLabel: 'You need',
      get: 'Chrome or Edge, and 8 GB of RAM',
      facts: ['In your browser', 'Nothing to install'],
      cta: 'Open Godot',
      accent: accents.make,
      art: codeChip,
    },
    {
      id: 'whispering-well',
      name: 'Whispering Well',
      short: 'Whispering Well',
      kind: 'Tool · Story',
      line: 'A story starter that sets the who, what, when and where.',
      getLabel: 'You get',
      get: 'A place to start writing',
      facts: ['In your browser', 'No account'],
      cta: 'Open Whispering Well',
      accent: accents.make,
      art: scroll,
    },
    {
      id: 'patchworkshop',
      name: 'PatchWorkShop',
      short: 'PatchWorkShop',
      kind: 'Tool · Scenes',
      line: 'Build houses and scenes from ready-made pieces.',
      getLabel: 'You export',
      get: 'A game-ready PNG',
      facts: ['In your browser', 'No account'],
      cta: 'Open PatchWorkShop',
      accent: accents.make,
      art: blocks,
    },
    {
      id: 'signposting',
      name: 'Signposting',
      short: 'Signposting',
      kind: 'Tool · Level design',
      line: 'Place light, sound and pieces on a map to lead the player.',
      getLabel: 'You export',
      get: 'A PDF or a picture',
      facts: ['In your browser', 'No account'],
      cta: 'Open Signposting',
      accent: accents.make,
      art: cursor,
    },
    {
      id: 'backlog',
      name: 'Threadbare backlog',
      short: 'Threadbare backlog',
      kind: 'Contribute',
      line: 'Take an open issue from the real game and get your work merged.',
      getLabel: 'You get',
      get: 'Your work in the game',
      facts: ['GitHub', 'Reviewed by maintainers'],
      cta: 'See open issues',
      accent: accents.make,
      art: diePawn,
    },
    {
      id: 'bounties',
      name: 'Bounties',
      short: 'Bounties',
      kind: 'Get paid',
      line: 'Make the art, sound or story a community game needs, for a reward.',
      getLabel: 'You get',
      get: 'Paid for what you make',
      facts: ['Ages 18+'],
      cta: 'See bounties',
      proposed: true,
      accent: accents.make,
      art: target,
    },
    {
      id: 'challenge',
      name: 'Monthly challenge',
      short: 'Monthly challenge',
      kind: 'Make together',
      line: 'One theme a month. Make something small and show it.',
      getLabel: 'You make',
      get: 'One small thing to show',
      facts: ['Every month', 'Open to everyone'],
      cta: "See this month's theme",
      proposed: true,
      accent: accents.make,
      art: trophy,
    },
  ],
}

export const intents: Record<IntentId, Intent> = { play, learn, teach, make }
export const intentList: Intent[] = [play, learn, teach, make]
