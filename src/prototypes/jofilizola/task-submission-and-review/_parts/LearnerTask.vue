<script setup lang="ts">
import { computed, ref } from 'vue'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import AppFrame from './AppFrame.vue'
import AttachmentPicker from './AttachmentPicker.vue'
import Celebration from './Celebration.vue'
import History from './History.vue'
import StateJourney from './StateJourney.vue'
import StatusBadge from './StatusBadge.vue'
import TaskXpRewards from './TaskXpRewards.vue'
import { COHORT, FACILITATOR, PROGRAM, TASK, type Attachment, type ScenarioName } from './data'
import { useTaskFlow } from './useTaskFlow'

const props = defineProps<{ scenario: ScenarioName }>()
const flow = useTaskFlow(props.scenario)
const s = flow.s

// One composer, three intents. The learner says what the post is before sending it, so work in progress, a request
// for help and a submission for completion stay different things (today "Need help" carries all work in progress).
type Intent = 'wip' | 'help' | 'submit'
const INTENTS: { value: Intent; label: string; description: string }[] = [
  { value: 'wip', label: 'Share work in progress', description: 'Get feedback. You keep working.' },
  { value: 'help', label: 'Ask for help', description: 'You’re stuck and need a hand.' },
  { value: 'submit', label: 'Submit for completion', description: 'It meets the criteria. Send it for review.' },
]
const intent = ref<Intent>('wip')
const text = ref('')
const files = ref<Attachment[]>([])
const picker = ref<InstanceType<typeof AttachmentPicker>>()
const canSend = computed(() => !!text.value.trim() || files.value.length > 0)
const canWork = computed(() => ['not_started', 'in_progress', 'changes_requested'].includes(s.status))
const SEND_LABEL: Record<Intent, string> = { wip: 'Share with Evelyn', help: 'Ask Evelyn', submit: 'Submit for review' }

function send() {
  if (!canSend.value) return
  const t = text.value.trim()
  const a = files.value.length ? files.value : undefined
  if (!canWork.value) flow.comment('learner', t, a)
  else if (intent.value === 'wip') flow.shareWip(t, a)
  else if (intent.value === 'help') flow.askHelp(t, a)
  else flow.submit(t, a)
  text.value = ''
  files.value = []
  intent.value = 'wip'
}

// Everything shown for sharing comes from what Ben submitted.
const submittedMedia = computed(() => {
  const all = flow.submissions.value.flatMap((e) => e.attachments ?? []).reverse()
  return all.filter((a, i) => all.findIndex((b) => b.name === a.name) === i)
})

const feedbackTitle = computed(
  () => `${FACILITATOR.name} ${s.status === 'changes_requested' ? 'asked for changes' : s.status === 'approved' ? 'approved your work' : 'gave you feedback'}.`,
)

const xpLine = computed(() => {
  if (s.xp === 'granted') return { title: `+${TASK.xp} XP earned`, body: s.policy === 'on_submission' ? 'Granted when you submitted. It stays unless the task is sent back.' : 'Granted when Evelyn approved your work.' }
  if (s.xp === 'pending') return { title: `+${TASK.xp} XP pending`, body: 'You’ll get it when Evelyn approves your work.' }
  return {
    title: `+${TASK.xp} XP`,
    body: s.policy === 'on_submission' ? 'You get it as soon as you submit for completion.' : 'You get it when Evelyn approves your submission.',
  }
})
</script>

