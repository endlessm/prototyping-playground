<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import CheckIcon from './CheckIcon.vue'
import { FLOW_HOME } from './data'
import { useOnboarding } from './useOnboarding'

// The onboarding checklist: one enrollment-scoped component with one state, mounted in two places. On the program
// page it's primary and each item does its thing right there (`act`); on home it's the mirror, and each item links
// into the page where it happens. The last item is always the first win: completing it completes onboarding.
withDefaults(defineProps<{ mirror?: boolean }>(), { mirror: false })
const emit = defineEmits<{ act: [id: string] }>()
const { s, items, doneCount, next } = useOnboarding()

const ROW = 'flex w-full items-center gap-3 rounded-md px-4 py-3 text-left no-underline transition-colors duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none'
const rowClass = (id: string) => [ROW, s.done.includes(id) ? 'cursor-default' : 'bg-elevated hover:bg-accented', next.value?.id === id ? 'ring-1 ring-secondary' : '']
</script>

<template>
  <UCard>
    <template #header>
      <div class="flex items-center justify-between gap-3">
        <h2 class="text-lg text-highlighted">Your first steps</h2>
        <span class="text-sm text-muted">{{ doneCount }} of {{ items.length }}</span>
      </div>
    </template>
    <div class="flex flex-col gap-4">
      <UProgress :model-value="doneCount" :max="items.length" size="sm" :aria-label="`${doneCount} of ${items.length} steps done`" />
      <ol class="flex flex-col gap-2">
        <li v-for="item in items" :key="item.id">
          <component
            :is="mirror && !s.done.includes(item.id) ? PrototypeLink : 'button'"
            v-bind="mirror && !s.done.includes(item.id) ? { to: FLOW_HOME[s.flow!] } : { type: 'button', disabled: s.done.includes(item.id) }"
            :class="rowClass(item.id)"
            @click="!mirror && emit('act', item.id)"
          >
            <CheckIcon :done="s.done.includes(item.id)" :win="item.win" />
            <span class="flex min-w-0 flex-1 flex-col">
              <span class="text-sm font-medium" :class="s.done.includes(item.id) ? 'text-muted line-through' : 'text-highlighted'">{{ item.label }}</span>
              <span v-if="item.hint && !s.done.includes(item.id)" class="text-xs text-muted">{{ item.hint }}</span>
            </span>
            <UBadge v-if="item.win && !s.done.includes(item.id)" color="secondary" variant="soft" size="sm" label="First win" />
            <UIcon v-if="next?.id === item.id" name="i-lucide-arrow-right" class="size-5 flex-none text-primary" aria-hidden="true" />
          </component>
        </li>
      </ol>
    </div>
  </UCard>
</template>
