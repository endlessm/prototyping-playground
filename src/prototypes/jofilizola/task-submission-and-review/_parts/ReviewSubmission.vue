<script setup lang="ts">
import { computed, ref } from 'vue'
import { usePrototypeArtifactHref } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import UserAvatar from '~/components/Generic/UserAvatar.vue'
import AppFrame from './AppFrame.vue'
import AttachmentPicker from './AttachmentPicker.vue'
import Attachments from './Attachments.vue'
import History from './History.vue'
import RichText from './RichText.vue'
import StateJourney from './StateJourney.vue'
import StatusBadge from './StatusBadge.vue'
import TaskXpRewards from './TaskXpRewards.vue'
import { COHORT, GRADES, LEARNER, PROGRAM, TASK, type Attachment, type Grade, type ScenarioName } from './data'
import { useTaskFlow } from './useTaskFlow'

const props = defineProps<{ scenario: ScenarioName }>()
const href = usePrototypeArtifactHref()
const crumbs = [{ label: 'Reviews', to: href('2 Facilitator/Review queue') }, { label: `${LEARNER.name} · ${TASK.title}` }]
const flow = useTaskFlow(props.scenario)
const s = flow.s

// Feedback, the decision and the grade are three separate controls. Feedback never changes the status; the decision
// does, and only on a submission; the grade belongs to one submitted version and keeps its history when changed.
const feedback = ref('')
const files = ref<Attachment[]>([])
const picker = ref<InstanceType<typeof AttachmentPicker>>()
const decisionNote = ref('')
const gradeChoice = ref<Grade | undefined>(s.grade)
const gradeNote = ref('')

const shown = ref<number | undefined>(flow.latest.value?.version)
const shownSubmission = computed(() => flow.submissions.value.find((e) => e.version === shown.value) ?? flow.latest.value)
const versionItems = computed(() => flow.submissions.value.map((e) => ({ label: `Version ${e.version}`, value: e.version! })))
const lastWip = computed(() => [...s.entries].reverse().find((e) => e.kind === 'wip' || e.kind === 'help'))

const canDecide = computed(() => s.status === 'in_review')
const canGrade = computed(() => !!flow.latest.value && (s.status === 'in_review' || s.status === 'approved'))

function sendFeedback() {
  if (!feedback.value.trim() && !files.value.length) return
  flow.comment('facilitator', feedback.value.trim(), files.value.length ? files.value : undefined)
  feedback.value = ''
  files.value = []
}
function decide(kind: 'approve' | 'changes') {
  const note = decisionNote.value.trim()
  if (kind === 'approve') flow.approve(note || undefined)
  else if (note) flow.requestChanges(note)
  decisionNote.value = ''
}
function saveGrade() {
  if (!gradeChoice.value) return
  flow.setGrade(gradeChoice.value, gradeNote.value.trim())
  gradeNote.value = ''
}

const gradeItems = GRADES.map((g) => ({ label: g, value: g }))

const xpText = computed(() => {
  const when = s.policy === 'on_submission' ? 'on submission' : 'on approval'
  const state = { none: 'not granted', pending: 'pending your approval', granted: 'granted' }[s.xp]
  return { when, state }
})
</script>