<template>
  <AppFrame role="learner" page="programs" :unread="flow.unread.value">
    <AppSimplePage>
      <div class="flex flex-col gap-6">
        <!-- Header -->
        <header class="flex flex-col gap-3">
          <p class="flex flex-wrap items-center gap-1.5 text-sm text-muted">
            <span>{{ PROGRAM }}</span><UIcon name="i-lucide-chevron-right" class="size-4 text-dimmed" /><span>{{ TASK.milestone }}</span>
          </p>
          <div class="flex flex-wrap items-center gap-3">
            <h1 class="text-2xl text-highlighted md:text-4xl">{{ TASK.title }}</h1>
            <StatusBadge :status="s.status" />
          </div>
          <p class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-toned">
            <span class="inline-flex items-center gap-1.5"><UIcon name="i-lucide-calendar" class="size-4 text-dimmed" />Due {{ TASK.due }}</span>
            <span class="inline-flex items-center gap-1.5"><UIcon name="i-lucide-users" class="size-4 text-dimmed" />{{ COHORT }}</span>
            <span class="inline-flex items-center gap-1.5"><UIcon name="i-lucide-sparkles" class="size-4 text-primary" />{{ TASK.xp }} XP</span>
          </p>
        </header>

        <!-- New feedback reaches the learner where they work, and in the avatar's count. -->
        <UAlert
          v-if="flow.unread.value"
          color="info"
          variant="subtle"
          icon="i-lucide-bell-ring"
          :title="feedbackTitle"
          description="Read it at the end of the history."
          orientation="horizontal"
          :actions="[{ label: 'Mark as read', color: 'neutral', variant: 'outline', onClick: () => flow.markRead() }]"
        />

        <div class="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div class="flex min-w-0 flex-col gap-6">
            <!-- The task itself leads: it's what the learner came for. -->
            <UCard as="section" aria-labelledby="the-task" :ui="{ body: 'flex flex-col gap-4' }">
              <div class="flex flex-col gap-2">
                <h2 id="the-task" class="text-xl text-highlighted">What to do</h2>
                <p class="text-base leading-relaxed text-default">{{ TASK.description }}</p>
              </div>
              <div class="flex flex-col gap-2.5">
                <h3 class="text-lg text-highlighted">Done when</h3>
                <ul class="flex flex-col gap-1.5">
                  <li v-for="c in TASK.criteria" :key="c" class="flex items-start gap-2.5 text-base text-default">
                    <UIcon name="i-lucide-circle-check" class="mt-0.5 size-5 flex-none text-dimmed" />{{ c }}
                  </li>
                </ul>
              </div>
            </UCard>

            <section class="flex flex-col gap-4" aria-labelledby="history">
              <h2 id="history" class="text-lg text-highlighted">History</h2>
              <History :entries="s.entries" viewer="learner" />
            </section>

            <Celebration
              v-if="s.xp === 'granted'"
              :approved="s.status === 'approved'"
              :consent="s.consent"
              :shared="!!s.shared"
              :media="submittedMedia"
              @share="flow.share()"
              @request-consent="flow.requestConsent()"
              @grant-consent="flow.grantConsent()"
            />

            <!-- The reply box comes last, like a conversation: what you see at the end is what to answer. -->
            <UCard
              as="section"
              aria-labelledby="your-work"
              :ui="{ body: 'flex flex-col gap-4' }"
              @dragover.prevent
              @drop.prevent="picker?.add($event.dataTransfer?.files)"
            >
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h2 id="your-work" class="text-lg text-highlighted">{{ canWork ? 'Your work' : 'Add a comment' }}</h2>
                <UButton
                  v-if="flow.canUnsubmit.value"
                  size="sm"
                  variant="outline"
                  color="neutral"
                  icon="i-lucide-undo-2"
                  label="Take back to keep working"
                  @click="flow.unsubmit()"
                />
              </div>

              <UAlert
                v-if="s.status === 'changes_requested'"
                color="warning"
                variant="subtle"
                icon="i-lucide-undo-2"
                :title="`Evelyn asked for changes. Update your work, then submit again: it becomes version ${flow.submissions.value.length + 1}.`"
              />
              <UAlert
                v-if="s.status === 'in_review'"
                color="neutral"
                variant="subtle"
                icon="i-lucide-hourglass"
                :title="`Version ${flow.latest.value?.version} is with Evelyn. She usually reviews within 2 school days.${flow.canUnsubmit.value ? ' Until she does, you can take it back.' : ''}`"
              />

              <URadioGroup
                v-if="canWork"
                v-model="intent"
                legend="What are you posting?"
                :items="INTENTS"
                variant="card"
                size="sm"
                orientation="horizontal"
                :ui="{ fieldset: 'flex-col gap-y-2 sm:flex-row', item: 'flex-1', legend: 'mb-2 text-sm text-highlighted' }"
              />

              <UTextarea
                v-model="text"
                :rows="3"
                autoresize
                class="w-full"
                :placeholder="canWork ? 'Describe what you did. Add screenshots or a clip, or drop them here, and link your pull request.' : 'Write a comment'"
              />
              <AttachmentPicker ref="picker" v-model="files" />
              <div class="flex flex-wrap items-center justify-between gap-3">
                <UButton variant="ghost" color="neutral" icon="i-lucide-paperclip" class="-ms-2" label="Add files" @click="picker?.open()" />
                <p class="ms-auto text-xs text-muted">{{ canWork && intent === 'submit' ? 'Check it against “Done when” above before you submit.' : 'Line breaks and links are kept.' }}</p>
                <UButton
                  :color="canWork && intent === 'submit' ? 'primary' : 'neutral'"
                  :variant="canWork && intent === 'submit' ? 'solid' : 'outline'"
                  :disabled="!canSend"
                  :label="canWork ? SEND_LABEL[intent] : $t('comment')"
                  @click="send"
                />
              </div>
            </UCard>
          </div>

          <aside class="flex flex-col gap-4 lg:sticky lg:top-8 lg:self-start">
            <UCard :ui="{ body: 'flex flex-col gap-4' }">
              <div class="flex items-center justify-between gap-2">
                <h2 class="text-sm font-semibold text-highlighted">Progress</h2>
                <StatusBadge :status="s.status" />
              </div>
              <StateJourney :entries="s.entries" :status="s.status" viewer="learner" />
            </UCard>
            <div class="flex flex-col gap-2 px-1 pt-2">
              <TaskXpRewards :rewards="TASK.rewards" :columns="1" />
              <p class="text-xs text-muted"><span class="font-semibold text-highlighted">{{ xpLine.title }}.</span> {{ xpLine.body }}</p>
            </div>
            <UCard v-if="s.grade" :ui="{ body: 'flex flex-col gap-1' }">
              <p class="text-xs font-semibold text-muted uppercase">Grade · version {{ flow.latest.value?.version }}</p>
              <p class="font-heading text-2xl font-semibold text-highlighted">{{ s.grade }}</p>
            </UCard>
          </aside>
        </div>
      </div>
    </AppSimplePage>
  </AppFrame>
</template>
