<script setup lang="ts">
import { computed } from 'vue'
import { ROLE_NAME, type RoleKey, type Stage } from './copy'
import { GOES_TO, OPEN, TODAY } from './notes'

// Prototype controls: which case this is, what the app does today and what's still open. Not part of the design.
const props = defineProps<{ role: RoleKey | 'several'; stage: Stage }>()
const { locale } = useI18n()

const DOC = 'https://claude.ai/artifact/NkQtxRB4y7qY7JW1YA4gDY'
const STAGE: Record<Stage, string> = { code: 'After a code', today: 'Today' }

const who = computed(() =>
  props.role === 'several' ? 'Leads in four places' : ROLE_NAME[props.role].en,
)
const label = computed(() => `${who.value} · ${locale.value === 'es' ? 'ES' : 'EN'}`)
const role = computed(() => (props.role === 'several' ? null : props.role))

const lines = computed(() => {
  const r = role.value
  const out: { term: string; text: string }[] = []
  if (props.stage === 'today') {
    out.push({ term: 'Shows', text: 'The app on prod, 8 December 2026, with its own English and Spanish strings.' })
    if (r) out.push({ term: 'Today', text: TODAY[r] })
  }
  if (props.stage === 'code' && r) {
    out.push({ term: 'Today', text: TODAY[r] })
    out.push({ term: 'Button', text: `Closes the card here. In the app it opens ${GOES_TO[r]}.` })
  }
  return out
})
const open = computed(() => (role.value ? (OPEN[role.value] ?? []) : [...(OPEN.programManager ?? []), ...(OPEN.gameMentor ?? []).slice(0, 1)]))
</script>

<template>
  <UPopover :content="{ side: 'top', align: 'end', sideOffset: 8 }">
    <UButton color="neutral" size="sm" icon="i-lucide-flask-conical" :label="label" aria-label="Prototype notes" class="fixed end-4 bottom-4 z-40" />
    <template #content>
      <div class="flex w-80 flex-col gap-3 p-4">
        <p class="text-xs font-semibold text-muted uppercase">Prototype · {{ STAGE[stage] }}</p>
        <dl class="flex flex-col gap-2 text-sm">
          <div v-for="line in lines" :key="line.term + line.text">
            <dt class="text-xs font-semibold text-muted">{{ line.term }}</dt>
            <dd class="text-default">{{ line.text }}</dd>
          </div>
          <div v-if="open.length">
            <dt class="text-xs font-semibold text-muted">Open questions</dt>
            <dd>
              <ul class="list-disc ps-4 text-default">
                <li v-for="q in open" :key="q">{{ q }}</li>
              </ul>
            </dd>
          </div>
        </dl>
        <ULink :to="DOC" target="_blank" class="text-sm text-secondary">Copy and translations review, English review tab</ULink>
      </div>
    </template>
  </UPopover>
</template>
