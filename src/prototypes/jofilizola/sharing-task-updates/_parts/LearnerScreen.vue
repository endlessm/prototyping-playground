<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import { SAMPLE, T, type Lang } from './copy'
import StatusBadge from './StatusBadge.vue'
import TaskPanel from './TaskPanel.vue'
import UpdateDetail from './UpdateDetail.vue'
import UpdateList from './UpdateList.vue'
import UpdateForm from './UpdateForm.vue'
import { hasUnread, markRead, useSharing, type Kind } from './useSharing'

// The learner's side: a stand-in for their program page with the task list and, over it, the task panel open on
// Updates. The Updates tab works as it does today: the list of updates, one update's details with its feedback, or
// the form, which replaces the list. The status shows on the task, in the list and in the panel. Sent back has a
// banner that says who sent it back and what to do next; feedback that leaves the status alone shows as New feedback.
const props = defineProps<{ form?: boolean; sample?: Kind; file?: boolean }>()
const { locale } = useI18n()
const lang = computed<Lang>(() => (locale.value === 'es' ? 'es' : 'en'))
const s = useSharing()

const unread = computed(() => hasUnread(s))
const updates = computed(() => [...s.updates].reverse())
// The list badge: the status, or New feedback when feedback came without a change of status.
const rowBadge = computed(() => (s.status === 'inprogress' && unread.value ? 'newfeedback' : s.status))

const open = ref(true)
const tab = ref('updates')
// What the Updates tab shows: the list, one update, or the form.
const mode = ref<'list' | 'detail' | 'form'>(props.form ? 'form' : 'list')
const selected = ref<number | null>(null)
const current = computed(() => s.updates.find((u) => u.id === selected.value))
const formOpen = computed(() => mode.value === 'form')
// The state's sample text fills the first form only; a later form starts empty.
const prefill = ref(props.form ?? false)
const formEl = ref<HTMLElement | null>(null)

async function startUpdate() {
  tab.value = 'updates'
  mode.value = 'form'
  await nextTick()
  formEl.value?.querySelector('textarea')?.focus()
}
function done() {
  mode.value = 'list'
  prefill.value = false
}
function openUpdate(id: number) {
  selected.value = id
  mode.value = 'detail'
}
// The banner's View feedback opens the update the newest answer is on.
function viewFeedback() {
  const u = [...s.updates].reverse().find((x) => x.replies.length)
  if (u) openUpdate(u.id)
}
function backToList() {
  // Leaving an update's details counts as having read its feedback.
  current.value?.replies.forEach((r) => (r.unread = false))
  mode.value = 'list'
}
function setOpen(value: boolean) {
  open.value = value
  if (!value) markRead(s)
}

onMounted(() => window.scrollTo(0, 0))
</script>

<template>
  <AppSimplePage>
    <div class="mx-auto flex min-h-[70vh] max-w-3xl flex-col gap-6">
      <header class="flex flex-col gap-1">
        <h1 class="text-2xl text-highlighted md:text-3xl">{{ SAMPLE.program }}</h1>
        <p class="text-sm text-muted">{{ SAMPLE.group }}</p>
      </header>
      <section aria-labelledby="your-tasks">
        <h2 id="your-tasks" class="mb-3 text-xs font-semibold text-muted uppercase">{{ T.tasks[lang] }}</h2>
        <UCard :ui="{ body: 'p-0 sm:p-0' }">
          <ul class="divide-y divide-default">
            <li>
              <button
                type="button"
                class="flex w-full items-center gap-3 px-4 py-3 text-start hover:bg-elevated/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary"
                @click="open = true"
              >
                <UIcon name="i-lucide-square-check-big" class="size-5 shrink-0 text-muted" />
                <span class="min-w-0 flex-1 truncate text-sm font-medium text-highlighted">{{ SAMPLE.task }}</span>
                <StatusBadge :status="rowBadge" :lang="lang" />
                <UIcon name="i-lucide-chevron-right" class="size-4 shrink-0 text-dimmed" />
              </button>
            </li>
            <li v-for="name in ['Design and replace character(s)', 'Connect scene to scene']" :key="name">
              <span class="flex w-full items-center gap-3 px-4 py-3">
                <UIcon name="i-lucide-square-check-big" class="size-5 shrink-0 text-muted" />
                <span class="min-w-0 flex-1 truncate text-sm font-medium text-highlighted">{{ name }}</span>
                <UIcon name="i-lucide-chevron-right" class="size-4 shrink-0 text-dimmed" />
              </span>
            </li>
          </ul>
        </UCard>
      </section>
    </div>

    <TaskPanel v-model:tab="tab" :open="open" :lang="lang" :subtitle="T.taskIn[lang]" menu @update:open="setOpen">
      <template #status>
        <StatusBadge :status="s.status" :lang="lang" />
        <StatusBadge v-if="unread && s.status === 'inprogress'" status="newfeedback" :lang="lang" />
      </template>
      <template #actions>
        <UButton v-if="!formOpen && s.status !== 'complete'" size="lg" :label="T.addUpdate[lang]" @click="startUpdate" />
      </template>

      <template #updates>
        <div v-if="mode === 'form'" ref="formEl">
          <UpdateForm :lang="lang" :sample="prefill ? sample : undefined" :file="prefill && file" @done="done" />
        </div>

        <UpdateDetail v-else-if="mode === 'detail' && current" :update="current" viewer="learner" :lang="lang" @back="backToList" />

        <template v-else>
          <UAlert v-if="s.status === 'sentback'" color="warning" variant="subtle" icon="i-lucide-undo-2" :title="T.sentBackTitle[lang]">
            <template #description>
              <div class="flex flex-col gap-3">
                <p>{{ T.sentBackBody[lang] }}</p>
                <div class="flex flex-wrap gap-2">
                  <UButton color="neutral" variant="outline" size="sm" :label="T.viewFeedback[lang]" @click="viewFeedback" />
                  <UButton color="neutral" variant="outline" size="sm" icon="i-lucide-send" :label="T.submitAgain[lang]" @click="startUpdate" />
                </div>
              </div>
            </template>
          </UAlert>
          <UAlert v-else-if="s.status === 'complete'" color="success" variant="subtle" icon="i-lucide-badge-check" :title="T.approvedTitle[lang]" />
          <UAlert
            v-else-if="unread"
            color="info"
            variant="subtle"
            icon="i-lucide-message-circle"
            :title="T.feedbackTitle[lang]"
            :actions="[{ label: T.viewFeedback[lang], color: 'neutral', variant: 'outline', size: 'sm', onClick: viewFeedback }]"
          />

          <UpdateList :updates="updates" viewer="learner" :lang="lang" @open="openUpdate" />
        </template>
      </template>
    </TaskPanel>
  </AppSimplePage>
</template>
