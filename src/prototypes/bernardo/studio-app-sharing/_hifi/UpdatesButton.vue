<script setup lang="ts">
import { ref } from 'vue'
import { incoming as updates } from '../_data/updates'
import UpdateCard from './UpdateCard.vue'

// The whole update cycle lives on one button: Check for updates → Checking… → Get N updates
// → Getting updates… → Up to date. While it offers updates, resting the pointer on it lists them,
// one card per shared change, stacked newest first.
const props = withDefaults(defineProps<{ state?: 'idle' | 'found' | 'current'; pulled?: boolean; hover?: boolean }>(), {
  state: 'idle',
  pulled: true,
  hover: false,
})
const emit = defineEmits<{ pulled: [] }>()

type State = 'idle' | 'checking' | 'found' | 'pulling' | 'current'
const state = ref<State>(props.state)
const open = ref(props.hover && props.state === 'found')

function press() {
  if (state.value === 'found') {
    state.value = 'pulling'
    open.value = false
    setTimeout(() => {
      emit('pulled')
      state.value = 'current'
    }, 1200)
    return
  }
  state.value = 'checking'
  setTimeout(() => (state.value = props.pulled ? 'current' : 'found'), 900)
}

const labels: Record<State, string> = {
  idle: 'Check for updates',
  checking: 'Checking…',
  found: `Get ${updates.length} updates`,
  pulling: 'Getting updates…',
  current: 'Up to date',
}
const icons: Record<State, string> = {
  idle: 'i-lucide-refresh-cw',
  checking: 'i-lucide-refresh-cw',
  found: 'i-lucide-download',
  pulling: 'i-lucide-download',
  current: 'i-lucide-check',
}
</script>

<template>
  <UPopover v-model:open="open" mode="hover" :open-delay="100" :content="{ align: 'end', sideOffset: 8 }" :disabled="state !== 'found'">
    <UButton
      :icon="icons[state]"
      :label="labels[state]"
      :loading="state === 'checking' || state === 'pulling'"
      :color="state === 'found' ? 'primary' : 'neutral'"
      :variant="state === 'found' ? 'solid' : 'outline'"
      :ui="state === 'current' ? { leadingIcon: 'text-success' } : undefined"
      @click="press"
    />
    <template #content>
      <div data-updates-card class="flex max-h-[70vh] w-96 flex-col gap-2 overflow-auto p-3">
        <span class="flex items-baseline justify-between px-1">
          <span class="text-sm font-semibold text-highlighted">{{ updates.length }} updates from the team</span>
          <span class="text-xs text-muted">Newest first</span>
        </span>
        <UpdateCard v-for="update in updates" :key="update.title" :update="update" when />
      </div>
    </template>
  </UPopover>
</template>
