<script setup lang="ts">
import { computed } from 'vue'
import { earlier, incoming, type Update } from '../_data/updates'
import UpdateCard from './UpdateCard.vue'

// The changelog: every shared change that came into this app, newest first, grouped by day, each as
// the same card the updates button shows. Updates not brought in yet aren't here.
const props = defineProps<{ pulled: boolean }>()
const open = defineModel<boolean>('open', { required: true })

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
  <USlideover v-model:open="open" title="Changelog" description="Everything shared with you, newest first." :ui="{ body: 'flex flex-col gap-5' }">
    <template #body>
      <section v-for="[day, updates] in groups" :key="day" class="flex flex-col gap-2">
        <span class="text-xs font-medium text-muted">{{ day }}</span>
        <UpdateCard v-for="update in updates" :key="update.title" :update="update" />
      </section>
    </template>
  </USlideover>
</template>
