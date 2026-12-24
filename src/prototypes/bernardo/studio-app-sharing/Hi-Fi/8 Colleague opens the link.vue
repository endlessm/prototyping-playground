<!-- @studio-id xen95svjaw80mk6w -->
<!-- The other side: a colleague opens the link in a browser, no app and no install, and comments. -->
<script setup lang="ts">
import Avatar from '../_hifi/Avatar.vue'
import HomeScreen from '../_hifi/HomeScreen.vue'

const files = [
  { name: 'Home', icon: 'i-lucide-app-window' },
  { name: 'Program details', icon: 'i-lucide-app-window' },
  { name: 'Join a cohort', icon: 'i-lucide-app-window' },
  { name: 'Flow', icon: 'i-lucide-pen-tool' },
  { name: 'Brief', icon: 'i-lucide-file-text' },
]
</script>

<template>
  <div class="grid h-screen grid-rows-[44px_60px_minmax(0,1fr)] overflow-hidden bg-default text-default">
    <div class="flex items-center gap-4 border-b border-default bg-muted px-4 text-toned">
      <span class="flex items-center gap-3">
        <UIcon name="i-lucide-arrow-left" class="size-4" />
        <UIcon name="i-lucide-arrow-right" class="size-4 text-dimmed" />
        <UIcon name="i-lucide-rotate-cw" class="size-4" />
      </span>
      <span class="flex h-7 max-w-xl flex-1 items-center gap-2 rounded-full bg-default px-3 text-xs text-muted ring ring-default">
        <UIcon name="i-lucide-lock" class="size-3.5" /> playground.endless.org/p/program-discovery
      </span>
    </div>
    <div class="flex items-center justify-between border-b border-default px-4">
      <span class="flex items-center gap-2.5">
        <Avatar who="Bernardo" />
        <span class="flex flex-col">
          <span class="text-sm font-semibold text-highlighted">Program discovery</span>
          <span class="text-xs text-muted">Shared by Bernardo · version 2 · 5 min ago</span>
        </span>
      </span>
      <span class="flex items-center gap-2">
        <UBadge label="“Shorter join step”" color="neutral" variant="soft" />
        <UButton icon="i-lucide-message-square-plus" label="Comment" color="neutral" variant="outline" />
      </span>
    </div>
    <div class="grid min-h-0 grid-cols-[240px_minmax(0,1fr)_340px]">
      <nav class="flex flex-col gap-0.5 border-e border-default p-3" aria-label="Files">
        <span class="flex items-center justify-between px-2 py-1 text-xs font-medium text-muted">
          Artifacts
          <UBadge label="View only" icon="i-lucide-eye" color="neutral" variant="soft" size="sm" />
        </span>
        <span
          v-for="file in files"
          :key="file.name"
          class="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm"
          :class="file.name === 'Home' ? 'bg-elevated font-medium text-highlighted' : 'text-toned'"
        >
          <UIcon :name="file.icon" class="size-4 text-muted" />
          {{ file.name }}
        </span>
      </nav>
      <div class="min-h-0 overflow-auto bg-muted p-8"><HomeScreen /></div>
      <aside class="flex flex-col gap-3 border-s border-default p-4">
        <span class="flex items-center gap-2 text-sm font-semibold text-highlighted">
          Comments <UBadge label="1" color="neutral" variant="soft" size="sm" />
        </span>
        <div class="flex gap-2.5 rounded-xl border border-default p-3">
          <Avatar who="Jo" />
          <div class="flex flex-col gap-0.5">
            <span class="flex items-baseline gap-1.5">
              <span class="text-sm font-semibold text-highlighted">Jo</span>
              <span class="text-xs text-muted">just now</span>
            </span>
            <span class="text-sm text-default">Love the shorter step. Can the code field come first?</span>
          </div>
        </div>
        <UTextarea placeholder="Add a comment…" :rows="2" autoresize aria-label="Add a comment" />
        <span class="flex items-center gap-1.5 text-xs text-muted"><Avatar who="Bernardo" small /> Bernardo sees this in the app.</span>
      </aside>
    </div>
  </div>
</template>
