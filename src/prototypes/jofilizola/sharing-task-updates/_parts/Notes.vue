<script setup lang="ts">
import { computed } from 'vue'
import { usePrototypeArtifactHref } from '#studio/prototype'
import { DOC, DRAFTED, OPEN, ROLE, ROLE_OF, TODAY, type ViewKey } from './notes'

// Prototype controls, in the top left corner: whose screen this is (learner or facilitator, each in a colour of its
// own), what this state shows, what the platform does today and what's still open. Not part of the design.
const props = defineProps<{ view: ViewKey; title: string; lines: string[] }>()
const { locale } = useI18n()
const href = usePrototypeArtifactHref()
const role = computed(() => ROLE[ROLE_OF[props.view]])
const lang = computed(() => (locale.value === 'es' ? 'ES' : 'EN'))
</script>

<template>
  <!-- data-prototype-notes and pointer-events-auto keep the button and its notes usable while the task panel, a
       modal, is open. -->
  <UPopover :content="{ side: 'bottom', align: 'start', sideOffset: 8 }" :ui="{ content: 'pointer-events-auto z-[60]' }">
    <UButton
      size="md"
      icon="i-lucide-flask-conical"
      :aria-label="`${role.label}: prototype notes`"
      data-prototype-notes
      class="pointer-events-auto fixed top-3 left-3 z-[60] rounded-full shadow-lg"
      :class="role.button"
    >
      <span class="font-semibold">{{ role.label }}</span>
      <span class="hidden opacity-80 sm:inline">· {{ title }} · {{ lang }}</span>
    </UButton>
    <template #content>
      <div data-prototype-notes class="flex max-h-[75vh] w-96 max-w-[calc(100vw-2rem)] flex-col gap-3 overflow-y-auto p-4">
        <div class="flex items-start gap-3 rounded-lg p-3" :class="role.chip">
          <UIcon :name="role.icon" class="mt-0.5 size-5 flex-none" aria-hidden="true" />
          <div class="flex flex-col gap-0.5">
            <p class="text-sm font-semibold">{{ role.label }} · {{ title }} · {{ lang }}</p>
            <p class="text-sm">{{ role.who }}</p>
          </div>
        </div>
        <dl class="flex flex-col gap-3 text-sm">
          <div v-if="lines.length">
            <dt class="text-xs font-semibold text-muted">Shows</dt>
            <dd v-for="l in lines" :key="l" class="text-default">{{ l }}</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold text-muted">Today</dt>
            <dd class="text-default">{{ TODAY[view] }}</dd>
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
        <div class="flex flex-wrap gap-x-4 gap-y-1">
          <ULink :to="href('Overview')" class="text-sm font-medium text-secondary">Blueprint overview</ULink>
          <ULink :to="DOC" target="_blank" class="text-sm text-secondary">Copy and translations review</ULink>
        </div>
      </div>
    </template>
  </UPopover>
</template>
