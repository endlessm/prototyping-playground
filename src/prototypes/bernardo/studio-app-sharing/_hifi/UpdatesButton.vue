<script setup lang="ts">
import { ref } from 'vue'
import { incoming as updates } from '../_data/updates'
import Icon from './Icon.vue'
import UpdateCard from './UpdateCard.vue'
import s from './hifi.module.css'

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
const hovering = ref(false)

function press() {
  if (state.value === 'found') {
    state.value = 'pulling'
    hovering.value = false
    setTimeout(() => {
      emit('pulled')
      state.value = 'current'
    }, 1200)
    return
  }
  state.value = 'checking'
  setTimeout(() => (state.value = props.pulled ? 'current' : 'found'), 900)
}
</script>

<template>
  <span :class="s.updates" @mouseenter="hovering = true" @mouseleave="hovering = false">
    <button
      type="button"
      :class="[s.button, state === 'found' && s.primary]"
      :disabled="state === 'checking' || state === 'pulling'"
      @click="press"
    >
      <template v-if="state === 'checking'"><Icon name="loader" :class="s.spin" /> Checking…</template>
      <template v-else-if="state === 'found'"><Icon name="download" /> Get {{ updates.length }} updates</template>
      <template v-else-if="state === 'pulling'"><Icon name="loader" :class="s.spin" /> Getting updates…</template>
      <template v-else-if="state === 'current'"><Icon name="check" style="color: var(--green)" /> Up to date</template>
      <template v-else><Icon name="refresh" /> Check for updates</template>
    </button>
    <div v-if="state === 'found' && (hovering || hover)" :class="s.updatesCard">
      <div :class="s.updatesHead">
        <span :class="s.strong">{{ updates.length }} updates from the team</span>
        <span :class="[s.muted, s.small]">Newest first</span>
      </div>
      <UpdateCard v-for="update in updates" :key="update.title" :update="update" when />
    </div>
  </span>
</template>
