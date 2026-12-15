<!-- @studio-id ds2zh2nsfxqj2qq3 -->
<!-- Comments share the right column with Claude, as tabs (the chosen version A). Clicking a pin opens its thread in a bubble beside it, wherever the column is; the bubble's Open in Comments (or the Comments tab or button) shows every thread in the column. Ask Claude sends one comment, and ticking several (or Select all) then Send to Claude sends them together. When Claude finishes it answers briefly in each thread, and a reply in that thread goes back to Claude, which answers there. Everything here clicks. -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import AppWindow from '../../_hifi/AppWindow.vue'
import ClaudeChat from '../../_hifi/ClaudeChat.vue'
import CommentThread, { type Reply } from '../../_hifi/CommentThread.vue'
import HomeScreen from '../../_hifi/HomeScreen.vue'
import Icon from '../../_hifi/Icon.vue'
import { threads } from '../../_data/comments'
import s from '../../_hifi/hifi.module.css'

const tab = ref<'claude' | 'comments'>('claude')
const open = ref(2)
const bubble = ref<number | undefined>(2)

function showInPanel(n: number) {
  open.value = n
  bubble.value = undefined
  tab.value = 'comments'
}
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
        <Icon name="comment" /> Comments <span :class="s.tabCount">2</span>
      </button>
    </template>
    <template #canvas>
      <HomeScreen pins :open="bubble" @pin="(n) => (bubble = bubble === n ? undefined : n)">
        <template #thread="{ thread }">
          <CommentThread
            floating
            :thread="thread"
            :replies="replies[thread.n]"
            :busy="busy.includes(thread.n)"
            @claude="ask"
            @reply="reply"
            @panel="showInPanel"
            @close="bubble = undefined"
          />
        </template>
      </HomeScreen>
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
            <Icon name="sparkles" :size="14" :style="{ color: 'var(--claude)' }" /> Claude
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="tab === 'comments'"
            :class="[s.panelTab, tab === 'comments' && s.panelTabOn]"
            @click="tab = 'comments'"
          >
            <Icon name="comment" :size="14" /> Comments <span :class="s.tabCount">2</span>
          </button>
        </div>
        <ClaudeChat
          v-show="tab === 'claude'"
          ref="chat"
          :attached="attached"
          :header="false"
          style="flex: 1; padding: 0; border: 0"
          @done="answered"
        />
        <template v-if="tab === 'comments'">
          <div :class="s.row">
            <span :class="s.panelTabs" style="padding: 2px">
              <span :class="[s.panelTab, s.panelTabOn]" style="height: 24px; padding: 0 10px; font-size: 12px">Open</span>
              <span :class="s.panelTab" style="height: 24px; padding: 0 10px; font-size: 12px">Resolved</span>
            </span>
            <span :class="[s.button, s.ghost]" style="height: 28px; font-size: 12px"><Icon name="plus" :size="14" /> On the whole view</span>
          </div>
          <div :class="s.row">
            <span :class="s.overline">Home · v03</span>
            <label :class="[s.rowStart, s.small]" style="gap: 6px; cursor: pointer">
              <input
                type="checkbox"
                :class="s.checkbox"
                style="margin: 0"
                :checked="allSelected"
                @change="selected = allSelected ? [] : openThreads.map((t) => t.n)"
              />
              Select all
            </label>
          </div>
          <div v-for="t in openThreads" :key="t.n" :class="[s.threadRow, open === t.n && s.threadRowOpen]" @click="open = t.n">
            <input
              type="checkbox"
              :class="s.checkbox"
              :aria-label="`Select comment ${t.n}`"
              :checked="selected.includes(t.n)"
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
            <span :class="s.rowStart" style="gap: 4px">
              <button type="button" :class="[s.button, s.ghost]" @click="selected = []">Clear</button>
              <button type="button" :class="s.button" @click="ask(...selected)">
                <Icon name="sparkles" :style="{ color: 'var(--claude)' }" /> Send to Claude
              </button>
            </span>
          </div>
        </template>
      </aside>
    </template>
  </AppWindow>
</template>
