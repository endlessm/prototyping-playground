<script setup lang="ts">
import { computed } from 'vue'
import { GAMES, LEARN, pick, type Interest, type Step } from './copy'

// The interests pop-up as it is today, redrawn from the app's UserInfo/interestsQuestionsModal.vue, ModalTemplate.vue
// and Question.vue (none is copied into the system): a 434px white dialog with a round close button outside it, each
// question as a heading and a grey line, the answers as two columns of outlined toggles, and Skip and Next at the
// bottom. Like the app's legacy modal, it sits above the sidebar. Next on the last question saves and closes.
// The Proposed pop-up is InterestsProposed.vue.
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
const answers = computed<Interest[]>(() => (step.value === 'games' ? GAMES : LEARN))
const selected = computed(() => (step.value === 'games' ? games : learn))
const canGoOn = computed(() => selected.value.value.length > 0)
const questionKey = computed(() => (step.value === 'games' ? 'what_are_your_game_interests' : 'what_do_you_want_to_learn'))

function toggle(id: string) {
  const list = selected.value
  list.value = list.value.includes(id) ? list.value.filter((x) => x !== id) : [...list.value, id]
}
function next() {
  if (step.value === 'learn') step.value = 'games'
  else {
    emit('saved')
    step.value = null
  }
}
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
    :title="i18n.t(questionKey)"
    :ui="{ overlay: 'z-50', content: 'z-50 max-w-[434px] rounded-2xl overflow-visible ring-0', header: 'sr-only', body: 'p-6 sm:p-6' }"
  >
    <template #body>
      <button
        type="button"
        aria-label="Close"
        class="absolute top-1 -right-12 flex size-10 items-center justify-center rounded-full bg-white max-md:hidden"
        @click="open = false"
      >
        <UIcon name="i-lucide-x" class="size-3 text-gray-dark" />
      </button>

      <p class="mt-5 mb-4 flex flex-none grow-0 items-center font-medium text-h5 leading-h5 text-gray-dark max-md:text-h6 max-md:leading-h6">
        {{ $t(questionKey) }}
      </p>
      <p class="mb-5 font-normal text-title leading-title text-gray-secondry">
        {{ $t(step === 'games' ? 'pick_one_or_more_game_type' : 'pick_one_or_more_topics') }}
      </p>
      <div class="m-auto grid w-full grid-cols-2 gap-x-[15px]">
        <button
          v-for="a in answers"
          :key="a.id"
          type="button"
          :aria-pressed="selected.value.includes(a.id)"
          class="my-2.5 flex-auto cursor-pointer rounded-2xl border-2 bg-transparent py-4 text-center font-bold text-caption-2 leading-caption-2 uppercase"
          :class="selected.value.includes(a.id) ? 'border-[#f26522] text-[#f26522]' : 'border-[#a9a9be] text-[#a9a9be]'"
          @click="toggle(a.id)"
        >
          {{ t(a.name) }}
        </button>
      </div>

      <div class="flex justify-end pt-[30px]">
        <button type="button" class="tailwind-btn tailwind-btn-transparent border-gray-button px-4 py-3.25" @click="open = false">
          {{ $t('skip') }}
        </button>
        <button type="button" class="tailwind-btn tailwind-btn-orange ml-2 px-4 py-3.25" :disabled="!canGoOn" @click="next">
          {{ $t('next') }}
        </button>
      </div>
    </template>
  </UModal>
</template>
