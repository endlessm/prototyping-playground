<script setup lang="ts">
import { computed } from 'vue'
import { FACILITATOR, type Entry, type Role, type Status } from './data'

// The task's path so far, read from its history, not a fixed four-step bar: work goes back and forth. A submission can
// be taken back or sent back, and each return is drawn as a step back (in the warning tint, with a return arrow) before the next
// version. The last row is what happens next, dimmed.
const props = defineProps<{ entries: Entry[]; status: Status; viewer: Role }>()

interface Step {
  label: string
  detail?: string
  icon: string
  back?: boolean
  done?: boolean
}

const steps = computed<Step[]>(() => {
  const out: Step[] = []
  const first = props.entries.find((e) => e.by === 'learner')
  if (first) out.push({ label: 'Started', detail: first.at, icon: 'i-lucide-play', done: true })
  for (const e of props.entries) {
    if (e.kind === 'submission') out.push({ label: `Submitted version ${e.version}`, detail: e.at, icon: 'i-lucide-send', done: true })
    if (e.kind === 'unsubmit') out.push({ label: 'Taken back to keep working', detail: e.at, icon: 'i-lucide-undo-2', back: true })
    if (e.kind === 'changes') out.push({ label: 'Changes requested', detail: e.at, icon: 'i-lucide-undo-2', back: true })
    if (e.kind === 'approved') out.push({ label: 'Approved', detail: e.at, icon: 'i-lucide-badge-check', done: true })
  }
  return out
})

const reviewer = computed(() => (props.viewer === 'learner' ? FACILITATOR.name.split(' ')[0] : 'you'))
const next = computed(() => {
  const learner = props.viewer === 'learner'
  return {
    not_started: learner ? 'Start: share work in progress or submit' : 'Waiting for the learner to start',
    in_progress: learner ? 'Submit for completion when it meets the criteria' : 'Waiting for a submission',
    changes_requested: learner ? 'Update your work and resubmit' : 'Waiting for the learner to resubmit',
    in_review: `Review by ${reviewer.value}: approve or request changes`,
    approved: '',
  }[props.status]
})
</script>

<template>
  <ol class="flex flex-col">
    <li v-for="(s, i) in steps" :key="i" class="relative flex gap-3 pb-4">
      <span class="absolute start-[13px] top-7 bottom-0 w-px" :class="s.back ? 'bg-warning/40' : 'bg-accented'" />
      <span
        class="relative flex size-7 flex-none items-center justify-center rounded-full"
        :class="s.back ? 'bg-warning/15 text-warning' : 'bg-inverted text-inverted'"
      >
        <UIcon :name="s.icon" class="size-3.5" />
      </span>
      <div class="flex min-w-0 flex-col pt-0.5">
        <p class="text-sm font-semibold text-highlighted">{{ s.label }}</p>
        <p class="text-xs text-muted">{{ s.detail }}</p>
      </div>
    </li>
    <li v-if="next" class="flex gap-3">
      <span class="flex size-7 flex-none items-center justify-center rounded-full border-2 border-dashed border-accented text-dimmed">
        <UIcon name="i-lucide-arrow-down" class="size-3.5" />
      </span>
      <p class="pt-1 text-sm text-muted">{{ next }}</p>
    </li>
  </ol>
</template>
