<script setup lang="ts">
import { computed } from 'vue'
import UserAvatar from '~/components/Generic/UserAvatar.vue'
import { EVENT, MSG, SAMPLE, T, dayLabel, type Lang } from './copy'
import StatusBadge from './StatusBadge.vue'
import { updateStatus, type Reply, type Update } from './useSharing'

// One update's details, laid out as the platform draws it today (Task/Tabs/ProgressITem.vue): a back arrow, the
// update's type and date with its status on the right, the text and files, then a rule and the feedback on it.
// Redrawn with Nuxt UI. Added: who can see the update, with Remove from the feed or Post on the feed for the
// learner; and each answer named for what it did (Feedback sent, Sent back in the warning colour, Approved). The
// facilitator's reply box goes in the default slot, under the feedback.
const props = defineProps<{ update: Update; viewer: 'learner' | 'facilitator'; lang: Lang }>()
const emit = defineEmits<{ back: [] }>()

const facilitator = computed(() => (props.viewer === 'facilitator' ? T.you[props.lang] : SAMPLE.facilitator))
const text = (x: { msg?: keyof typeof MSG; text?: string }) => x.text ?? (x.msg ? MSG[x.msg][props.lang] : '')
const REPLY: Record<Reply['kind'], { icon: string; label: string }> = {
  feedback: { icon: 'i-lucide-message-circle', label: 'text-highlighted' },
  sentback: { icon: 'i-lucide-undo-2', label: 'text-warning' },
  approved: { icon: 'i-lucide-badge-check', label: 'text-success' },
}
</script>

<template>
  <article class="flex flex-col gap-4">
    <header class="flex items-start gap-3">
      <UButton icon="i-lucide-arrow-left" color="neutral" variant="ghost" :aria-label="T.backToUpdates[lang]" class="-ms-2" @click="emit('back')" />
      <div class="flex min-w-0 flex-1 flex-col">
        <h3 class="text-base font-semibold text-highlighted">{{ EVENT[update.kind][lang] }}</h3>
        <p class="text-xs text-muted">{{ viewer === 'facilitator' ? `${SAMPLE.learner} · ` : '' }}{{ dayLabel(update.day, lang) }}</p>
      </div>
      <StatusBadge :status="updateStatus(update)" :lang="lang" />
    </header>

    <p v-if="text(update)" class="text-sm whitespace-pre-line text-default">{{ text(update) }}</p>
    <span v-if="update.file" class="flex items-center gap-1.5 self-start rounded-md border border-default px-2 py-1 text-sm text-default">
      <UIcon name="i-lucide-image" class="size-4 text-muted" />{{ SAMPLE.file }}
    </span>

    <div class="flex flex-wrap items-center justify-between gap-2">
      <p class="flex items-center gap-1.5 text-xs" :class="update.posted ? 'text-secondary' : 'text-muted'">
        <UIcon :name="update.posted ? 'i-lucide-users' : 'i-lucide-lock'" class="size-4 shrink-0" />
        {{ (update.posted ? T.onFeed : T.onlyFacilitators)[lang] }}
      </p>
      <template v-if="viewer === 'learner'">
        <UButton v-if="update.posted" color="neutral" variant="link" size="xs" :label="T.removeFromFeed[lang]" @click="update.posted = false" />
        <UButton v-else color="neutral" variant="link" size="xs" :label="T.postOnFeed[lang]" @click="update.posted = true" />
      </template>
    </div>
    <p v-if="viewer === 'learner' && !update.posted && update.reactions" class="-mt-2 text-xs text-muted">{{ T.reactions[lang](update.reactions) }}</p>

    <template v-if="update.replies.length">
      <USeparator />
      <h4 class="text-sm font-semibold text-highlighted">{{ (viewer === 'learner' ? T.feedbackOnYours : T.feedbackOn)[lang] }}</h4>
      <ul class="flex flex-col gap-5">
        <li v-for="r in update.replies" :key="r.id" class="flex flex-col gap-2">
          <div class="flex flex-wrap items-center gap-2 text-sm">
            <UserAvatar :alt="SAMPLE.facilitator" size="xs" />
            <span class="font-medium text-highlighted">{{ facilitator }}</span>
            <span class="text-muted">{{ dayLabel(r.day, lang) }}</span>
            <span class="flex items-center gap-1 text-xs font-semibold" :class="REPLY[r.kind].label">
              <UIcon :name="REPLY[r.kind].icon" class="size-3.5" />{{ EVENT[r.kind][lang] }}
            </span>
            <UBadge v-if="r.unread && viewer === 'learner'" color="info" variant="soft" size="sm" :label="T.newBadge[lang]" />
          </div>
          <p v-if="text(r)" class="text-sm whitespace-pre-line text-toned">{{ text(r) }}</p>
        </li>
      </ul>
    </template>

    <slot />
  </article>
</template>
