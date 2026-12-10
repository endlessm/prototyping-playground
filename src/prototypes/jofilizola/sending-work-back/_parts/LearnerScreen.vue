<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import { SAMPLE, T, TODAY, type Lang } from './copy'
import OpenTag from './OpenTag.vue'
import StatusBadge from './StatusBadge.vue'
import TaskPanel from './TaskPanel.vue'
import UpdateCard from './UpdateCard.vue'
import { useTask, type Scenario } from './useTask'

// The learner's side: their program page with the task list and, over it, the task panel open on Updates (the same
// page and panel as Sharing Task Updates). Sent back is a status of its own, with a banner on top of the updates
// that says who sent it back, what to do next and what happened to the XP; the feedback sits on the submission it
// answers. Feedback that doesn't change the status shows as New feedback. "Today" shows prod's Feedback chip only.
const props = defineProps<{ scenario: Scenario }>()
const { locale } = useI18n()
const lang = computed<Lang>(() => (locale.value === 'es' ? 'es' : 'en'))
const toast = useToast()

const flow = useTask(props.scenario)
const s = flow.s
const today = computed(() => s.mode === 'today')
const unread = computed(() => s.updates.some((u) => u.replies.some((r) => r.unread)))
const updates = computed(() => [...s.updates].reverse())

// The list badge: the status, or New feedback when feedback came without a change of status.
const rowBadge = computed(() => (s.status === 'sentback' && !today.value ? 'sentback' : unread.value ? 'newfeedback' : s.status))

const open = ref(true)
const tab = ref('updates')

// The update form (Sharing Task Updates' form, without its feed question, which is that prototype's subject).
const formOpen = ref(false)
const kind = ref<'progress' | 'submit' | 'help'>('submit')
const body = ref('')
const hasFile = ref(false)
const error = ref<string>()
const formEl = ref<HTMLElement | null>(null)
// Share progress is proposed; today's form has only the other two.
const kindItems = computed(() => [
  ...(today.value ? [] : [{ value: 'progress', label: T.shareProgress[lang.value] }]),
  { value: 'submit', label: T.submitForCompletion[lang.value] },
  { value: 'help', label: T.askHelp[lang.value] },
])

// Add an update starts on Share progress; Submit again, in the sent-back banner, on Submit for completion.
async function startUpdate(start: 'progress' | 'submit' = 'progress') {
  tab.value = 'updates'
  kind.value = today.value ? 'submit' : start
  formOpen.value = true
  await nextTick()
  formEl.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  formEl.value?.querySelector('textarea')?.focus()
}
function send() {
  if (!body.value.trim()) {
    error.value = T.writeUpdate[lang.value]
    return
  }
  flow.markRead()
  flow.addUpdate(kind.value, body.value.trim(), hasFile.value)
  // Submitting is a milestone; any other update is just sent (doc: Strings to rewrite, learners).
  if (kind.value === 'submit') toast.add({ title: T.submitted[lang.value], description: T.submittedNext[lang.value], color: 'success' })
  else toast.add({ title: T.updateSent[lang.value], color: 'success' })
  body.value = ''
  hasFile.value = false
  formOpen.value = false
}
function setOpen(value: boolean) {
  open.value = value
  if (!value) flow.markRead()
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
                <StatusBadge :status="rowBadge" :lang="lang" :today="today" />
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
        <StatusBadge :status="s.status" :lang="lang" :today="today" />
        <StatusBadge v-if="unread && (today || s.status !== 'sentback')" status="newfeedback" :lang="lang" :today="today" />
      </template>
      <template #actions>
        <UButton v-if="!formOpen" size="lg" :label="T.addUpdate[lang]" @click="startUpdate()" />
      </template>

      <template #overview>
        <p class="flex items-center gap-1.5 text-sm text-muted">
          <UIcon name="i-lucide-sparkles" class="size-4 text-primary" />
          {{ (today ? TODAY.rewards : T.xpReward)[lang] }}: {{ T.xpAmount[lang] }}
        </p>
        <p v-if="!today" class="text-sm text-muted">{{ T.xpHint[lang] }}</p>
      </template>

      <template #updates>
        <!-- Proposed: sent back has its own banner, with what to do and what happened to the XP. -->
        <UAlert v-if="!today && s.status === 'sentback'" color="warning" variant="subtle" icon="i-lucide-undo-2" :title="T.sentBackTitle[lang]">
          <template #description>
            <div class="flex flex-col gap-3">
              <p>{{ T.sentBackBody[lang] }}</p>
              <div class="flex items-start gap-2">
                <UIcon name="i-lucide-sparkles" class="mt-0.5 size-4 shrink-0" />
                <p>{{ T.xpBanner[lang] }} <OpenTag :lang="lang" class="ms-1 align-middle" /></p>
              </div>
              <UButton v-if="!formOpen" color="neutral" variant="outline" size="sm" icon="i-lucide-send" :label="T.submitAgain[lang]" class="self-start" @click="startUpdate('submit')" />
            </div>
          </template>
        </UAlert>
        <UAlert v-else-if="!today && unread" color="info" variant="subtle" icon="i-lucide-message-circle" :title="T.feedbackTitle[lang]" />

        <form v-if="formOpen" ref="formEl" class="flex flex-col gap-5" novalidate @submit.prevent="send">
          <URadioGroup v-model="kind" :legend="T.whatToDo[lang]" :items="kindItems" orientation="horizontal" />
          <UFormField :label="T.yourUpdate[lang]" :error="error" required>
            <UTextarea v-model="body" :placeholder="T.placeholder[lang]" :rows="4" autoresize class="w-full" @update:model-value="error = undefined" />
          </UFormField>
          <UFormField :help="T.filesHint[lang]">
            <div class="flex flex-wrap items-center gap-2">
              <span v-if="hasFile" class="flex items-center gap-1.5 rounded-md border border-default bg-default py-1 ps-2 pe-1 text-sm text-default">
                <UIcon name="i-lucide-image" class="size-4 text-muted" />{{ SAMPLE.file }}
                <UButton icon="i-lucide-x" size="xs" color="neutral" variant="ghost" :aria-label="T.removeFile[lang]" @click="hasFile = false" />
              </span>
              <UButton v-else icon="i-lucide-paperclip" color="neutral" variant="outline" size="sm" :label="T.addFile[lang]" @click="hasFile = true" />
            </div>
          </UFormField>
          <div class="flex justify-end gap-2">
            <UButton color="neutral" variant="outline" :label="T.cancel[lang]" @click="formOpen = false" />
            <UButton type="submit" :label="T.send[lang]" />
          </div>
        </form>

        <ol class="flex flex-col gap-4">
          <li v-for="u in updates" :key="u.id">
            <UpdateCard :update="u" viewer="learner" :lang="lang" :mode="s.mode" />
          </li>
        </ol>
      </template>
    </TaskPanel>
  </AppSimplePage>
</template>
