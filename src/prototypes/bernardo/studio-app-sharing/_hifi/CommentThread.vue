<script setup lang="ts">
import { ref } from 'vue'
import type { Thread } from '../_data/comments'
import Avatar from './Avatar.vue'
import ClaudeMark from './ClaudeMark.vue'

// One thread: the first message, its replies (Claude's included), Reply, Resolve, and the hand-off
// to Claude. Collapsed, it shows only the latest reply. `busy` shows Claude working on it.
// `floating` is the bubble beside a pin: it adds Open in Comments and Close.
export type Reply = { from: 'you' | 'claude'; text: string }

const props = withDefaults(
  defineProps<{ thread: Thread; compact?: boolean; replies?: Reply[]; busy?: boolean; floating?: boolean }>(),
  { replies: () => [] },
)
const emit = defineEmits<{
  claude: [n: number]
  reply: [n: number, text: string, toClaude: boolean]
  panel: [n: number]
  close: []
}>()
const draft = ref('')
// Claude is opt-in per message: a comment goes to people unless the sparkles toggle is on.
const toClaude = ref(false)

function send() {
  const text = draft.value.trim()
  if (!text && !toClaude.value) return
  if (text) emit('reply', props.thread.n, text, toClaude.value)
  if (toClaude.value && !props.replies.some((r) => r.from === 'claude')) emit('claude', props.thread.n)
  draft.value = ''
}
</script>

<template>
  <div
    class="flex min-w-0 flex-col gap-3 rounded-xl border border-default bg-default p-3"
    :class="floating && 'shadow-lg'"
  >
    <div class="flex items-center justify-between gap-2">
      <span class="flex min-w-0 items-center gap-2">
        <span class="grid size-5 shrink-0 place-items-center rounded-full rounded-bl-sm bg-info text-[11px] font-semibold text-white">
          {{ thread.n }}
        </span>
        <span class="truncate text-xs text-muted">{{ thread.target }}</span>
      </span>
      <span class="flex shrink-0 items-center">
        <UTooltip text="Resolve">
          <UButton icon="i-lucide-circle-check" color="neutral" variant="ghost" size="xs" aria-label="Resolve" @click.stop />
        </UTooltip>
        <template v-if="floating">
          <UTooltip text="Open in Comments">
            <UButton
              icon="i-lucide-panel-right"
              color="neutral"
              variant="ghost"
              size="xs"
              aria-label="Open in Comments"
              @click.stop="$emit('panel', thread.n)"
            />
          </UTooltip>
          <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" aria-label="Close comment" @click.stop="$emit('close')" />
        </template>
      </span>
    </div>
    <div class="flex gap-2.5">
      <Avatar :who="thread.who" />
      <div class="flex min-w-0 flex-col gap-0.5">
        <span class="flex items-baseline gap-1.5">
          <span class="text-sm font-semibold text-highlighted">{{ thread.who }}</span>
          <span class="text-xs text-muted">{{ thread.when }}</span>
        </span>
        <span class="text-sm text-default">{{ thread.text }}</span>
      </div>
    </div>
    <span v-if="thread.replies && !compact" class="ps-8 text-xs text-muted">
      {{ thread.replies }} earlier {{ thread.replies === 1 ? 'reply' : 'replies' }}
    </span>
    <div v-for="(reply, i) in compact ? replies.slice(-1) : replies" :key="i" class="flex gap-2.5">
      <ClaudeMark v-if="reply.from === 'claude'" />
      <Avatar v-else who="You" />
      <div class="flex min-w-0 flex-col gap-0.5">
        <span class="flex items-baseline gap-1.5">
          <span class="text-sm font-semibold text-highlighted">{{ reply.from === 'claude' ? 'Claude' : 'You' }}</span>
          <span class="text-xs text-muted">now</span>
        </span>
        <span class="text-sm text-default">{{ reply.text }}</span>
      </div>
    </div>
    <span v-if="busy" class="flex items-center gap-2 text-xs text-muted">
      <UIcon name="i-lucide-loader-circle" class="size-3.5 animate-spin text-primary motion-reduce:animate-none" />
      Claude is working on this…
    </span>
    <div v-if="!compact" class="flex items-center gap-1.5">
      <UInput
        v-model="draft"
        class="min-w-0 flex-1"
        size="sm"
        :placeholder="toClaude ? 'Ask Claude…' : 'Reply…'"
        aria-label="Reply"
        @click.stop
        @keydown.enter="send"
      />
      <UTooltip :text="toClaude ? 'Claude is on for this message' : 'Also send to Claude'">
        <UButton
          icon="i-lucide-sparkles"
          :color="toClaude ? 'primary' : 'neutral'"
          :variant="toClaude ? 'soft' : 'ghost'"
          size="sm"
          aria-label="Send to Claude"
          :aria-pressed="toClaude"
          @click.stop="toClaude = !toClaude"
        />
      </UTooltip>
      <UButton
        icon="i-lucide-arrow-up"
        size="sm"
        aria-label="Send"
        :disabled="!draft.trim() && !toClaude"
        @click.stop="send"
      />
    </div>
  </div>
</template>
