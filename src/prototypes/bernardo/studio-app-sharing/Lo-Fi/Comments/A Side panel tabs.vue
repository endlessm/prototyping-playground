<!-- @studio-id e1pc5jgy79ekdg1p -->
<!-- @lofi -->
<!-- Version A, one side panel with tabs (Framer's Agent and Style, Air's Info and Comments). Claude and Comments share the right column, so the left stays the file tree. A pin opens its thread in the Comments tab; Ask Claude switches to Claude with the comment attached; ticking several threads (or Select all) and Send to Claude attaches them all at once. When Claude finishes it answers briefly in each thread, and a reply in that thread goes back to Claude, which answers there. Everything here clicks. -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import AppWindow from '../../_wire/AppWindow.vue'
import ClaudeChat from '../../_wire/ClaudeChat.vue'
import CommentThread, { type Reply } from '../../_wire/CommentThread.vue'
import MockScreen from '../../_wire/MockScreen.vue'
import { threads } from '../../_data/comments'
import s from '../../_wire/wire.module.css'

const tab = ref<'claude' | 'comments'>('comments')
const open = ref(2)
const attached = ref<number[]>([])
const openThreads = threads.filter((t) => !('resolved' in t))
const selected = ref<number[]>([])
const allSelected = computed(() => selected.value.length === openThreads.length)

function toggle(n: number) {
  selected.value = selected.value.includes(n) ? selected.value.filter((x) => x !== n) : [...selected.value, n]
}

const chat = ref<InstanceType<typeof ClaudeChat>>()
const replies = ref<Record<number, Reply[]>>({})
const busy = ref<number[]>([])
const fixes: Record<number, string> = {
  1: 'Shortened it to “Your cohort” in v04. It fits on one line at 360 px.',
  2: 'Join stays on one line now: less padding under 400 px. In v04.',
}

function ask(...ns: number[]) {
  attached.value = [...new Set([...attached.value, ...ns])].sort()
  selected.value = []
  tab.value = 'claude'
  busy.value = [...new Set([...busy.value, ...ns])]
  chat.value?.run(ns)
}

function answered(ns: number[]) {
  attached.value = []
  busy.value = busy.value.filter((n) => !ns.includes(n))
  for (const n of ns) replies.value[n] = [...(replies.value[n] ?? []), { from: 'claude', text: fixes[n] ?? 'Done in v04.' }]
}

// A reply in a thread Claude answered goes back to Claude, which answers in the same thread.
function reply(n: number, text: string) {
  replies.value[n] = [...(replies.value[n] ?? []), { from: 'you', text }]
  if (!replies.value[n].some((r) => r.from === 'claude')) return
  busy.value = [...busy.value, n]
  setTimeout(() => {
    busy.value = busy.value.filter((x) => x !== n)
    replies.value[n] = [...replies.value[n], { from: 'claude', text: 'Done in v05, as you asked. v04 stays as it was.' }]
  }, 1400)
}
</script>

<template>
  <AppWindow share="changes" :changes="1" version="v03">
    <template #comments>
      <button type="button" :class="[s.button, tab === 'comments' ? s.pressed : s.ghost]" @click="tab = 'comments'">
        Comments 2
      </button>
    </template>
    <template #canvas>
      <MockScreen :open="tab === 'comments' ? open : undefined" @pin="(n) => ((open = n), (tab = 'comments'))" />
    </template>
    <template #chat>
      <aside :class="s.chat">
        <div :class="s.panelTabs" role="tablist">
          <button
            type="button"
            role="tab"
            :aria-selected="tab === 'claude'"
            :class="[s.panelTab, tab === 'claude' && s.panelTabOn]"
            @click="tab = 'claude'"
          >
            ✦ Claude
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="tab === 'comments'"
            :class="[s.panelTab, tab === 'comments' && s.panelTabOn]"
            @click="tab = 'comments'"
          >
            Comments <span :class="s.muted">2</span>
          </button>
        </div>
        <ClaudeChat
          v-show="tab === 'claude'"
          ref="chat"
          :attached="attached"
          :header="false"
          style="padding: 0; border: 0; flex: 1"
          @done="answered"
        />
        <template v-if="tab === 'comments'">
          <div :class="s.row">
            <span :class="[s.muted, s.small]">Open · Resolved</span>
            <span :class="[s.muted, s.small]">＋ On the whole view</span>
          </div>
          <div :class="s.row">
            <span :class="s.label">Home · this view</span>
            <label :class="[s.row, s.small]" style="gap: 6px; cursor: pointer">
              <input type="checkbox" :checked="allSelected" @change="selected = allSelected ? [] : openThreads.map((t) => t.n)" />
              Select all
            </label>
          </div>
          <div
            v-for="t in openThreads"
            :key="t.n"
            :class="[s.threadRow, open === t.n && s.threadRowOpen]"
            style="display: flex; gap: 8px; align-items: flex-start"
            @click="open = t.n"
          >
            <input
              type="checkbox"
              :aria-label="`Select comment ${t.n}`"
              :checked="selected.includes(t.n)"
              style="margin-top: 12px"
              @click.stop="toggle(t.n)"
            />
            <CommentThread
              :thread="t"
              :compact="open !== t.n"
              :replies="replies[t.n]"
              :busy="busy.includes(t.n)"
              style="flex: 1; min-width: 0"
              @claude="ask"
              @reply="reply"
            />
          </div>
          <div v-if="selected.length" :class="s.sendBar">
            <span>{{ selected.length }} selected</span>
            <span :class="s.row" style="gap: 6px">
              <button type="button" :class="[s.button, s.ghost]" @click="selected = []">Clear</button>
              <button type="button" :class="[s.button, s.primary]" @click="ask(...selected)">✦ Send to Claude</button>
            </span>
          </div>
        </template>
      </aside>
    </template>
  </AppWindow>
</template>