<template>
  <AppFrame role="facilitator" page="reviews">
    <AppSimplePage>
      <div class="flex flex-col gap-6">
        <!-- The admin page header's shape: breadcrumb, title with its status, a muted subtitle, over a border. -->
        <header class="flex flex-col gap-4 border-b border-default pb-6">
          <UBreadcrumb :items="crumbs" color="neutral" :ui="{ link: 'no-underline' }" />
          <div class="flex flex-wrap items-center gap-4">
            <UserAvatar :alt="LEARNER.name" size="xl" />
            <div class="flex min-w-0 flex-1 flex-col gap-1">
              <div class="flex flex-wrap items-center gap-3">
                <h1 class="text-2xl text-highlighted lg:text-4xl">{{ LEARNER.name }} · {{ TASK.title }}</h1>
                <StatusBadge :status="s.status" />
              </div>
              <p class="text-sm text-muted">{{ PROGRAM }} · {{ TASK.milestone }} · {{ COHORT }} · Due {{ TASK.due }}</p>
            </div>
          </div>
        </header>

        <UAlert
          v-if="s.helpOpen"
          color="warning"
          variant="subtle"
          icon="i-lucide-life-buoy"
          title="Ben asked for help."
          description="Reply at the end of the history; replying closes the request. There’s nothing to approve yet."
        />

        <div class="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div class="flex min-w-0 flex-col gap-6">
            <!-- The work in front of the reviewer first. -->
            <UCard v-if="shownSubmission" as="section" :ui="{ body: 'flex flex-col gap-3' }">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h2 class="text-lg text-highlighted">Submission</h2>
                <USelect v-if="versionItems.length > 1" v-model="shown" :items="versionItems" size="sm" class="w-36" aria-label="Version" />
              </div>
              <p class="text-xs text-muted">Version {{ shownSubmission.version }} · submitted {{ shownSubmission.at }}</p>
              <RichText :text="shownSubmission.text!" />
              <Attachments v-if="shownSubmission.attachments?.length" :files="shownSubmission.attachments" />
            </UCard>
            <UCard v-else-if="lastWip" as="section" :ui="{ body: 'flex flex-col gap-3' }">
              <h2 class="text-lg text-highlighted">{{ lastWip.kind === 'help' ? 'Help request' : 'Work in progress' }}</h2>
              <p class="text-xs text-muted">Shared {{ lastWip.at }} · not submitted, so it can’t be approved or graded</p>
              <RichText :text="lastWip.text!" />
              <Attachments v-if="lastWip.attachments?.length" :files="lastWip.attachments" />
            </UCard>

            <section class="flex flex-col gap-4" aria-labelledby="history">
              <h2 id="history" class="text-lg text-highlighted">History</h2>
              <History :entries="s.entries" viewer="facilitator" />
            </section>

            <UCard as="section" aria-labelledby="fb" :ui="{ body: 'flex flex-col gap-3' }" @dragover.prevent @drop.prevent="picker?.add($event.dataTransfer?.files)">
              <h2 id="fb" class="text-lg text-highlighted">Give feedback</h2>
              <p class="text-xs text-muted">Feedback doesn’t change the status. Ben is notified. Try Compliment, Coach, Encourage.</p>
              <UTextarea v-model="feedback" :rows="3" autoresize class="w-full" placeholder="What I like about your work is… I think you could improve… I see potential for…" />
              <AttachmentPicker ref="picker" v-model="files" />
              <div class="flex items-center justify-between gap-2">
                <UButton variant="ghost" color="neutral" icon="i-lucide-paperclip" class="-ms-2" label="Add files" @click="picker?.open()" />
                <UButton color="neutral" variant="outline" :disabled="!feedback.trim() && !files.length" :label="s.helpOpen ? 'Reply and close request' : 'Send feedback'" @click="sendFeedback" />
              </div>
            </UCard>
          </div>

          <aside class="flex flex-col gap-4">
            <UCard :ui="{ body: 'flex flex-col gap-4' }">
              <h2 class="text-sm font-semibold text-highlighted">Progress</h2>
              <StateJourney :entries="s.entries" :status="s.status" viewer="facilitator" />
            </UCard>
            <!-- Decision: the screen's one primary action. -->
            <UCard :ui="{ body: 'flex flex-col gap-3' }">
              <h2 class="text-sm font-semibold text-highlighted">Decision</h2>
              <template v-if="canDecide">
                <p class="text-xs text-muted">On version {{ flow.latest.value?.version }}. Requesting changes needs a note.</p>
                <UTextarea v-model="decisionNote" :rows="2" autoresize class="w-full" placeholder="Note to Ben" aria-label="Note to Ben" />
                <div class="flex gap-2">
                  <UButton class="flex-1 justify-center" icon="i-lucide-check" :label="$t('approve')" @click="decide('approve')" />
                  <UButton class="flex-1 justify-center" color="neutral" variant="outline" icon="i-lucide-undo-2" label="Request changes" :disabled="!decisionNote.trim()" @click="decide('changes')" />
                </div>
              </template>
              <p v-else-if="s.status === 'approved'" class="flex items-center gap-2 text-sm text-default"><UIcon name="i-lucide-badge-check" class="size-4 text-success" />Approved. The record shows by whom and when.</p>
              <p v-else-if="s.status === 'changes_requested'" class="text-sm text-toned">Sent back. You’ll decide again when Ben resubmits.</p>
              <p v-else class="text-sm text-toned">Nothing to decide yet: Ben hasn’t submitted for completion.</p>
            </UCard>

            <!-- Grade -->
            <UCard :ui="{ body: 'flex flex-col gap-3' }">
              <div class="flex items-center justify-between gap-2">
                <h2 class="text-sm font-semibold text-highlighted">Grade</h2>
                <UBadge color="neutral" variant="soft" size="sm" label="Sample scale" />
              </div>
              <template v-if="canGrade">
                <p class="text-xs text-muted">For version {{ flow.latest.value?.version }}. You can change it later; the change is recorded.</p>
                <URadioGroup
                  v-model="gradeChoice"
                  :items="gradeItems"
                  legend="Grade"
                  variant="card"
                  size="sm"
                  orientation="horizontal"
                  :ui="{ legend: 'sr-only', fieldset: 'grid grid-cols-2 gap-1.5' }"
                />
                <UInput v-if="s.grade && gradeChoice !== s.grade" v-model="gradeNote" size="sm" placeholder="Why the change? (optional)" aria-label="Why the change? (optional)" />
                <UButton
                  size="sm"
                  class="self-end"
                  color="neutral"
                  variant="outline"
                  :disabled="!gradeChoice || gradeChoice === s.grade"
                  :label="s.grade ? 'Change grade' : 'Save grade'"
                  @click="saveGrade"
                />
              </template>
              <p v-else class="text-sm text-toned">Only a submission for completion can be graded. Work in progress and help requests can’t.</p>
            </UCard>

            <!-- XP -->
            <UCard variant="bordered" :ui="{ body: 'flex flex-col gap-1 sm:p-4' }">
              <p class="flex items-center gap-2 text-sm font-semibold text-highlighted"><UIcon name="i-lucide-sparkles" class="size-4 text-primary" />{{ TASK.xp }} XP · {{ xpText.state }}</p>
              <p class="text-xs text-muted">This cohort grants XP {{ xpText.when }}. Sending work back withdraws it until the next submission.</p>
            </UCard>
            <div class="px-1 pt-2"><TaskXpRewards :rewards="TASK.rewards" :columns="1" /></div>
          </aside>
        </div>
      </div>
    </AppSimplePage>
  </AppFrame>
</template>
