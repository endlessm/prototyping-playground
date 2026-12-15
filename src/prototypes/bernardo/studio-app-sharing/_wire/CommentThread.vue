<script setup lang="ts">
import { ref } from 'vue'
import type { Thread } from '../_data/comments'
import s from './wire.module.css'

// One thread: the first message, its replies (Claude's included), Reply, Resolve, and the hand-off
// to Claude. Collapsed, it shows only the latest reply. `busy` shows Claude working on it.
export type Reply = { from: 'you' | 'claude'; text: string }

const props = withDefaults(defineProps<{ thread: Thread; compact?: boolean; replies?: Reply[]; busy?: boolean }>(), {
  replies: () => [],
})
const emit = defineEmits<{ claude: [n: number]; reply: [n: number, text: string]; close: [] }>()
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
      <span :class="s.row" style="justify-content: flex-start">
        <span :class="s.pinDot">{{ thread.n }}</span>
        <span :class="[s.muted, s.small]">{{ thread.target }}</span>
      </span>
      <span :class="[s.muted, s.small]">✓ Resolve</span>
    </div>
    <div :class="s.row" style="justify-content: flex-start; align-items: flex-start">
      <span :class="s.avatar">{{ thread.initials }}</span>
      <span>
        <b>{{ thread.who }}</b> <span :class="[s.muted, s.small]">{{ thread.when }}</span><br />
        {{ thread.text }}
      </span>
    </div>
    <span v-if="thread.replies && !compact" :class="[s.muted, s.small]">
      {{ thread.replies }} earlier {{ thread.replies === 1 ? 'reply' : 'replies' }}
    </span>
    <div
      v-for="(reply, i) in compact ? replies.slice(-1) : replies"
      :key="i"
      :class="s.row"
      style="justify-content: flex-start; align-items: flex-start"
    >
      <span :class="[s.avatar, reply.from === 'claude' && s.avatarClaude]">{{ reply.from === 'claude' ? '✦' : 'BC' }}</span>
      <span>
        <b>{{ reply.from === 'claude' ? 'Claude' : 'You' }}</b> <span :class="[s.muted, s.small]">now</span><br />
        {{ reply.text }}
      </span>
    </div>
    <span v-if="busy" :class="[s.muted, s.small]">✦ Claude is working on this…</span>
    <div v-if="!compact" :class="s.row">
      <input
        v-model="draft"
        :class="s.input"
        style="flex: 1; min-width: 0; padding: 4px 8px; font: inherit"
        :placeholder="replies.some((r) => r.from === 'claude') ? 'Reply to Claude…' : 'Reply…'"
        aria-label="Reply"
        @click.stop
        @keydown.enter="send"
      />
      <button v-if="draft.trim()" type="button" :class="[s.button, s.primary]" @click.stop="send">↑</button>
      <button v-else type="button" :class="s.button" @click.stop="$emit('claude', thread.n)">✦ Ask Claude</button>
    </div>
  </div>
</template>
