<!-- @studio-id ds2zh2nsfxqj2qq3 -->
<!-- Comments share the right column with Claude, as tabs (the chosen version A). Clicking a pin opens its thread in a bubble beside it, wherever the column is; the bubble's Open in Comments (or the Comments tab) shows every thread in the column. Claude is optional: a reply goes to people unless its sparkles toggle is on, and ticking several (or Select all) then Send to Claude sends them together. When Claude finishes it answers briefly in each thread, and a reply there reaches Claude only with the toggle on. Everything here clicks. -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import AppWindow from '../../_hifi/AppWindow.vue'
import ClaudeChat from '../../_hifi/ClaudeChat.vue'
import CommentThread, { type Reply } from '../../_hifi/CommentThread.vue'
import HomeScreen from '../../_hifi/HomeScreen.vue'
import { threads } from '../../_data/comments'

const tab = ref<string>('claude')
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
const allSelected = computed({
  get: () => selected.value.length === openThreads.length,
  set: (on: boolean) => (selected.value = on ? openThreads.map((t) => t.n) : []),
})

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

// A reply goes to Claude only when its sparkles toggle is on; Claude then answers in the same thread.
function reply(n: number, text: string, toClaude: boolean) {
  replies.value[n] = [...(replies.value[n] ?? []), { from: 'you', text }]
  if (!toClaude || !replies.value[n].some((r) => r.from === 'claude')) return
  busy.value = [...busy.value, n]
  setTimeout(() => {
    busy.value = busy.value.filter((x) => x !== n)
    replies.value[n] = [...replies.value[n]!, { from: 'claude', text: 'Done in v05, as you asked. v04 stays as it was.' }]
  }, 1400)
}

const tabs = [
  { label: 'Claude', value: 'claude', icon: 'i-lucide-sparkles' },
  { label: 'Comments', value: 'comments', icon: 'i-lucide-message-square', badge: { label: '2', color: 'neutral' as const, variant: 'soft' as const } },
]
</script>

<template>
  <AppWindow share="changes" :changes="1" version="v03">
    <template #comments>
      <UButton
        icon="i-lucide-message-square"
        label="Comments"
        color="neutral"
        :variant="tab === 'comments' ? 'soft' : 'ghost'"
        @click="tab = 'comments'"
      />
    </template>
    <template #canvas>
      <HomeScreen pins :open="bubble" :busy="busy" @pin="(n) => (bubble = bubble === n ? undefined : n)">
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
      <aside class="flex min-h-0 flex-col border-s border-default bg-default">
        <div class="shrink-0 border-b border-default px-3 pt-2">
          <UTabs v-model="tab" :items="tabs" :content="false" variant="link" :ui="{ trigger: 'flex-1' }" />
        </div>
        <ClaudeChat v-show="tab === 'claude'" ref="chat" class="flex-1" :attached="attached" :header="false" @done="answered" />
        <div v-if="tab === 'comments'" class="relative flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-3">
          <div class="flex items-center justify-between">
            <UTabs
              :items="[
                { label: 'Open', value: 'open' },
                { label: 'Resolved', value: 'resolved' },
              ]"
              default-value="open"
              :content="false"
              size="xs"
            />
            <UButton icon="i-lucide-plus" label="On the whole view" color="neutral" variant="ghost" size="xs" />
          </div>
          <div class="flex items-center justify-between px-1">
            <span class="text-xs font-medium text-muted">Home · v03</span>
            <UCheckbox v-model="allSelected" label="Select all" size="sm" />
          </div>
          <div
            v-for="t in openThreads"
            :key="t.n"
            class="flex items-start gap-2 rounded-xl"
            :class="open === t.n && 'ring-2 ring-info/40'"
            @click="open = t.n"
          >
            <UCheckbox
              class="mt-3.5"
              :model-value="selected.includes(t.n)"
              :aria-label="`Select comment ${t.n}`"
              @click.stop
              @update:model-value="toggle(t.n)"
            />
            <CommentThread
              class="min-w-0 flex-1"
              :thread="t"
              :compact="open !== t.n"
              :replies="replies[t.n]"
              :busy="busy.includes(t.n)"
              @claude="ask"
              @reply="reply"
            />
          </div>
          <div
            v-if="selected.length"
            class="sticky bottom-0 mt-auto flex items-center justify-between rounded-xl border border-default bg-elevated px-3 py-2 text-sm text-highlighted"
          >
            <span>{{ selected.length }} selected</span>
            <span class="flex items-center gap-1">
              <UButton label="Clear" color="neutral" variant="ghost" size="sm" @click="selected = []" />
              <UButton icon="i-lucide-sparkles" label="Send to Claude" size="sm" @click="ask(...selected)" />
            </span>
          </div>
        </div>
      </aside>
    </template>
  </AppWindow>
</template>
