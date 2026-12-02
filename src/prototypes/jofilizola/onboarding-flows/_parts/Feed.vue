<script setup lang="ts">
import UserAvatar from '~/components/Generic/UserAvatar.vue'
import { FEED } from './data'
import { useOnboarding } from './useOnboarding'

// New & Noteworthy, as the Figma frames draw it. Reading is open to everyone; liking or commenting is a commitment,
// so for a guest it raises the wall.
const { s } = useOnboarding()
const act = () => {
  if (!s.signedIn) s.wall = { kind: 'direct' }
}
</script>

<template>
  <section class="flex flex-col gap-4" aria-labelledby="noteworthy">
    <div class="flex items-center justify-between">
      <h2 id="noteworthy" class="text-lg text-highlighted">New & Noteworthy</h2>
      <UButton size="xs" color="neutral" variant="outline" label="All content" trailing-icon="i-lucide-chevron-down" />
    </div>
    <UCard v-for="p in FEED" :key="p.title" :ui="{ footer: 'py-3 sm:py-3' }">
      <template #header>
        <div class="flex items-center gap-3">
          <UserAvatar :alt="p.who" size="md" />
          <div class="flex flex-col">
            <span class="text-sm font-semibold text-highlighted">{{ p.who }} <span class="font-normal text-muted">· 12 mins ago</span></span>
            <span class="text-xs text-secondary">{{ p.where }}</span>
          </div>
        </div>
      </template>
      <div class="flex flex-col gap-4">
        <img :src="p.art" alt="" class="h-64 w-full rounded-md object-cover" :class="p.pixel ? '[image-rendering:pixelated]' : ''" />
        <div class="flex flex-col gap-1">
          <h3 class="text-lg text-highlighted">{{ p.title }}</h3>
          <p class="text-sm text-default">{{ p.body }}</p>
        </div>
      </div>
      <template #footer>
        <div class="flex items-center gap-2">
          <UButton size="sm" color="neutral" variant="ghost" icon="i-lucide-thumbs-up" :label="$t('like')" @click="act" />
          <UButton size="sm" color="neutral" variant="ghost" icon="i-lucide-message-circle" :label="$t('comment')" @click="act" />
          <span class="ms-auto text-xs text-muted">{{ p.likes }} likes · {{ p.comments }} comments</span>
        </div>
      </template>
    </UCard>
  </section>
</template>
