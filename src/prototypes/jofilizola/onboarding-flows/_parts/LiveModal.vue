<script setup lang="ts">
import { computed } from 'vue'
import { LIVE } from './tasks'

// A live session that hasn't started: the room isn't open yet. It says when it opens, how long until then, who runs
// it and what to bring, and offers Add to calendar (which ticks the checklist's "Join your first live session" in
// this prototype, standing in for joining it on the day).
const open = defineModel<boolean>('open', { required: true })
const props = withDefaults(defineProps<{ n?: number; added?: boolean }>(), { n: 1, added: false })
const emit = defineEmits<{ add: [] }>()
const x = computed(() => LIVE.find((l) => l.n === props.n) ?? LIVE[0]!)
</script>

<template>
  <UModal v-model:open="open" :title="`Session ${x.n} · ${x.title}`" :description="x.when" :ui="{ footer: 'justify-end' }">
    <template #body>
      <div class="flex flex-col gap-5">
        <div class="flex flex-col items-center gap-3 rounded-xl bg-elevated px-6 py-8 text-center">
          <span class="flex size-14 items-center justify-center rounded-full bg-default ring-1 ring-default"><UIcon name="i-lucide-door-closed" class="size-7 text-muted" /></span>
          <p class="font-heading text-xl font-semibold text-highlighted">The room isn’t open yet</p>
          <p class="text-sm text-toned">It opens <span class="font-semibold text-highlighted">{{ x.opens }}</span>, ten minutes before the start.</p>
          <div class="flex items-baseline gap-1.5 pt-1">
            <span class="font-heading text-4xl font-semibold text-highlighted tabular-nums">{{ x.inDays }}</span>
            <span class="text-sm text-muted">days to go</span>
          </div>
        </div>
        <dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
          <dt class="text-muted">With</dt>
          <dd class="text-highlighted">{{ x.with }}, your facilitator</dd>
          <dt class="text-muted">Where</dt>
          <dd class="text-highlighted">Right here: the Join button appears on this page when the room opens</dd>
          <dt class="text-muted">Bring</dt>
          <dd class="text-highlighted">A computer with a browser, and a game you love to talk about</dd>
        </dl>
        <UAlert v-if="added" color="success" variant="subtle" icon="i-lucide-calendar-check" title="It’s in your calendar. We’ll remind you the day before." />
      </div>
    </template>
    <template #footer>
      <UButton color="neutral" variant="outline" :label="$t('close')" @click="open = false" />
      <UButton v-if="!added" icon="i-lucide-calendar-plus" :label="$t('add_to_calendar')" @click="emit('add')" />
    </template>
  </UModal>
</template>
