<script setup lang="ts">
import { computed } from 'vue'
import UserAvatar from '~/components/Generic/UserAvatar.vue'
import { EVENT, MSG, SAMPLE, T, TODAY, dayLabel, type Lang } from './copy'
import OpenTag from './OpenTag.vue'
import type { Mode, Reply, Update } from './useTask'

// One update on the task's Updates tab, drawn like Sharing Task Updates' history card: who, what kind of update and
// when, the text and file. Under it, the reviewer's feedback on that update, as the platform shows it (a dashed rule,
// Task/Leader/TaskProgressModalTabs/FeedbackItems.vue), each named for what it did: Sent back, Feedback sent,
// Approved. Sending back takes the warning colour so it can't pass for ordinary feedback. The XP this update gained
// or lost sits at the bottom, marked as an open question. "Today" shows prod's single Feedback label and no XP.
const props = defineProps<{ update: Update; viewer: 'learner' | 'facilitator'; lang: Lang; mode: Mode }>()
const today = computed(() => props.mode === 'today')

const learner = computed(() => (props.viewer === 'learner' ? T.you[props.lang] : SAMPLE.learner))
const reviewer = computed(() => (props.viewer === 'facilitator' ? T.you[props.lang] : SAMPLE.facilitator))
const text = (x: { msg?: keyof typeof MSG; text?: string }) => x.text ?? (x.msg ? MSG[x.msg][props.lang] : '')
const replyLabel = (r: Reply) => (today.value && r.kind !== 'approved' ? TODAY.chip[props.lang] : EVENT[r.kind][props.lang])
const REPLY: Record<Reply['kind'], { icon: string; rule: string; label: string }> = {
  feedback: { icon: 'i-lucide-message-circle', rule: 'border-muted', label: 'text-highlighted' },
  sentback: { icon: 'i-lucide-undo-2', rule: 'border-warning', label: 'text-warning' },
  approved: { icon: 'i-lucide-badge-check', rule: 'border-success', label: 'text-success' },
}
const look = (r: Reply) => (today.value ? REPLY.feedback : REPLY[r.kind])
</script>

<template>
  <UCard variant="outline" :ui="{ body: 'flex flex-col gap-3' }">
    <div class="flex flex-wrap items-center gap-2">
      <UserAvatar :alt="SAMPLE.learner" size="xs" />
      <p class="text-sm font-semibold text-highlighted">{{ learner }}</p>
      <p class="text-sm text-muted">· {{ EVENT[update.kind === 'submit' ? 'submitted' : update.kind][lang] }} · {{ dayLabel(update.day, lang) }}</p>
    </div>
    <p v-if="text(update)" class="text-sm whitespace-pre-line text-default">{{ text(update) }}</p>
    <span v-if="update.file" class="flex items-center gap-1.5 self-start rounded-md border border-default px-2 py-1 text-sm text-default">
      <UIcon name="i-lucide-image" class="size-4 text-muted" />{{ SAMPLE.file }}
    </span>

    <template v-if="update.replies.length">
      <USeparator />
      <p class="text-xs font-semibold text-muted uppercase">{{ (viewer === 'learner' ? T.feedbackOnYours : T.feedbackOn)[lang] }}</p>
      <ul class="flex flex-col gap-4">
        <li v-for="r in update.replies" :key="r.id" class="flex flex-col gap-1.5 border-l-2 border-dashed ps-4" :class="look(r).rule">
          <p class="flex flex-wrap items-center gap-x-1.5 text-xs text-muted">
            <UIcon :name="look(r).icon" class="size-3.5" :class="look(r).label" />
            <span class="font-semibold" :class="look(r).label">{{ replyLabel(r) }}</span>
            <span>· {{ reviewer }} · {{ dayLabel(r.day, lang) }}</span>
            <UBadge v-if="r.unread && viewer === 'learner'" color="info" variant="soft" size="sm" :label="lang === 'es' ? 'Nuevo' : 'New'" />
          </p>
          <p v-if="text(r)" class="text-sm whitespace-pre-line text-toned">{{ text(r) }}</p>
        </li>
      </ul>
    </template>

    <template v-if="!today && update.xp.length">
      <USeparator />
      <ul class="flex flex-col gap-1">
        <li v-for="(x, i) in update.xp" :key="i" class="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
          <UIcon name="i-lucide-sparkles" class="size-4 text-primary" />
          <span class="font-semibold text-highlighted">{{ (x > 0 ? T.xpGranted : T.xpRemoved)[lang] }}</span>
          <OpenTag v-if="i === update.xp.length - 1" :lang="lang" />
        </li>
      </ul>
    </template>

    <slot />
  </UCard>
</template>
