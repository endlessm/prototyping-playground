<script setup lang="ts">
import { listGroups, quickLabels, type QuickFilters } from './useQuickFilters'

// Magnific's pattern: labels on the left ("All" plus the few things people ask for most), and one Filters button on
// the right that opens every other filter as a list. Active labels are solid neutral buttons, the rest ghost; the
// button counts what's set in the list.
const props = withDefaults(defineProps<{ filters: QuickFilters; search?: boolean }>(), { search: true })
const f = props.filters
</script>

<template>
  <div class="flex flex-col gap-3">
    <div class="flex flex-wrap items-center gap-2">
      <UButton
        size="sm"
        color="neutral"
        :variant="!f.quick.value.length ? 'solid' : 'outline'"
        label="All"
        :aria-pressed="!f.quick.value.length"
        @click="f.quick.value = []"
      />
      <UButton
        v-for="q in quickLabels"
        :key="q.key"
        size="sm"
        color="neutral"
        :variant="f.quick.value.includes(q.key) ? 'solid' : 'outline'"
        :label="q.label"
        :aria-pressed="f.quick.value.includes(q.key)"
        @click="f.toggleQuick(q.key)"
      />

      <div class="ms-auto flex items-center gap-2">
        <UInput v-if="search" v-model="f.search.value" size="sm" icon="i-lucide-search" :placeholder="$t('search')" class="w-48" aria-label="Search programs" />
        <UPopover :content="{ align: 'end' }">
          <UButton size="sm" color="neutral" variant="outline" icon="i-lucide-list-filter" :label="f.listCount.value ? `Filters (${f.listCount.value})` : 'Filters'" />
          <template #content>
            <div class="grid w-[34rem] max-w-[calc(100vw-2rem)] grid-cols-1 gap-x-8 gap-y-5 p-5 sm:grid-cols-2">
              <fieldset v-for="g in listGroups" :key="g.key" class="flex flex-col gap-2">
                <legend class="mb-1 text-sm font-medium text-highlighted">{{ g.label }}</legend>
                <div v-for="o in g.options" :key="o" class="flex items-center justify-between gap-3">
                  <UCheckbox :label="o" :model-value="f.list.value[g.key]!.includes(o)" @update:model-value="f.toggleList(g.key, o)" />
                  <span class="text-xs text-dimmed tabular-nums">{{ f.countOf(g, o) }}</span>
                </div>
              </fieldset>
              <p class="text-xs text-muted sm:col-span-2">From the Endless Access program guides. Every Endless Access program runs in English and Spanish.</p>
            </div>
          </template>
        </UPopover>
      </div>
    </div>

    <div class="flex items-center gap-3" aria-live="polite">
      <span class="text-sm text-muted">{{ f.visible.value.length }} {{ f.visible.value.length === 1 ? 'program' : 'programs' }}</span>
      <UButton v-if="f.active.value" color="neutral" variant="link" size="sm" label="Clear all" @click="f.clear()" />
    </div>
  </div>
</template>
