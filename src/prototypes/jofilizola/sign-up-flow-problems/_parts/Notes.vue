<script setup lang="ts">
import { PrototypeLink, usePrototypeArtifactHref } from '#studio/prototype'
import { DOC, PROTOTYPE, type FlowDef } from './flows'
import { STATE_IDS } from './stateIds'

// The lab button, in the top left corner: which flow and step this is, and the language. Its popover says what changed
// from today on this step, lists the flow's steps, switches between English and Spanish and keeps the flow's open
// questions. Not part of the design.
const props = defineProps<{ flow: FlowDef; index: number }>()
const { locale } = useI18n()
const href = usePrototypeArtifactHref()
const step = computed(() => props.flow.steps[props.index]!)
const lang = computed(() => (locale.value === 'es' ? 'ES' : 'EN'))
const stateHref = (state: string) => `/prototypes/${PROTOTYPE}/artifacts/${STATE_IDS[`${props.flow.view}|${state}`] ?? ''}`
</script>

<template>
  <!-- data-prototype-notes and pointer-events-auto keep the button and its notes usable while a modal is open. -->
  <UPopover :content="{ side: 'bottom', align: 'start', sideOffset: 8 }" :ui="{ content: 'pointer-events-auto z-[60]' }">
    <UButton
      size="md"
      icon="i-lucide-flask-conical"
      :aria-label="`${flow.title}, step ${index + 1}: prototype notes`"
      data-prototype-notes
      class="pointer-events-auto fixed top-3 left-3 z-[60] rounded-full bg-teal-700 text-white shadow-lg hover:bg-teal-800 active:bg-teal-800 focus-visible:outline-teal-700"
    >
      <span class="font-semibold">{{ flow.title }}</span>
      <span class="hidden opacity-80 sm:inline">· {{ index + 1 }}/{{ flow.steps.length }} · {{ lang }}</span>
    </UButton>
    <template #content>
      <div data-prototype-notes class="flex max-h-[75vh] w-96 max-w-[calc(100vw-2rem)] flex-col gap-3 overflow-y-auto p-4">
        <div class="flex flex-col gap-1 rounded-lg bg-teal-100 p-3 text-teal-800">
          <p class="text-sm font-semibold">{{ flow.title }}</p>
          <p class="text-sm">{{ flow.summary }}</p>
        </div>

        <div class="flex items-center justify-between gap-3">
          <p class="text-sm font-semibold text-highlighted">Step {{ index + 1 }} · {{ step.title }}</p>
          <div class="flex gap-1" role="group" aria-label="Language">
            <UButton size="xs" :variant="lang === 'EN' ? 'solid' : 'outline'" color="neutral" label="EN" @click="locale = 'en'" />
            <UButton size="xs" :variant="lang === 'ES' ? 'solid' : 'outline'" color="neutral" label="ES" @click="locale = 'es'" />
          </div>
        </div>

        <dl class="flex flex-col gap-3 text-sm">
          <div>
            <dt class="text-xs font-semibold text-muted">What changed from today</dt>
            <dd>
              <ul class="flex list-disc flex-col gap-1 ps-4 text-default">
                <li v-for="c in step.changed" :key="c">{{ c }}</li>
              </ul>
            </dd>
          </div>
          <div>
            <dt class="text-xs font-semibold text-muted">Steps</dt>
            <dd>
              <ol class="flex flex-col gap-0.5">
                <li v-for="(s, i) in flow.steps" :key="s.key">
                  <span v-if="i === index" class="font-semibold text-highlighted">{{ i + 1 }}. {{ s.title }}</span>
                  <PrototypeLink v-else :to="stateHref(s.state)" class="text-secondary underline-offset-2 hover:underline">
                    {{ i + 1 }}. {{ s.title }}
                  </PrototypeLink>
                </li>
              </ol>
            </dd>
          </div>
          <div v-if="flow.open.length">
            <dt class="text-xs font-semibold text-muted">Open questions</dt>
            <dd>
              <ul class="flex list-disc flex-col gap-1 ps-4 text-default">
                <li v-for="q in flow.open" :key="q">{{ q }}</li>
              </ul>
            </dd>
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
