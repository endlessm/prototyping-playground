<script setup lang="ts">
import { computed } from 'vue'
import CodeEntry from './CodeEntry.vue'
import Scaled from './Scaled.vue'
import { canGrow, type AltNode } from './model'

// The alternates Claude made of one part, as a tree: the part as it is on top, each round under the
// alternate it grew from, the line to the one on screen in colour. Clicking one shows it on the
// screen; the bar at the bottom grows more like it or uses it in the next version.
const props = defineProps<{ nodes: AltNode[]; preview: string; part: string }>()
defineEmits<{ preview: [id: string]; more: [id: string]; use: [id: string] }>()

const rows = computed(() => {
  const last = Math.max(...props.nodes.map((n) => n.round))
  return Array.from({ length: last + 1 }, (_, r) => {
    const inRow = props.nodes.filter((n) => n.round === r)
    return r === 0 ? [undefined, inRow[0], undefined] : [inRow[0], inRow[1], inRow[2]]
  })
})
const colOf = (id?: string) => {
  for (const row of rows.value) {
    const c = row.findIndex((n) => n?.id === id)
    if (c >= 0) return c
  }
  return 1
}
const lineage = computed(() => {
  const ids = new Set<string>()
  let node = props.nodes.find((n) => n.id === props.preview)
  while (node) {
    ids.add(node.id)
    node = props.nodes.find((n) => n.id === node!.parent)
  }
  return ids
})
const curve = (from: number, to: number) => {
  const a = from * 100 + 50
  const b = to * 100 + 50
  return `M${a} 0 C${a} 14 ${b} 10 ${b} 24`
}
const links = (r: number) =>
  rows.value[r]!.flatMap((node, c) => (node ? [{ d: curve(colOf(node.parent), c), on: lineage.value.has(node.id) }] : []))
const shown = computed(() => props.nodes.find((n) => n.id === props.preview))
const count = computed(() => props.nodes.filter((n) => n.id !== 'current').length)
</script>

<template>
  <section class="flex min-h-0 flex-col" aria-label="Alternates">
    <span class="flex shrink-0 items-center gap-2 px-1 pb-1 text-sm font-semibold text-highlighted">
      {{ part }}
      <UBadge :label="String(count)" color="neutral" variant="soft" size="sm" />
    </span>
    <div class="min-h-0 flex-1 overflow-auto pt-1 pb-3">
      <template v-for="(row, r) in rows" :key="r">
        <svg v-if="r > 0" class="block h-6 w-full" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
          <path
            v-for="(link, i) in links(r)"
            :key="i"
            :d="link.d"
            fill="none"
            stroke="currentColor"
            :class="link.on ? 'text-secondary' : 'text-dimmed/60'"
            :stroke-width="link.on ? 2 : 1.5"
            vector-effect="non-scaling-stroke"
          />
        </svg>
        <div class="grid grid-cols-3">
          <div v-for="(node, c) in row" :key="c" class="px-1">
            <div
              v-if="node"
              class="relative flex flex-col overflow-hidden rounded-lg bg-default shadow-xs ring transition-shadow motion-reduce:transition-none"
              :class="node.id === preview ? 'ring-2 ring-secondary' : 'ring-default hover:ring-accented'"
            >
              <div class="bg-muted p-1.5">
                <div v-if="node.making" class="grid aspect-[11/6] place-items-center rounded bg-default">
                  <UIcon name="i-lucide-loader-circle" class="size-5 animate-spin text-secondary motion-reduce:animate-none" />
                </div>
                <Scaled v-else :width="440" :height="240" class="rounded bg-default">
                  <div class="p-6"><CodeEntry :base="node.base" :tweaks="node.tweaks" /></div>
                </Scaled>
              </div>
              <span class="flex items-center gap-1 px-2 py-1.5 text-xs font-medium text-highlighted">
                <UIcon v-if="node.used" name="i-lucide-circle-check" class="size-3.5 shrink-0 text-success" />
                <span class="truncate">{{ node.making ? 'Making…' : node.name }}</span>
              </span>
              <button
                v-if="!node.making"
                type="button"
                class="absolute inset-0 rounded-lg focus-visible:outline-2 focus-visible:outline-secondary"
                :aria-label="node.name"
                :aria-pressed="node.id === preview"
                @click="$emit('preview', node.id)"
              />
            </div>
          </div>
        </div>
      </template>
    </div>
    <div v-if="shown" class="flex shrink-0 items-center justify-between gap-2 rounded-xl bg-default p-2.5 shadow-sm ring ring-default">
      <span class="min-w-0 truncate ps-1 text-sm font-medium text-highlighted">{{ shown.name }}</span>
      <span v-if="shown.id === 'current'" class="shrink-0 pe-1 text-xs text-muted">In v03</span>
      <UBadge v-else-if="shown.used" label="Used in v04" icon="i-lucide-circle-check" color="success" variant="soft" />
      <span v-else class="flex shrink-0 items-center gap-1">
        <UButton
          icon="i-lucide-git-branch-plus"
          label="More like this"
          color="neutral"
          variant="outline"
          size="sm"
          :disabled="!canGrow(nodes, shown.id)"
          @click="$emit('more', shown.id)"
        />
        <UButton label="Use in v04" size="sm" :disabled="shown.making" @click="$emit('use', shown.id)" />
      </span>
    </div>
  </section>
</template>
