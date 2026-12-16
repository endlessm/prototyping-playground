<script setup lang="ts">
import { computed } from 'vue'
import { usePrototypeArtifactHref } from '#studio/prototype'
import { HOME_INTENTS, type HomeIntent } from './data'
import { LOGOS } from './avatars'
import { MAKE_ENGINES } from './content'
import PixelIcon from './PixelIcon.vue'
import { useOnboarding } from './useOnboarding'
import aesthetics from './art/skills/aesthetics.png'
import music from './art/skills/music.png'
import narrative from './art/skills/narrative.png'
import optimization from './art/skills/optimization.png'
import publishing from './art/skills/publishing.png'
import ux from './art/skills/ux.png'
import cat from './art/community/cat.png'
import guard from './art/community/guard.png'
import musician from './art/community/musician.png'
import player from './art/community/player.png'
import storyvore from './art/community/storyvore.png'
import wonderwing from './art/community/wonderwing.png'

// The home hero (the Workshop: never "platform" on screen), from the Figma file Home, frame "06 · Horizon Orbit &
// Depth Field (Open Page)" (6082:5055). Joana, 15 Dec 2026: one switcher, big, and it changes everything; no separate
// "What brings you here?" cards; one CLEAR first step for who you are. So "I want to" (play, learn, teach, make) sits
// right under the welcome and sets s.who, which Home reads too. Each choice swaps the six things floating on the orbit
// (characters to play, the 3D skill badges to learn, a class's tools to teach, the tools to make with), the headline,
// the line and the one first-step button, with a quieter second link beside it. Learn is the default: the memo's
// "exactly where to start" is the first course. The gradient runs orange to rose: no purple outside admin views.
const href = usePrototypeArtifactHref()
const { s } = useOnboarding()

type Float = { src?: string; pixel?: boolean; sprite?: boolean; tile?: boolean; pix?: string; icon?: string; tint?: string; alt: string }
type Hero = { title: [string, string]; line: string; cta: string; to?: string; url?: string; act?: () => void; alt: string; altTo: string; meta: string; tags: [string, string]; floats: Float[] }
const godot = MAKE_ENGINES[0]!
const HERO: Record<HomeIntent, Hero> = {
  play: {
    title: ['Play games made', 'by makers like you.'],
    line: 'Hundreds of games, right in your browser. Find one you love, then see how it was made.',
    cta: 'Play Threadbare', to: 'Game', act: () => ((s.gameId = 'threadbare'), (s.gameTab = 'comments')),
    alt: 'See all games', altTo: 'Games', meta: 'Free · No account needed',
    tags: ['Threadbare', 'Made by learners'],
    floats: [
      { src: guard, sprite: true, tile: true, alt: 'Guard' }, { src: wonderwing, sprite: true, tile: true, alt: 'Wonderwing' },
      { src: cat, sprite: true, tile: true, alt: 'Cat' }, { src: musician, sprite: true, tile: true, alt: 'Musician' },
      { src: player, sprite: true, tile: true, alt: 'Hero' }, { src: storyvore, sprite: true, tile: true, alt: 'Storyvore' },
    ],
  },
  learn: {
    title: ['Make your first game', 'this week.'],
    line: 'Seven short lessons in your browser. Draw a hero, write what they say, make a song, and share a quest friends can play.',
    cta: 'Start lesson 1', to: 'Lesson', act: () => (s.lessonId = 'q1'),
    alt: 'See all 7 lessons', altTo: 'Start', meta: 'Free · About 48 minutes · Nothing to install',
    tags: ['Storytelling', 'Music & sound'],
    floats: [
      { src: publishing, alt: 'Publishing' }, { src: ux, alt: 'Game feel' }, { src: aesthetics, alt: 'Visual design' },
      { src: optimization, alt: 'Performance' }, { src: narrative, alt: 'Storytelling' }, { src: music, alt: 'Music & sound' },
    ],
  },
  teach: {
    title: ['Bring game making', 'to your learners.'],
    line: 'A free training, a playbook for every session, and educators running the same programs as you.',
    cta: 'Start the training', to: 'Program', act: () => ((s.intent = 'teach'), (s.programId = 'endless-access-facilitators')),
    alt: 'Programs for schools', altTo: 'Programs', meta: 'Free for educators · ASU microcredential',
    tags: ['Session playbooks', 'Class codes'],
    floats: [
      { icon: 'i-lucide-calendar-check', tint: 'bg-amber-50 text-amber-500', alt: 'Sessions' }, { icon: 'i-lucide-chart-line', tint: 'bg-green-50 text-green-600', alt: 'Progress' },
      { icon: 'i-lucide-book-open', tint: 'bg-sky-50 text-sky-500', alt: 'Playbook' }, { icon: 'i-lucide-award', tint: 'bg-rose-50 text-rose-500', alt: 'Microcredential' },
      { icon: 'i-lucide-presentation', tint: 'bg-orange-50 text-orange-500', alt: 'Training' }, { icon: 'i-lucide-users', tint: 'bg-teal-50 text-teal-600', alt: 'Your class' },
    ],
  },
  make: {
    title: ['Make a game in your', 'browser, today.'],
    line: 'Godot, Threadbare Tailor and Endstar run right here. Nothing to install, and it works on a Chromebook.',
    cta: 'Open Godot in the browser', url: godot.url,
    alt: 'See all tools', altTo: 'Make', meta: 'Free · Works on a Chromebook',
    tags: ['Godot', 'Threadbare Tailor'],
    floats: [
      { pix: 'whispering-well', tile: true, alt: 'Whispering Well' }, { pix: 'patches', tile: true, alt: 'Patches' },
      { pix: 'pixel-stitch', tile: true, alt: 'Pixel Stitch' }, { pix: 'melody-loom', tile: true, alt: 'Melody Loom' },
      { src: LOGOS.Godot, tile: true, alt: 'Godot' }, { src: LOGOS.Threadbare, pixel: true, tile: true, alt: 'Threadbare' },
    ],
  },
}
const h = computed(() => HERO[s.who] ?? HERO.learn)
const OPTIONS = HOME_INTENTS.map((i) => ({ id: i.id, label: i.label, icon: i.icon }))

