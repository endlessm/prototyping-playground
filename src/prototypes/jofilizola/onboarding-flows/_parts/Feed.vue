<script setup lang="ts">
import { reactive } from 'vue'
import UserAvatar from '~/components/Generic/UserAvatar.vue'
import { LOGOS, avatarFor } from './avatars'
import { FEED } from './data'
import ReactionButton from './ReactionButton.vue'
import { REACTIONS, type Reaction } from './reactions'
import { useOnboarding } from './useOnboarding'

// New and noteworthy, as the Figma frames draw it. Reading is open to everyone; reacting or commenting is a commitment,
// so for a guest it raises the wall. A guest's reaction plays its animation first and stays picked behind the wall.
const { s } = useOnboarding()
const act = () => {
  if (!s.signedIn) s.wall = { kind: 'direct' }
}
const mine = reactive<Record<string, Reaction | null>>({})
const react = () => {
  if (!s.signedIn) setTimeout(act, 650)
}
/** The reactions already on a post, most used first, with yours on top. */
const shown = (title: string, i: number) => {
  const base = [REACTIONS[i % 3]!, REACTIONS[(i + 1) % 6]!]
  const m = mine[title]
  return (m ? [m, ...base.filter((b) => b.id !== m.id)] : base).slice(0, 3)
}
</script>

<template>
  <section class="flex flex-col gap-4" aria-labelledby="noteworthy">
    <div class="flex items-center justify-between">
      <h2 id="noteworthy" class="text-lg text-highlighted">New and noteworthy</h2>
      <UButton size="sm" color="neutral" variant="ghost" label="All content" trailing-icon="i-lucide-chevron-down" />
    </div>
    <UCard v-for="(p, i) in FEED" :key="p.title" :ui="{ footer: 'py-3 sm:py-3' }">
      <template #header>
        <div class="flex items-center gap-3">
          <span v-if="LOGOS[p.who]" class="flex size-10 flex-none items-center justify-center rounded-lg bg-elevated ring-1 ring-default"><img :src="LOGOS[p.who]" alt="" class="size-8 [image-rendering:pixelated]" /></span>
          <UserAvatar v-else :src="avatarFor(p.who)" :alt="p.who" size="md" />
          <div class="flex flex-col">
            <span class="text-sm font-semibold text-highlighted">{{ p.who }} <span class="font-normal text-muted">· 12 mins ago</span></span>
            <span class="text-xs text-muted">{{ p.where }}</span>
          </div>
        </div>
      </template>
      <div class="flex flex-col gap-4">
        <img :src="p.art" alt="" class="h-64 w-full rounded-md object-cover" :class="p.pixel ? '[image-rendering:pixelated]' : ''" />
        <div class="flex flex-col gap-1">
          <h3 class="text-base text-highlighted">{{ p.title }}</h3>
          <p class="text-sm text-default">{{ p.body }}</p>
        </div>
      </div>
      <template #footer>
        <div class="flex items-center gap-2">
          <ReactionButton v-model="mine[p.title]" @react="react" />
          <UButton size="sm" color="neutral" variant="ghost" icon="i-lucide-message-circle" :label="$t('comment')" @click="act" />
          <span class="ms-auto flex items-center gap-1.5 text-xs text-muted">
            <span class="flex -space-x-1" aria-hidden="true">
              <span v-for="r in shown(p.title, i)" :key="r.id" class="flex size-5 items-center justify-center rounded-full ring-2 ring-default" :class="[r.soft, r.ink]"><UIcon :name="r.icon" class="size-3" /></span>
            </span>
            {{ p.likes + (mine[p.title] ? 1 : 0) }} reactions · {{ p.comments }} comments
          </span>
        </div>
      </template>
    </UCard>
  </section>
</template>
