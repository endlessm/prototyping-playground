<script setup lang="ts">
import { computed } from 'vue'
import { earlier, incoming, type Update } from '../_data/updates'
import Icon from './Icon.vue'
import UpdateCard from './UpdateCard.vue'
import s from './hifi.module.css'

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
      <span :class="s.rowStart"><Icon name="history" :size="18" /><span :class="s.popoverTitle">Changelog</span></span>
      <button type="button" :class="[s.button, s.ghost, s.iconButton]" aria-label="Close" @click="$emit('close')">
        <Icon name="x" />
      </button>
    </div>
    <section v-for="[day, updates] in groups" :key="day" :class="s.section">
      <span :class="s.overline">{{ day }}</span>
      <UpdateCard v-for="update in updates" :key="update.title" :update="update" />
    </section>
  </aside>
</template>
