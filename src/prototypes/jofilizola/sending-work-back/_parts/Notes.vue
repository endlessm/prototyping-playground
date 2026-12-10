<script setup lang="ts">
import { computed } from 'vue'
import { DOC, DRAFTED, KEYS, OPEN, TODAY, type ViewKey } from './notes'

// Prototype controls: what this state shows, what prod does today and what's still open. Not part of the design.
const props = defineProps<{ view: ViewKey; title: string; lines: string[] }>()
const { locale } = useI18n()
const label = computed(() => `${props.title} · ${locale.value === 'es' ? 'ES' : 'EN'}`)
</script>

<template>
  <UPopover :content="{ side: 'top', align: 'center', sideOffset: 8 }">
    <UButton color="neutral" size="sm" icon="i-lucide-flask-conical" :label="label" aria-label="Prototype notes" class="fixed bottom-4 left-1/2 z-[60] -translate-x-1/2" />
    <template #content>
      <div class="flex max-h-[70vh] w-96 flex-col gap-3 overflow-y-auto p-4">
        <p class="text-xs font-semibold text-muted uppercase">Prototype · Sending work back</p>
        <dl class="flex flex-col gap-3 text-sm">
          <div v-if="lines.length">
            <dt class="text-xs font-semibold text-muted">Shows</dt>
            <dd v-for="l in lines" :key="l" class="text-default">{{ l }}</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold text-muted">Today</dt>
            <dd class="text-default">{{ TODAY[view] }}</dd>
          </div>
          <div v-if="view === 'review'">
            <dt class="text-xs font-semibold text-muted">Translation keys</dt>
            <dd class="text-default">{{ KEYS }}</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold text-muted">Open questions</dt>
            <dd>
              <ul class="flex list-disc flex-col gap-1 ps-4 text-default">
                <li v-for="q in OPEN" :key="q">{{ q }}</li>
              </ul>
            </dd>
          </div>
          <div>
            <dt class="text-xs font-semibold text-muted">Drafted here</dt>
            <dd class="text-default">{{ DRAFTED }}</dd>
          </div>
        </dl>
        <ULink :to="DOC" target="_blank" class="text-sm text-secondary">Copy and translations review, English review tab</ULink>
      </div>
    </template>
  </UPopover>
</template>
