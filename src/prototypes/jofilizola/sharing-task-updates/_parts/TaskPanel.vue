<script setup lang="ts">
import { computed } from 'vue'
import { SAMPLE, T, type Lang } from './copy'

// The task, in the panel that slides over the page, laid out as the platform draws it today
// (Task/Modal/TaskModal.vue in Task/RightSlideModal.vue): 860px wide and full width on phones, a round close button
// outside the panel's left edge, the task's name and status with the main action on the right, then the tabs over a
// rule with the due date at the end, then the tab's content. Learners and facilitators get the same panel, as on the
// platform (the leader's Task/Leader/TaskProgressModal.vue uses the same RightSlideModal); the subtitle names the
// learner for facilitators. Like the app's panel (z-50), it sits above the app's sticky top bar, which is z-50 too.
const props = defineProps<{ lang: Lang; subtitle: string; title?: string; menu?: boolean }>()
const open = defineModel<boolean>('open', { default: true })
const tab = defineModel<string>('tab', { default: 'updates' })

const { t } = useI18n()
const tabs = computed(() => [
  { value: 'overview', label: T.overview[props.lang], slot: 'overview' as const },
  { value: 'updates', label: T.updates[props.lang], slot: 'updates' as const },
])
// The prototype's lab button sits outside the panel. Clicking it, or its notes, mustn't close the panel.
const ignoreNotes = (e: Event) => {
  if ((e.target as HTMLElement | null)?.closest?.('[data-prototype-notes]')) e.preventDefault()
}
const panelEvents = { onPointerDownOutside: ignoreNotes, onInteractOutside: ignoreNotes, onFocusOutside: ignoreNotes }
const menuItems = computed(() => [{ label: T.stopTask[props.lang], icon: 'i-lucide-log-out' }])
</script>

<template>
  <USlideover
    v-model:open="open"
    :title="title ?? SAMPLE.task"
    :description="subtitle"
    :content="panelEvents"
    :ui="{ overlay: 'z-50', content: 'z-50 max-w-none divide-y-0 overflow-visible md:max-w-[860px]' }"
  >
    <template #content="{ close }">
      <!-- On tablets and up the close button sits outside the panel, as in the app. -->
      <UButton
        icon="i-lucide-x"
        color="neutral"
        variant="outline"
        size="lg"
        :aria-label="t('close')"
        class="absolute top-5 -left-14 hidden rounded-full bg-default shadow-md md:inline-flex"
        @click="close"
      />

      <div class="flex h-full min-h-0 flex-col">
        <header class="flex flex-col gap-4 px-4 pt-5 pb-8 md:flex-row md:items-start md:justify-between md:px-10 md:pt-8 md:pb-12">
          <UButton icon="i-lucide-x" color="neutral" variant="outline" :aria-label="t('close')" class="self-start rounded-full md:hidden" @click="close" />
          <div class="flex min-w-0 flex-col gap-1 md:max-w-2/3">
            <div class="flex min-w-0 flex-wrap items-center gap-2">
              <h2 class="min-w-0 truncate text-xl font-bold text-highlighted">{{ title ?? SAMPLE.task }}</h2>
              <slot name="status" />
            </div>
            <p class="text-sm text-muted">{{ subtitle }}</p>
          </div>
          <div class="flex shrink-0 items-center gap-2">
            <slot name="actions" />
            <UDropdownMenu v-if="menu" :items="menuItems" :content="{ align: 'end' }">
              <UButton icon="i-lucide-ellipsis" color="neutral" variant="ghost" size="lg" :aria-label="T.taskMenu[lang]" />
            </UDropdownMenu>
          </div>
        </header>

        <UTabs
          v-model="tab"
          :items="tabs"
          variant="link"
          class="min-h-0 w-full flex-1 gap-0"
          :ui="{
            list: 'border-b border-default px-4 md:px-10',
            content: 'min-h-0 flex-1 overflow-y-auto p-4 md:p-8',
          }"
        >
          <template #list-trailing>
            <p class="ms-auto hidden items-center gap-2 text-sm text-muted md:flex">
              <UIcon name="i-lucide-calendar" class="size-4 shrink-0" />{{ T.due[lang] }}
            </p>
          </template>
          <template #overview>
            <p class="text-sm text-default">{{ T.brief[lang] }}</p>
          </template>
          <template #updates>
            <div class="flex flex-col gap-5">
              <slot name="updates" />
            </div>
          </template>
        </UTabs>
      </div>
    </template>
  </USlideover>
</template>
