<script setup lang="ts">
import { ref } from 'vue'
import type { Attachment } from './data'

// The files posted with a message: images open full size, a clip plays in place, anything else is a named file.
// Sample clips have no video file, so they show as a poster with their name.
defineProps<{ files: Attachment[] }>()
const open = ref<Attachment | null>(null)
</script>

<template>
  <ul class="flex flex-wrap gap-2">
    <li v-for="f in files" :key="f.name">
      <button
        v-if="f.kind === 'image'"
        type="button"
        class="block overflow-hidden rounded-lg border border-default transition-colors hover:border-accented focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
        :aria-label="`Open ${f.name}`"
        @click="open = f"
      >
        <img :src="f.url" :alt="f.name" class="h-28 w-[200px] object-cover [image-rendering:pixelated]" />
      </button>
      <video v-else-if="f.kind === 'video' && f.url" :src="f.url" controls class="h-28 w-[200px] rounded-lg bg-inverted" />
      <div v-else-if="f.kind === 'video'" class="flex h-28 w-[200px] flex-col items-center justify-center gap-1 rounded-lg bg-inverted text-inverted">
        <UIcon name="i-lucide-circle-play" class="size-8" />
        <span class="text-xs text-inverted">{{ f.name }} · {{ f.size }}</span>
      </div>
      <div v-else class="flex h-28 w-[200px] items-center gap-2 rounded-lg border border-default bg-elevated px-3">
        <UIcon name="i-lucide-file-archive" class="size-6 flex-none text-muted" />
        <span class="min-w-0 text-xs break-all text-default">{{ f.name }}<br /><span class="text-muted">{{ f.size }}</span></span>
      </div>
    </li>
  </ul>
  <UModal :open="!!open" :title="open?.name" :ui="{ content: 'max-w-4xl' }" @update:open="(v) => !v && (open = null)">
    <template #body>
      <img v-if="open" :src="open.url" :alt="open.name" class="w-full rounded-lg [image-rendering:pixelated]" />
    </template>
  </UModal>
</template>
