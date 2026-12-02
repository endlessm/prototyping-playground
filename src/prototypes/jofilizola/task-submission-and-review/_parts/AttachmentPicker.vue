<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import type { Attachment } from './data'

// Screenshots, clips and builds, added by button or by dropping onto the composer, each previewed before sending:
// images as thumbnails, videos as playable clips, anything else (a zipped build) as a file chip. Files stay in the
// browser as object URLs; nothing is uploaded.
const files = defineModel<Attachment[]>({ default: () => [] })
const input = ref<HTMLInputElement>()
const dragging = ref(false)
const urls: string[] = []

const sizeOf = (n: number) => (n > 1e6 ? `${(n / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1e3))} KB`)

// One update for the whole batch: the model only reflects a change after the parent applies it.
function add(list: FileList | null | undefined) {
  const added: Attachment[] = Array.from(list ?? []).map((f) => {
    const kind = f.type.startsWith('image/') ? 'image' : f.type.startsWith('video/') ? 'video' : 'file'
    const url = kind === 'file' ? undefined : URL.createObjectURL(f)
    if (url) urls.push(url)
    return { name: f.name, kind, url, size: sizeOf(f.size) }
  })
  if (added.length) files.value = [...files.value, ...added]
  if (input.value) input.value.value = ''
}
const remove = (i: number) => (files.value = files.value.filter((_, j) => j !== i))
onBeforeUnmount(() => urls.forEach((u) => URL.revokeObjectURL(u)))

defineExpose({ open: () => input.value?.click(), add })
</script>

<template>
  <div
    class="flex flex-col gap-2"
    @dragover.prevent="dragging = true"
    @dragleave.prevent="dragging = false"
    @drop.prevent="(dragging = false), add($event.dataTransfer?.files)"
  >
    <input ref="input" type="file" multiple accept="image/*,video/*,.zip,.pck,.gif" class="sr-only" tabindex="-1" @change="add(($event.target as HTMLInputElement).files)" />
    <div
      v-if="dragging"
      class="flex h-24 items-center justify-center rounded-lg border-2 border-dashed border-primary bg-primary/10 text-sm font-semibold text-highlighted"
    >
      Drop screenshots, clips or a zipped build
    </div>
    <ul v-if="files.length" class="flex flex-wrap gap-2" aria-label="Files to send">
      <li v-for="(f, i) in files" :key="f.name + i" class="group relative">
        <img v-if="f.kind === 'image'" :src="f.url" :alt="f.name" class="size-24 rounded-lg border border-default object-cover" />
        <video v-else-if="f.kind === 'video'" :src="f.url" muted class="size-24 rounded-lg border border-default bg-inverted object-cover" />
        <div v-else class="flex size-24 flex-col items-center justify-center gap-1 rounded-lg border border-default bg-elevated p-2 text-center">
          <UIcon name="i-lucide-file-archive" class="size-6 text-muted" />
          <span class="line-clamp-2 text-xs break-all text-toned">{{ f.name }}</span>
        </div>
        <span v-if="f.kind === 'video'" class="pointer-events-none absolute inset-0 flex items-center justify-center">
          <UIcon name="i-lucide-play" class="size-6 text-inverted" />
        </span>
        <UButton
          icon="i-lucide-x"
          size="xs"
          color="neutral"
          variant="solid"
          class="absolute -end-2 -top-2"
          :aria-label="`Remove ${f.name}`"
          @click="remove(i)"
        />
      </li>
    </ul>
  </div>
</template>