// Six places on the orbit: x, y the top-left in the frame, w the width there; depth sets blur and float.
const SLOTS = [
  { x: 877, y: 108, w: 62, depth: 'bg', delay: '-1s' },
  { x: 291, y: 460, w: 64, depth: 'bg', delay: '-3s' },
  { x: 215, y: 104, w: 91, depth: 'mid', delay: '-2s' },
  { x: 924, y: 432, w: 105, depth: 'mid', delay: '-4s' },
  { x: 72, y: 258, w: 154, depth: 'fg', delay: '0s' },
  { x: 1022, y: 268, w: 119, depth: 'fg', delay: '-2.5s' },
] as const
const W = 1216
const H = 680
const pos = (x: number, y: number) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` })
// Tiles and icons sit a little smaller than the 3D badges, whose images carry shadow padding.
const width = (w: number, f: Float) => `${((f.src && !f.tile ? w : w * 0.72) / W) * 100}%`
const TAGS = [
  { dot: 'bg-teal-500', x: 87, y: 410 },
  { dot: 'bg-orange-500', x: 1031, y: 392 },
]
const DOTS = [
  { dy: -40, r: 2.2 },
  { dy: -20, r: 3 },
  { dy: 0, r: 3.5, lit: true },
  { dy: 20, r: 3 },
  { dy: 40, r: 2.2 },
]
</script>

<template>
  <section class="hero relative isolate w-full overflow-hidden" aria-labelledby="hero-title">
    <!-- Three soft glows: sun, violet-free sky, aqua. -->
    <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <div class="glow absolute top-[3%] left-[24%] h-[47%] w-[51%] bg-[radial-gradient(closest-side,rgba(255,146,102,0.28),transparent)]" />
      <div class="glow absolute top-[-3%] left-[1%] h-[44%] w-[41%] bg-[radial-gradient(closest-side,rgba(251,180,160,0.32),transparent)]" />
      <div class="glow absolute top-[1%] left-[59%] h-[41%] w-[39%] bg-[radial-gradient(closest-side,rgba(153,226,226,0.30),transparent)]" />
    </div>

    <div class="relative mx-auto w-full max-w-[1216px]">
      <!-- The orbit, its light arcs and the side dots. Decorative; hidden on small screens. -->
      <svg class="pointer-events-none absolute inset-0 hidden size-full lg:block" viewBox="0 0 1216 680" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="hero-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#d6d3d1" stop-opacity="0.9" />
            <stop offset="1" stop-color="#d6d3d1" stop-opacity="0.3" />
          </linearGradient>
          <linearGradient id="hero-arc-a" x1="148" y1="242" x2="324" y2="114" gradientUnits="userSpaceOnUse">
            <stop offset="0" stop-color="#ff6900" stop-opacity="0" />
            <stop offset="1" stop-color="#ff6900" />
          </linearGradient>
          <linearGradient id="hero-arc-b" x1="1070" y1="388" x2="898" y2="514" gradientUnits="userSpaceOnUse">
            <stop offset="0" stop-color="#f43f5e" stop-opacity="0" />
            <stop offset="1" stop-color="#f43f5e" />
          </linearGradient>
        </defs>
        <ellipse cx="608" cy="316" rx="486" ry="248" stroke="url(#hero-ring)" fill="none" />
        <ellipse cx="608" cy="316" rx="392" ry="198" stroke="#a6a09b" stroke-opacity="0.35" stroke-dasharray="1 7" stroke-linecap="round" fill="none" />
        <path class="arc" d="M148 242 A486 248 0 0 1 324 114" stroke="url(#hero-arc-a)" stroke-width="1.6" fill="none" />
        <path class="arc arc-b" d="M1070 388 A486 248 0 0 1 898 514" stroke="url(#hero-arc-b)" stroke-width="1.6" fill="none" />
        <circle class="halo" cx="324" cy="114" r="9" fill="#ff6900" fill-opacity="0.18" />
        <circle cx="324" cy="114" r="3.5" fill="#ff6900" />
        <circle class="halo halo-b" cx="898" cy="514" r="9" fill="#f43f5e" fill-opacity="0.18" />
        <circle cx="898" cy="514" r="3.5" fill="#f43f5e" />
        <g v-for="side in [222, 998]" :key="side">
          <circle v-for="d in DOTS" :key="d.dy" :cx="side" :cy="316 + d.dy" :r="d.r" :fill="d.lit ? (side < 600 ? '#ff6900' : '#f43f5e') : '#a6a09b'" :fill-opacity="d.lit ? 1 : 0.6" />
        </g>
      </svg>

      <!-- What floats on the orbit: it changes with the switcher. -->
      <div class="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
        <div v-for="(sl, i) in SLOTS" :key="i" class="absolute" :class="`skill skill-${sl.depth}`" :style="{ ...pos(sl.x, sl.y), width: width(sl.w, h.floats[i]!), animationDelay: sl.delay }">
          <Transition name="swap" mode="out-in">
            <div :key="`${s.who}-${i}`" class="swap-item" :style="{ transitionDelay: `${i * 45}ms` }">
              <img v-if="h.floats[i]!.src && !h.floats[i]!.tile" :src="h.floats[i]!.src" alt="" class="h-auto w-full" />
              <div v-else class="flex aspect-square w-full items-center justify-center overflow-hidden rounded-[24%] ring-1 ring-black/5" :class="h.floats[i]!.tint ?? 'bg-white'">
                <img v-if="h.floats[i]!.src" :src="h.floats[i]!.src" alt="" class="w-auto max-w-none object-contain" :class="h.floats[i]!.sprite ? 'h-[150%] [image-rendering:pixelated]' : h.floats[i]!.pixel ? 'h-[62%] [image-rendering:pixelated]' : 'h-[62%]'" />
                <PixelIcon v-else-if="h.floats[i]!.pix" :name="h.floats[i]!.pix!" class="size-[58%]" />
                <UIcon v-else :name="h.floats[i]!.icon!" class="size-[50%]" />
              </div>
            </div>
          </Transition>
        </div>
        <Transition v-for="(t, i) in TAGS" :key="i" name="swap" mode="out-in">
          <span :key="`${s.who}-tag-${i}`" class="swap-item absolute flex items-center gap-1.5 rounded-full bg-default/90 px-2.5 py-1 text-xs font-medium whitespace-nowrap text-default ring-1 ring-default" :style="pos(t.x, t.y)">
            <span class="size-1.5 rounded-full" :class="t.dot" />{{ h.tags[i] }}
          </span>
        </Transition>
      </div>

      <!-- The switcher first, then what it changed: headline, line and the one first step. -->
      <div class="relative flex flex-col items-center px-6 pt-14 pb-12 text-center lg:aspect-[1216/680] lg:max-h-[680px] lg:pt-[8.5%] lg:pb-0">
        <p class="text-sm font-medium text-muted">Welcome to the Workshop</p>
        <div class="mt-5 flex flex-wrap items-center justify-center gap-1.5 rounded-3xl bg-default/90 p-2 ring-1 ring-default backdrop-blur-sm sm:rounded-full" role="radiogroup" aria-labelledby="hero-want">
          <span id="hero-want" class="ps-4 pe-2 text-lg font-medium text-highlighted">I want to</span>
          <UButton
            v-for="o in OPTIONS"
            :key="o.id"
            size="xl"
            :icon="o.icon"
            :label="o.label"
            role="radio"
            :aria-checked="s.who === o.id"
            :color="s.who === o.id ? 'primary' : 'neutral'"
            :variant="s.who === o.id ? 'solid' : 'ghost'"
            class="rounded-full px-5 text-lg"
            @click="s.who = o.id"
          />
        </div>
        <Transition name="fade" mode="out-in">
          <div :key="s.who" class="flex flex-col items-center">
            <h1 id="hero-title" class="mt-7 max-w-3xl text-4xl leading-tight text-highlighted md:text-5xl">
              {{ h.title[0] }} <br class="hidden sm:block" /><span class="bg-linear-to-r from-orange-500 via-red-500 to-rose-500 bg-clip-text text-transparent">{{ h.title[1] }}</span>
            </h1>
            <p class="mt-4 max-w-xl text-lg text-muted">{{ h.line }}</p>
            <div class="mt-7 flex flex-col items-center gap-3 sm:flex-row">
              <UButton v-if="h.url" :to="h.url" target="_blank" size="xl" :label="h.cta" trailing-icon="i-lucide-arrow-up-right" class="no-underline" />
              <UButton v-else :to="href(h.to!)" size="xl" :label="h.cta" trailing-icon="i-lucide-arrow-right" class="no-underline" @click="h.act?.()" />
              <UButton :to="href(h.altTo)" size="xl" color="neutral" variant="link" :label="h.alt" class="no-underline" />
            </div>
            <p class="mt-3 text-sm text-muted">{{ h.meta }}</p>
          </div>
        </Transition>
      </div>
    </div>

    <div class="mx-auto h-px max-w-[1120px] bg-linear-to-r from-transparent via-(--ui-border) to-transparent" aria-hidden="true" />
  </section>
</template>

<style scoped>
.hero {
  background-image: linear-gradient(180deg, #faf7f2 0%, #fef4f1 36%, #fefcfb 72%, #ffffff 100%);
}
.glow {
  filter: blur(24px);
}
.skill-bg {
  filter: blur(2.5px);
  opacity: 0.5;
  animation: float 9s ease-in-out infinite;
}
.skill-mid {
  opacity: 0.95;
  animation: float 7s ease-in-out infinite;
}
.skill-fg {
  animation: float 6s ease-in-out infinite;
}
@keyframes float {
  0%,
  100% {
    translate: 0 0;
  }
  50% {
    translate: 0 -8px;
  }
}
.arc {
  stroke-dasharray: 260;
  stroke-dashoffset: 260;
  animation: draw 2.4s ease-out 0.3s forwards;
}
.arc-b {
  animation-delay: 0.9s;
}
@keyframes draw {
  to {
    stroke-dashoffset: 0;
  }
}
.halo {
  transform-box: fill-box;
  transform-origin: center;
  animation: pulse 2.8s ease-in-out infinite;
}
.halo-b {
  animation-delay: -1.4s;
}
@keyframes pulse {
  0%,
  100% {
    transform: scale(0.8);
    opacity: 0.6;
  }
  50% {
    transform: scale(1.35);
    opacity: 1;
  }
}
.swap-enter-active,
.swap-leave-active {
  transition:
    opacity 260ms ease,
    scale 320ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
.swap-leave-active {
  transition-delay: 0ms !important;
}
.swap-enter-from,
.swap-leave-to {
  opacity: 0;
  scale: 0.6;
}
.fade-enter-active,
.fade-leave-active {
  transition:
    opacity 180ms ease,
    translate 220ms ease;
}
.fade-enter-from {
  opacity: 0;
  translate: 0 6px;
}
.fade-leave-to {
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .swap-enter-active,
  .swap-leave-active,
  .fade-enter-active,
  .fade-leave-active {
    transition: none;
  }
  .skill-bg,
  .skill-mid,
  .skill-fg,
  .halo {
    animation: none;
  }
  .arc {
    animation: none;
    stroke-dashoffset: 0;
  }
}
</style>
