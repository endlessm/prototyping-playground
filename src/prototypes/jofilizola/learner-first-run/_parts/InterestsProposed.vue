<script setup lang="ts">
import { computed } from 'vue'
import { GAMES, LEARN, PROPOSED, pick, type Step } from './copy'

// The interests pop-up, Proposed, built from Nuxt UI as the app's modals are: a UModal with the step's title and
// description in its header, the answers as a two-column UCheckboxGroup of cards, and the buttons in the footer, a
// neutral Skip then the main action. Same steps as the app's pop-up, plus the welcome first and, for teens, the limits
// step last.
const props = defineProps<{ teen: boolean }>()
const step = defineModel<Step | null>('step', { required: true })
const learn = defineModel<string[]>('learn', { required: true })
const games = defineModel<string[]>('games', { required: true })
const emit = defineEmits<{ saved: [] }>()
const i18n = useI18n()
const t = (s: { en: string; es: string }) => pick(s, i18n.locale.value)

const open = computed({
  get: () => step.value !== null,
  set: (v) => {
    if (!v) step.value = null
  },
})

const title = computed(() => {
  if (step.value === 'welcome') return t(PROPOSED.welcomeTitle)
  if (step.value === 'limits') return t(PROPOSED.limitsTitle)
  return t(step.value === 'games' ? PROPOSED.gamesQuestion : PROPOSED.learnQuestion)
})
const description = computed(() => {
  if (step.value === 'welcome') return t(PROPOSED.welcomeText)
  if (step.value === 'limits') return undefined
  return t(step.value === 'games' ? PROPOSED.gamesHint : PROPOSED.learnHint)
})

const choosing = computed(() => step.value === 'learn' || step.value === 'games')
const items = computed(() => (step.value === 'games' ? GAMES : LEARN).map((a) => ({ label: t(a.name), value: a.id })))
const selected = computed({
  get: () => (step.value === 'games' ? games.value : learn.value),
  set: (v: string[]) => {
    if (step.value === 'games') games.value = v
    else learn.value = v
  },
})
const canGoOn = computed(() => !choosing.value || selected.value.length > 0)

// Skipping closes the pop-up; a teen still ends on the limits step.
function skip() {
  step.value = props.teen && step.value !== 'limits' ? 'limits' : null
}
function next() {
  if (step.value === 'welcome') step.value = 'learn'
  else if (step.value === 'learn') step.value = 'games'
  else if (step.value === 'games') {
    emit('saved')
    step.value = props.teen ? 'limits' : null
  } else step.value = null
}
const nextLabel = computed(() => {
  if (step.value === 'limits') return t(PROPOSED.continue)
  return step.value === 'games' ? t(PROPOSED.saveInterests) : i18n.t('next')
})
// The prototype's lab button sits outside the dialog. Clicking it, or its notes, mustn't close the dialog.
const ignoreNotes = (e: Event) => {
  if ((e.target as HTMLElement | null)?.closest?.('[data-prototype-notes]')) e.preventDefault()
}
const keepOpen = { onPointerDownOutside: ignoreNotes, onInteractOutside: ignoreNotes, onFocusOutside: ignoreNotes }
</script>

<template>
  <UModal
    :content="keepOpen"
    v-model:open="open"
    :title="title"
    :description="description"
    :ui="{ overlay: 'z-50', content: 'z-50', header: step === 'limits' ? 'sr-only' : undefined, footer: 'justify-end' }"
  >
    <template v-if="choosing || step === 'limits'" #body>
      <UCheckboxGroup
        v-if="choosing"
        v-model="selected"
        :items="items"
        variant="card"
        :legend="title"
        :ui="{ fieldset: 'grid grid-cols-2 gap-3', legend: 'sr-only' }"
      />
      <div v-else class="flex gap-3">
        <UIcon name="i-lucide-shield" class="mt-0.5 size-5 shrink-0 text-kids" />
        <p class="text-sm text-default">{{ t(PROPOSED.limits) }}</p>
      </div>
    </template>
    <template #footer>
      <UButton v-if="step !== 'limits'" color="neutral" variant="ghost" :label="$t('skip')" @click="skip" />
      <UButton :label="nextLabel" :disabled="!canGoOn" @click="next" />
    </template>
  </UModal>
</template>
