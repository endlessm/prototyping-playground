<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import UserAvatar from '~/components/Generic/UserAvatar.vue'
import { SAMPLE, T, type Lang } from './copy'
import StatusBadge from './StatusBadge.vue'
import TaskPanel from './TaskPanel.vue'
import UpdateDetail from './UpdateDetail.vue'
import UpdateList from './UpdateList.vue'
import { answer, useSharing } from './useSharing'

// The facilitator's side: the group's To review list and, over it, the same task panel the learner sees, open on
// Updates. As today (Task/Leader/TaskProgressModal.vue), the tab lists the updates and one opens its details; the
// reply box sits in the newest update's details, under its feedback, where today a FeedBack/Approval button opens a
// separate form. The panel opens on the newest update, since that's the one to answer. Work in progress gets Send feedback,
// which never changes the status. A submission for completion gets Send back or Approve; sending back needs feedback.
const { locale } = useI18n()
const lang = computed<Lang>(() => (locale.value === 'es' ? 'es' : 'en'))
const toast = useToast()
const s = useSharing()

const updates = computed(() => [...s.updates].reverse())
const newest = computed(() => s.updates.at(-1))
const deciding = computed(() => s.status === 'inreview' && newest.value?.kind === 'final')

const open = ref(true)
const selected = ref<number | null>(s.updates.at(-1)?.id ?? null)
const current = computed(() => s.updates.find((u) => u.id === selected.value))
const feedback = ref('')
const error = ref<string>()
const field = ref<{ textarea?: HTMLTextAreaElement } | null>(null)

onMounted(() => window.scrollTo(0, 0))

async function needText(message: string) {
  if (feedback.value.trim()) return false
  error.value = message
  await nextTick()
  field.value?.textarea?.focus()
  return true
}
async function sendFeedback() {
  if (await needText(T.writeFeedback[lang.value])) return
  answer(s, 'feedback', feedback.value.trim())
  toast.add({ title: T.feedbackSentToast[lang.value], color: 'success' })
  feedback.value = ''
}
async function sendBack() {
  if (await needText(T.writeFirst[lang.value])) return
  answer(s, 'sentback', feedback.value.trim())
  toast.add({ title: T.sentBackToast[lang.value], color: 'success' })
  feedback.value = ''
}
function approve() {
  answer(s, 'approved', feedback.value.trim())
  toast.add({ title: T.approvedToast[lang.value], color: 'success' })
  feedback.value = ''
}
</script>

<template>
  <AppSimplePage>
    <div class="mx-auto flex min-h-[70vh] max-w-3xl flex-col gap-6">
      <header class="flex flex-col gap-1">
        <h1 class="text-2xl text-highlighted md:text-3xl">{{ SAMPLE.group }}</h1>
        <p class="text-sm text-muted">{{ SAMPLE.program }}</p>
      </header>
      <section aria-labelledby="to-review">
        <h2 id="to-review" class="mb-3 text-xs font-semibold text-muted uppercase">{{ T.toReview[lang] }}</h2>
        <UCard :ui="{ body: 'p-0 sm:p-0' }">
          <button
            type="button"
            class="flex w-full items-center gap-3 px-4 py-3 text-start hover:bg-elevated/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary"
            @click="open = true"
          >
            <UserAvatar :alt="SAMPLE.learner" size="sm" />
            <span class="flex min-w-0 flex-1 flex-col">
              <span class="truncate text-sm font-medium text-highlighted">{{ SAMPLE.learner }}</span>
              <span class="truncate text-xs text-muted">{{ SAMPLE.task }}</span>
            </span>
            <StatusBadge :status="s.status" :lang="lang" />
            <UIcon name="i-lucide-chevron-right" class="size-4 shrink-0 text-dimmed" />
          </button>
        </UCard>
      </section>
    </div>

    <TaskPanel v-model:open="open" :lang="lang" :title="T.reviewTitle[lang]" :subtitle="T.learnerIn[lang]">
      <template #status>
        <StatusBadge :status="s.status" :lang="lang" />
      </template>

      <template #updates>
        <UpdateDetail v-if="current" :update="current" viewer="facilitator" :lang="lang" @back="selected = null">
          <!-- The reply box, on the newest update only. -->
          <template v-if="current.id === newest?.id && s.status !== 'complete'">
            <USeparator />
            <p class="flex items-start gap-2 text-sm text-muted">
              <UIcon :name="deciding ? 'i-lucide-flag' : 'i-lucide-message-circle'" class="mt-0.5 size-4 shrink-0" />
              {{ (deciding ? T.decideHint : T.feedbackHint)[lang] }}
            </p>
            <UFormField :label="T.yourFeedback[lang]" :help="deciding ? T.feedbackFieldHint[lang] : undefined" :error="error">
              <UTextarea
                ref="field"
                v-model="feedback"
                :placeholder="T.feedbackPlaceholder[lang]"
                :rows="3"
                autoresize
                class="w-full"
                @update:model-value="error = undefined"
              />
            </UFormField>
            <div v-if="deciding" class="flex flex-wrap justify-end gap-2">
              <UButton color="neutral" variant="outline" icon="i-lucide-undo-2" :label="T.sendBack[lang]" @click="sendBack" />
              <UButton icon="i-lucide-check" :label="T.approve[lang]" @click="approve" />
            </div>
            <div v-else class="flex justify-end">
              <UButton :label="T.sendFeedback[lang]" @click="sendFeedback" />
            </div>
          </template>
        </UpdateDetail>

        <template v-else>
          <p v-if="s.status === 'sentback'" class="flex items-center gap-2 text-sm text-muted">
            <UIcon name="i-lucide-hourglass" class="size-4 shrink-0" />{{ T.waiting[lang] }}
          </p>
          <UpdateList :updates="updates" viewer="facilitator" :lang="lang" @open="selected = $event" />
        </template>
      </template>
    </TaskPanel>
  </AppSimplePage>
</template>
