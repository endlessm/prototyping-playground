<script setup lang="ts">
import { computed } from 'vue'
import { usePrototypeArtifactHref } from '#studio/prototype'
import { DOC, NOTES, SIDE, VIEW_NAME, type ViewKey } from './notes'

// Prototype controls, in the top left corner: Before (today) or After (proposed), each in a colour of its own, then
// the view and the language. Its popover has the problem, what this state shows, what prod does today and what's
// still open. Not part of the design.
const props = defineProps<{ view: ViewKey; title: 'Before' | 'After'; lines?: string[] }>()
const { locale } = useI18n()
const side = computed(() => SIDE[props.title])
const lang = computed(() => (locale.value === 'es' ? 'ES' : 'EN'))
const name = computed(() => VIEW_NAME[props.view])
const note = computed(() => NOTES[props.view])
const href = usePrototypeArtifactHref()
</script>

<template>
  <!-- data-prototype-notes and pointer-events-auto keep the button and its notes usable while a modal is open. -->
  <UPopover :content="{ side: 'bottom', align: 'start', sideOffset: 8 }" :ui="{ content: 'pointer-events-auto z-[60]' }">
    <UButton
      size="md"
      icon="i-lucide-flask-conical"
      :aria-label="`${side.label}: prototype notes`"
      data-prototype-notes
      class="pointer-events-auto fixed top-3 left-3 z-[60] rounded-full shadow-lg"
      :class="side.button"
    >
      <span class="font-semibold">{{ side.label }}</span>
      <span class="hidden opacity-80 sm:inline">· {{ name }} · {{ lang }}</span>
    </UButton>
    <template #content>
      <div data-prototype-notes class="flex max-h-[75vh] w-96 max-w-[calc(100vw-2rem)] flex-col gap-3 overflow-y-auto p-4">
        <div class="flex items-start gap-3 rounded-lg p-3" :class="side.chip">
          <UIcon :name="side.icon" class="mt-0.5 size-5 flex-none" aria-hidden="true" />
          <div class="flex flex-col gap-0.5">
            <p class="text-sm font-semibold">{{ side.label }} · {{ name }} · {{ lang }}</p>
            <p class="text-sm">{{ side.who }}</p>
          </div>
        </div>
        <dl class="flex flex-col gap-3 text-sm">
          <div>
            <dt class="text-xs font-semibold text-muted">Problem</dt>
            <dd class="text-default">{{ note.problem }}</dd>
          </div>
          <div v-if="lines?.length">
            <dt class="text-xs font-semibold text-muted">Shows</dt>
            <dd v-for="l in lines" :key="l" class="text-default">{{ l }}</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold text-muted">Today</dt>
            <dd class="text-default">{{ note.today }}</dd>
          </div>
          <div v-if="note.open?.length">
            <dt class="text-xs font-semibold text-muted">Open questions</dt>
            <dd>
              <ul class="flex list-disc flex-col gap-1 ps-4 text-default">
                <li v-for="q in note.open" :key="q">{{ q }}</li>
              </ul>
            </dd>
          </div>
          <div v-if="note.drafted">
            <dt class="text-xs font-semibold text-muted">Drafted here, not in the doc</dt>
            <dd class="text-default">{{ note.drafted }}</dd>
          </div>
        </dl>
        <div class="flex flex-wrap gap-x-4 gap-y-1">
          <ULink :to="href('Overview')" class="text-sm font-medium text-secondary">Overview</ULink>
          <ULink :to="DOC" target="_blank" class="text-sm text-secondary">Copy and translations review</ULink>
        </div>
      </div>
    </template>
  </UPopover>
</template>
