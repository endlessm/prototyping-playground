<script setup lang="ts">
import UserAvatar from '~/components/Generic/UserAvatar.vue'
import Attachments from './Attachments.vue'
import RichText from './RichText.vue'
import { FACILITATOR, LEARNER, type Entry, type Role } from './data'

// The task's whole record, oldest first: work in progress, help requests, each numbered submission, feedback,
// decisions, grade changes and XP. Facilitators asked for "a record of interactions" (Andrea) and for proof of who
// approved what (Justin); learners need to see feedback where they work.
const props = defineProps<{ entries: Entry[]; viewer: Role }>()

const who = (e: Entry) => (e.by === 'learner' ? (props.viewer === 'learner' ? 'You' : LEARNER.name) : props.viewer === 'facilitator' ? 'You' : FACILITATOR.name)
const name = (e: Entry) => (e.by === 'learner' ? LEARNER.name : FACILITATOR.name)

// Each message is a bordered panel; a submission has a heavier border, and requests for help or changes and approvals
// take a tint of their status role.
const PLAIN = 'bg-default border border-default'
const HEAD: Record<Entry['kind'], { icon: string; verb: (e: Entry) => string; tone: string }> = {
  wip: { icon: 'i-lucide-eye', verb: () => 'shared work in progress', tone: PLAIN },
  help: { icon: 'i-lucide-life-buoy', verb: () => 'asked for help', tone: 'bg-warning/10 border border-warning/25' },
  submission: { icon: 'i-lucide-send', verb: (e) => `submitted for completion · version ${e.version}`, tone: 'bg-default border-2 border-accented' },
  unsubmit: { icon: 'i-lucide-undo-2', verb: () => 'took the submission back to keep working', tone: PLAIN },
  comment: { icon: 'i-lucide-message-circle', verb: (e) => (e.by === 'facilitator' ? 'gave feedback' : 'replied'), tone: PLAIN },
  changes: { icon: 'i-lucide-undo-2', verb: () => 'requested changes', tone: 'bg-warning/10 border border-warning/25' },
  approved: { icon: 'i-lucide-badge-check', verb: () => 'approved the task', tone: 'bg-success/10 border border-success/25' },
  grade: {
    icon: 'i-lucide-graduation-cap',
    verb: (e) => (e.previousGrade ? `changed the grade on version ${e.version} from ${e.previousGrade} to ${e.grade}` : `graded version ${e.version}: ${e.grade}`),
    tone: PLAIN,
  },
  xp: { icon: 'i-lucide-sparkles', verb: () => '', tone: PLAIN },
}
const XP_TEXT = { granted: 'XP granted', pending: 'XP pending until approval', withdrawn: 'XP withdrawn while the task is reopened' }
</script>

<template>
  <ol class="flex flex-col gap-4">
    <li v-if="!entries.length">
      <UCard variant="soft" :ui="{ body: 'py-6' }">
        <p class="text-center text-sm text-muted">Nothing yet. Shared work, feedback and submissions will show here.</p>
      </UCard>
    </li>
    <li v-for="e in entries" :key="e.id" class="flex gap-3">
      <!-- System lines and quiet events sit on the timeline without a panel. -->
      <template v-if="e.kind === 'xp'">
        <div class="flex w-8 flex-none justify-center"><UIcon name="i-lucide-sparkles" class="size-4 text-primary" /></div>
        <p class="text-xs text-muted">
          <span class="font-semibold text-highlighted">{{ XP_TEXT[e.xp!] }}</span> · {{ e.at }}
        </p>
      </template>
      <template v-else>
        <UserAvatar :alt="name(e)" size="md" class="flex-none" />
        <div class="flex min-w-0 flex-1 flex-col gap-1.5">
          <p class="flex flex-wrap items-center gap-x-1.5 text-xs text-muted">
            <UIcon :name="HEAD[e.kind].icon" class="size-3.5" />
            <span class="font-semibold text-highlighted">{{ who(e) }}</span>
            <span>{{ HEAD[e.kind].verb(e) }}</span>
            <span>· {{ e.at }}</span>
            <UBadge v-if="e.unread" color="info" variant="soft" size="sm" label="New" />
          </p>
          <div v-if="e.text || e.attachments?.length" class="flex flex-col gap-3 rounded-xl p-3" :class="HEAD[e.kind].tone">
            <RichText v-if="e.text" :text="e.text" />
            <Attachments v-if="e.attachments?.length" :files="e.attachments" />
          </div>
        </div>
      </template>
    </li>
  </ol>
</template>
