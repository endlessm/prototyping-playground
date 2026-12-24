<script setup lang="ts">
import Avatar from './Avatar.vue'

// The Versions strip from the view-versions branch: the count, the Next card, then the versions
// newest first with their status icons; the open one carries Pick, Reject and Compare.
// `by` is this prototype's proposal: the branch doesn't show who made a version yet.
type Version = {
  name: string
  status?: 'running' | 'picked' | 'rejected'
  by?: 'Ana' | 'Bernardo'
  open?: boolean
  compared?: boolean
  isNew?: boolean
}

defineProps<{ versions: Version[]; next: { name: string; from: string; direction?: string }; actions?: boolean }>()

const marks = {
  running: { icon: 'i-lucide-circle', class: 'text-dimmed', label: 'In the running' },
  picked: { icon: 'i-lucide-circle-check', class: 'text-success', label: 'Picked' },
  rejected: { icon: 'i-lucide-circle-slash', class: 'text-muted', label: 'Rejected' },
}
</script>

<template>
  <div class="flex flex-col gap-3 border-t border-default bg-default px-4 py-3">
    <div class="flex items-center justify-between">
      <span class="flex items-center gap-2 text-sm font-semibold text-highlighted">
        Versions <UBadge :label="String(versions.length)" color="neutral" variant="soft" size="sm" />
      </span>
      <span class="flex items-center gap-3 text-xs text-muted">
        <span v-for="(mark, key) in marks" :key="key" class="flex items-center gap-1">
          <UIcon :name="mark.icon" class="size-3.5" :class="mark.class" /> {{ mark.label }}
        </span>
      </span>
    </div>
    <div class="-mx-1 flex gap-3 overflow-x-auto px-1 pt-1 pb-1">
      <div class="flex h-[104px] w-40 shrink-0 flex-col gap-1 rounded-xl border border-dashed border-accented p-3">
        <span class="flex items-center gap-1.5 text-sm">
          <UIcon name="i-lucide-plus" class="size-3.5 text-muted" />
          <span class="font-semibold text-highlighted">{{ next.name }}</span>
          <span class="text-muted">Next</span>
        </span>
        <span class="text-xs text-muted">From {{ next.from }}</span>
        <span class="text-xs text-toned">{{ next.direction ?? 'No direction yet' }}</span>
      </div>
      <div v-for="version in versions" :key="version.name" class="flex w-40 shrink-0 flex-col gap-1.5">
        <div
          class="relative flex h-[76px] flex-col gap-1.5 rounded-xl border border-default bg-muted p-2.5"
          :class="[version.open && 'ring-2 ring-primary', version.compared && 'ring-2 ring-secondary']"
        >
          <UBadge v-if="version.isNew" label="New" color="success" variant="soft" size="sm" class="absolute end-1.5 top-1.5" />
          <span class="h-1.5 w-2/5 rounded-full bg-secondary-200" />
          <span class="h-1 w-3/4 rounded-full bg-accented" />
          <span class="flex-1 rounded-md bg-accented/70" :class="version.name === 'v03' ? 'order-none' : 'order-2'" />
          <span class="order-1 h-1 w-1/2 rounded-full bg-accented" />
        </div>
        <div class="flex items-center justify-between">
          <span class="flex items-center gap-1.5 text-sm">
            <UIcon :name="marks[version.status ?? 'running'].icon" class="size-3.5" :class="marks[version.status ?? 'running'].class" />
            <span class="font-medium text-highlighted">{{ version.name }}</span>
            <Avatar v-if="version.by" :who="version.by" small />
          </span>
          <span v-if="version.open && actions" class="flex">
            <UButton icon="i-lucide-circle-check" color="neutral" variant="ghost" size="xs" aria-label="Pick" />
            <UButton icon="i-lucide-circle-slash" color="neutral" variant="ghost" size="xs" aria-label="Reject" />
            <UButton icon="i-lucide-columns-2" color="neutral" variant="ghost" size="xs" aria-label="Compare" />
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
