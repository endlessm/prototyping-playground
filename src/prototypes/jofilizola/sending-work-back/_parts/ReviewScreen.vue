<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import UserAvatar from '~/components/Generic/UserAvatar.vue'
import { SAMPLE, T, TODAY, type Lang } from './copy'
import OpenTag from './OpenTag.vue'
import StatusBadge from './StatusBadge.vue'
import TaskPanel from './TaskPanel.vue'
import UpdateCard from './UpdateCard.vue'
import { useTask, type Scenario } from './useTask'

// The reviewer's side: the group's To review list and, over it, the same task panel the learner sees, open on
// Updates, with the learner's name under the task (today: Task/Leader/TaskProgressModal.vue, which shows only the
// task's name). The reply box sits on the newest update, the one it answers. On a submission the two outcomes are
// Send back and Approve, each with its own confirmation; anything else gets Send feedback, which never changes the
// status. "Today" keeps prod's Feedback and Approve, where Feedback silently sends a submission back.
const props = defineProps<{ scenario: Scenario; today?: boolean }>()
const { locale, t } = useI18n()
const lang = computed<Lang>(() => (locale.value === 'es' ? 'es' : 'en'))
const toast = useToast()

const flow = useTask(props.scenario, props.today ? 'today' : undefined)
const s = flow.s
const today = computed(() => s.mode === 'today')
const isSubmission = computed(() => s.status === 'inreview')
const updates = computed(() => [...s.updates].reverse())
const newest = computed(() => s.updates.at(-1)?.id)
const isProgress = computed(() => s.updates.at(-1)?.kind === 'progress')

const open = ref(true)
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
async function sendBack() {
  if (await needText(T.writeFeedback[lang.value])) return
  flow.sendBack(feedback.value.trim())
  toast.add({ title: T.sentBackToast[lang.value], color: 'success' })
  feedback.value = ''
}
async function sendFeedback() {
  if (await needText((today.value ? TODAY.emptyError : T.writeFeedback)[lang.value])) return
  flow.sendFeedback(feedback.value.trim())
  toast.add({ title: (today.value ? TODAY.toast : T.feedbackSentToast)[lang.value], color: 'success' })
  feedback.value = ''
}
function approve() {
  flow.approve(feedback.value.trim())
  toast.add({ title: today.value ? t('approved') : T.approvedToast[lang.value], color: 'success' })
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
            <StatusBadge :status="s.status" :lang="lang" :today="today" />
            <UIcon name="i-lucide-chevron-right" class="size-4 shrink-0 text-dimmed" />
          </button>
        </UCard>
      </section>
    </div>

    <TaskPanel v-model:open="open" :lang="lang" :title="today ? undefined : T.reviewTitle[lang]" :subtitle="today ? T.learnerIn[lang] : SAMPLE.group">
      <template #status>
        <StatusBadge :status="s.status" :lang="lang" :today="today" />
      </template>

      <template #overview>
        <p class="flex items-center gap-1.5 text-sm text-muted">
          <UIcon name="i-lucide-sparkles" class="size-4 text-primary" />
          {{ (today ? TODAY.rewards : T.xpReward)[lang] }}: {{ T.xpAmount[lang] }}
        </p>
      </template>

      <template #updates>
        <p v-if="!today && s.status === 'sentback'" class="flex items-center gap-2 text-sm text-muted">
          <UIcon name="i-lucide-hourglass" class="size-4 shrink-0" />{{ T.waiting[lang] }}
        </p>

        <ol class="flex flex-col gap-4">
          <li v-for="u in updates" :key="u.id">
            <UpdateCard :update="u" viewer="facilitator" :lang="lang" :mode="s.mode">
              <!-- The reply box, on the newest update only. -->
              <template v-if="u.id === newest && s.status !== 'complete'">
                <USeparator />
                <UFormField :label="(today ? TODAY.yourFeedback : T.yourFeedback)[lang]" :error="error">
                  <UTextarea
                    ref="field"
                    v-model="feedback"
                    :placeholder="(today ? TODAY.placeholder : T.feedbackPlaceholder)[lang]"
                    :rows="3"
                    autoresize
                    class="w-full"
                    @update:model-value="error = undefined"
                  />
                </UFormField>

                <!-- Today: Feedback and Approve, whatever the update is. -->
                <div v-if="today" class="flex flex-wrap justify-end gap-2">
                  <UButton :label="TODAY.feedbackButton[lang]" @click="sendFeedback" />
                  <UButton v-if="isSubmission" color="success" :label="T.approve[lang]" @click="approve" />
                </div>

                <!-- Proposed, on a submission: two outcomes, each named for what it does. -->
                <template v-else-if="isSubmission">
                  <div class="flex items-start gap-2 text-sm text-muted">
                    <UIcon name="i-lucide-undo-2" class="mt-0.5 size-4 shrink-0" />
                    <p>{{ T.sendBackHint[lang] }} <OpenTag :lang="lang" class="ms-1 align-middle" /></p>
                  </div>
                  <div class="flex flex-wrap justify-end gap-2">
                    <UButton color="neutral" variant="outline" icon="i-lucide-undo-2" :label="T.sendBack[lang]" @click="sendBack" />
                    <UButton icon="i-lucide-check" :label="T.approve[lang]" @click="approve" />
                  </div>
                </template>

                <!-- Proposed, on anything else: feedback only. -->
                <template v-else>
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <p class="flex items-center gap-2 text-sm text-muted">
                      <UIcon name="i-lucide-message-circle" class="size-4 shrink-0" />{{ (isProgress ? T.progressHint : T.feedbackHint)[lang] }}
                    </p>
                    <UButton icon="i-lucide-send" :label="T.sendFeedback[lang]" @click="sendFeedback" />
                  </div>
                </template>
              </template>
            </UpdateCard>
          </li>
        </ol>
      </template>
    </TaskPanel>
  </AppSimplePage>
</template>
