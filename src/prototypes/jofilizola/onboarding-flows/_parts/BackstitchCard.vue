<script setup lang="ts">
import godotIcon from './art/brand/godot-icon.svg'
import musician from './art/community/musician.png'
import storyvore from './art/community/storyvore.png'
import { avatarFor } from './avatars'

// Backstitch on Make (Joana, 15 Dec 2026: "I want Backstitch in the make scene"). From the Figma board: a
// collaborative Godot project, solo with saved versions (version control without Git), or with a team, at the same
// time or taking turns; the team StoryQuest in Core: Threadbare runs in it. The picture is drawn here: a Godot scene
// with three makers' cursors and the latest saved versions. Hosting is done; play and edit links on the game page are
// the next step (board: "Host Backstitch & integrate play/edit links").
const URL = 'https://backstitch.endlessstudios.com/'
const MAKERS = [
  { who: 'luna_builds', color: 'bg-rose-500', ring: 'ring-rose-500', x: 'left-[18%]', y: 'top-[30%]' },
  { who: 'mateo.k', color: 'bg-sky-500', ring: 'ring-sky-500', x: 'left-[62%]', y: 'top-[58%]' },
  { who: 'Rosmery', color: 'bg-amber-500', ring: 'ring-amber-500', x: 'left-[44%]', y: 'top-[16%]' },
]
const VERSIONS = [
  { who: 'mateo.k', what: 'Storyvore chases the player', when: '2 min ago' },
  { who: 'luna_builds', what: 'New musician sprite', when: '20 min ago' },
  { who: 'Rosmery', what: 'Mill dialogue, part 2', when: '1 hour ago' },
]
const MODES = [
  { icon: 'i-lucide-history', title: 'Solo, with saved versions', line: 'Go back to any version. No Git.' },
  { icon: 'i-lucide-users', title: 'Together, at the same time', line: 'See each other’s cursors in the scene.' },
  { icon: 'i-lucide-repeat', title: 'Taking turns', line: 'Pick up where your team left off.' },
]
</script>

<template>
  <UCard variant="bordered" class="overflow-hidden" :ui="{ body: 'grid gap-0 p-0 sm:p-0 lg:grid-cols-[1.1fr_1fr]' }">
    <!-- The drawn editor. -->
    <div class="editor flex flex-col gap-2 p-4" aria-hidden="true">
      <div class="flex items-center gap-2">
        <img :src="godotIcon" alt="" class="size-5" />
        <span class="text-xs font-medium text-white/80">mill_quest.tscn</span>
        <span class="ms-auto flex -space-x-1.5">
          <UAvatar v-for="m in MAKERS" :key="m.who" :src="avatarFor(m.who)" :alt="m.who" size="2xs" class="ring-2" :class="m.ring" />
        </span>
      </div>
      <div class="grid flex-1 grid-cols-[7rem_1fr] gap-2">
        <ul class="flex flex-col gap-1 rounded-md bg-white/5 p-2 text-[11px] text-white/70">
          <li class="text-white">▾ MillQuest</li>
          <li class="ps-3">Player</li>
          <li class="ps-3 text-sky-300">Storyvore</li>
          <li class="ps-3 text-rose-300">Musician</li>
          <li class="ps-3">TileMap</li>
          <li class="ps-3 text-amber-300">Dialogue</li>
        </ul>
        <div class="viewport relative min-h-44 overflow-hidden rounded-md">
          <img :src="musician" alt="" class="absolute top-[16%] left-[10%] w-32 [image-rendering:pixelated]" />
          <img :src="storyvore" alt="" class="absolute top-[42%] left-[52%] w-32 [image-rendering:pixelated]" />
          <span v-for="(m, i) in MAKERS" :key="m.who" class="cursor absolute flex items-start gap-1" :class="[m.x, m.y]" :style="{ animationDelay: `${i * 0.7}s` }">
            <UIcon name="i-lucide-mouse-pointer-2" class="size-4 text-white" />
            <span class="rounded px-1.5 py-0.5 text-[10px] font-medium text-white" :class="m.color">{{ m.who }}</span>
          </span>
        </div>
      </div>
    </div>

    <div class="flex flex-col gap-4 p-5">
      <div class="flex flex-col gap-1">
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-sm font-medium text-muted">Make together in Godot</span>
          <UBadge color="secondary" variant="soft" size="sm" label="Used in Core: Threadbare" />
        </div>
        <h3 class="text-xl text-highlighted">Backstitch</h3>
        <p class="text-sm text-muted">One Godot project your whole team works on in the browser. Every change is saved, so nobody breaks the game.</p>
      </div>
      <ul class="flex flex-col gap-2.5">
        <li v-for="m in MODES" :key="m.title" class="flex items-start gap-3">
          <span class="flex size-8 flex-none items-center justify-center rounded-md bg-elevated"><UIcon :name="m.icon" class="size-4 text-primary" /></span>
          <span class="flex flex-col">
            <span class="text-sm font-medium text-highlighted">{{ m.title }}</span>
            <span class="text-xs text-muted">{{ m.line }}</span>
          </span>
        </li>
      </ul>
      <div class="flex flex-col gap-1.5 rounded-lg bg-muted p-3">
        <span class="text-xs font-medium text-highlighted">Latest saved versions</span>
        <span v-for="v in VERSIONS" :key="v.what" class="flex items-center gap-2 text-xs text-muted">
          <UAvatar :src="avatarFor(v.who)" :alt="v.who" size="3xs" />
          <span class="truncate"><span class="text-default">{{ v.what }}</span> · {{ v.who }}</span>
          <span class="ms-auto flex-none">{{ v.when }}</span>
        </span>
      </div>
      <div class="mt-auto flex flex-wrap gap-2">
        <UButton :href="URL" target="_blank" label="Open Backstitch" trailing-icon="i-lucide-arrow-up-right" class="no-underline" />
        <UButton color="neutral" variant="outline" icon="i-lucide-users" label="Start a team project" />
      </div>
    </div>
  </UCard>
</template>

<style scoped>
/* Godot's own editor colours, so the drawing reads as Godot. */
.editor {
  background-color: #202531;
}
.viewport {
  background-color: #2c3340;
  background-image:
    linear-gradient(rgb(255 255 255 / 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgb(255 255 255 / 0.05) 1px, transparent 1px);
  background-size: 16px 16px;
}
.cursor {
  animation: drift 4s ease-in-out infinite;
}
@keyframes drift {
  0%,
  100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(10px, 6px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cursor {
    animation: none;
  }
}
</style>
