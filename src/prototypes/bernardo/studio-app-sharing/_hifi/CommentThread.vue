<script setup lang="ts">
import { ref } from 'vue'
import type { Thread } from '../_data/comments'
import Avatar from './Avatar.vue'
import Icon from './Icon.vue'
import s from './hifi.module.css'

// One thread: the first message, its replies (Claude's included), Reply, Resolve, and the hand-off
// to Claude. Collapsed, it shows only the latest reply. `busy` shows Claude working on it.
// `floating` is the bubble beside a pin: it adds Open in Comments and Close.
export type Reply = { from: 'you' | 'claude'; text: string }

const props = withDefaults(
  defineProps<{ thread: Thread; compact?: boolean; replies?: Reply[]; busy?: boolean; floating?: boolean }>(),
  { replies: () => [] },
)
const emit = defineEmits<{ claude: [n: number]; reply: [n: number, text: string]; panel: [n: number]; close: [] }>()
const draft = ref('')

function send() {
  if (!draft.value.trim()) return
  emit('reply', props.thread.n, draft.value.trim())
  draft.value = ''
}
</script>

<template>
  <div :class="s.threadCard">
    <div :class="s.row">
      <span :class="s.rowStart" style="min-width: 0">
        <span :class="s.pinDot">{{ thread.n }}</span>
        <span :class="[s.muted, s.small]" style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap">{{ thread.target }}</span>
      </span>
      <span :class="s.rowStart" style="gap: 0">
        <span :class="[s.button, s.ghost, s.iconButton]" style="width: 26px; height: 26px" title="Resolve"><Icon name="circle-check" :size="15" /></span>
        <template v-if="floating">
          <button
            type="button"
            :class="[s.button, s.ghost, s.iconButton]"
            style="width: 26px; height: 26px"
            title="Open in Comments"
            aria-label="Open in Comments"
            @click.stop="$emit('panel', thread.n)"
          >
            <Icon name="panel-right" :size="15" />
          </button>
          <button
            type="button"
            :class="[s.button, s.ghost, s.iconButton]"
            style="width: 26px; height: 26px"
            title="Close"
            aria-label="Close comment"
            @click.stop="$emit('close')"
          >
            <Icon name="x" :size="15" />
          </button>
        </template>
      </span>
    </div>
    <div :class="s.message">
      <Avatar :who="thread.who" />
      <div>
        <span :class="s.messageMeta"><b>{{ thread.who }}</b> <span :class="[s.muted, s.small]">{{ thread.when }}</span></span>
        {{ thread.text }}
      </div>
    </div>
    <span v-if="thread.replies && !compact" :class="[s.muted, s.small]" style="padding-left: 32px">
      {{ thread.replies }} earlier {{ thread.replies === 1 ? 'reply' : 'replies' }}
    </span>
    <div v-for="(reply, i) in compact ? replies.slice(-1) : replies" :key="i" :class="s.message">
      <span v-if="reply.from === 'claude'" :class="s.claudeMark"><Icon name="sparkles" :size="13" /></span>
      <Avatar v-else who="You" />
      <div>
        <span :class="s.messageMeta"><b>{{ reply.from === 'claude' ? 'Claude' : 'You' }}</b> <span :class="[s.muted, s.small]">now</span></span>
        {{ reply.text }}
      </div>
    </div>
    <span v-if="busy" :class="s.working" style="font-size: 12px"><Icon name="loader" :size="14" :class="s.spin" /> Claude is working on this…</span>
    <div v-if="!compact" :class="s.rowStart" style="gap: 6px">
      <input
        v-model="draft"
        :class="s.input"
        style="flex: 1; min-width: 0"
        :placeholder="replies.some((r) => r.from === 'claude') ? 'Reply to Claude…' : 'Reply…'"
        aria-label="Reply"
        @click.stop
        @keydown.enter="send"
      />
      <button v-if="draft.trim()" type="button" :class="[s.button, s.primary, s.iconButton]" aria-label="Send" @click.stop="send">
        <Icon name="arrow-up" />
      </button>
      <button v-else type="button" :class="s.button" @click.stop="$emit('claude', thread.n)">
        <Icon name="sparkles" :style="{ color: 'var(--claude)' }" /> Ask Claude
      </button>
    </div>
  </div>
</template>
