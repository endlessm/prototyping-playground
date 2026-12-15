<script setup lang="ts">
import { computed } from 'vue'
import { earlier, incoming, type Update } from '../_data/updates'
import s from './wire.module.css'

// The changelog: every shared change that came into this app, newest first, grouped by day, each as
// the same card the updates button shows. Updates not brought in yet aren't here.
const props = defineProps<{ pulled: boolean }>()
defineEmits<{ close: [] }>()

const groups = computed(() => {
  const all: Update[] = [...(props.pulled ? incoming : []), ...earlier]
  const days = new Map<string, Update[]>()
  for (const update of all) {
    const day = /ago$/.test(update.when) ? 'Today' : update.when
    days.set(day, [...(days.get(day) ?? []), update])
  }
  return [...days]
})
</script>

<template>
  <aside :class="s.changelog">
    <div :class="s.row">
      <span :class="s.popoverTitle">Changelog</span>
      <button type="button" :class="[s.button, s.ghost]" aria-label="Close" @click="$emit('close')">✕</button>
    </div>
    <section v-for="[day, updates] in groups" :key="day" :class="s.section">
      <span :class="s.label">{{ day }}</span>
      <div v-for="update in updates" :key="update.title" :class="s.updateItem">
        <span :class="s.label">{{ update.kind }}</span>
        <b>{{ update.title }}</b>
        <span>{{ update.summary }}</span>
        <span :class="[s.muted, s.small]">{{ update.who }} · {{ update.where }}</span>
      </div>
    </section>
  </aside>
</template>
