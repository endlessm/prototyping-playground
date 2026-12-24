<script setup lang="ts">
import { nextTick, ref } from 'vue'

// Claude's conversation in the right column: your messages on the right, Claude's answers as plain
// text under how long it worked. The composer carries what Claude will look at: the open view and
// the parts picked with Selector. run() plays one exchange for comments sent from Comments.
const props = withDefaults(defineProps<{ chips?: string[] }>(), { chips: () => [] })
const emit = defineEmits<{ done: [comments: number[]]; unchip: [label: string] }>()

type Message = { from: 'you' | 'claude'; text: string; worked?: string }
const messages = ref<Message[]>([
  { from: 'you', text: 'Make the code field bigger and put it before the cohort list.' },
  {
    from: 'claude',
    worked: '1m 12s',
    text: 'Made v03 of Home from v02: the code field comes first and is full width. v02 stays as it was.',
  },
])
const working = ref(false)
const draft = ref('')
const list = ref<HTMLElement>()

function scrollDown() {
  nextTick(() => list.value?.scrollTo({ top: list.value.scrollHeight }))
}

function answer(text: string, after?: () => void) {
  working.value = true
  scrollDown()
  setTimeout(() => {
    working.value = false
    messages.value.push({ from: 'claude', worked: '18s', text })
    after?.()
    scrollDown()
  }, 1400)
}

function send() {
  const text = draft.value.trim()
  if (!text) return
  messages.value.push({ from: 'you', text })
  draft.value = ''
  const only = props.chips.length ? `, changing only ${props.chips.join(' and ')}` : ''
  answer(`Made v04 of Home from v03${only}. v03 stays as it was.`)
}

function run(comments: number[]) {
  messages.value.push({ from: 'you', text: `Address comments ${comments.join(' and ')} on Home.` })
  const which = comments.length === 1 ? 'it' : comments.length === 2 ? 'both' : 'all of them'
  answer(`Made v04 from v03 with ${which}. I replied on each comment.`, () => emit('done', comments))
}

defineExpose({ run })
</script>

<template>
  <section class="flex min-h-0 flex-col gap-3" aria-label="Claude">
    <div ref="list" class="flex min-h-0 flex-1 flex-col gap-5 overflow-auto px-1 pt-2">
      <template v-for="(message, i) in messages" :key="i">
        <div v-if="message.from === 'you'" class="max-w-[85%] self-end rounded-2xl bg-elevated px-3.5 py-2 text-sm text-default">
          {{ message.text }}
        </div>
        <div v-else class="flex flex-col gap-2.5">
          <span class="border-b border-default pb-2 text-xs text-muted">Worked for {{ message.worked }}</span>
          <p class="text-sm leading-6 text-default">{{ message.text }}</p>
        </div>
      </template>
      <span v-if="working" class="flex items-center gap-2 text-sm text-muted">
        <UIcon name="i-lucide-loader-circle" class="size-4 animate-spin text-primary motion-reduce:animate-none" />
        Working on Home…
      </span>
    </div>
    <div class="flex shrink-0 flex-col gap-2 rounded-xl bg-default p-2.5 shadow-sm ring ring-default">
      <span class="flex flex-wrap gap-1">
        <UBadge icon="i-lucide-app-window" label="Home · v03" color="neutral" variant="soft" size="sm" />
        <UBadge v-for="chip in chips" :key="chip" icon="i-lucide-mouse-pointer-2" color="secondary" variant="soft" size="sm">
          {{ chip }}
          <button type="button" class="ms-0.5 rounded hover:bg-secondary/15" :aria-label="`Remove ${chip}`" @click="emit('unchip', chip)">
            <UIcon name="i-lucide-x" class="size-3" />
          </button>
        </UBadge>
      </span>
      <UTextarea
        v-model="draft"
        placeholder="Ask Claude…"
        variant="none"
        :rows="2"
        autoresize
        aria-label="Message Claude"
        @keydown.enter.exact.prevent="send"
      />
      <span class="flex items-center justify-between">
        <UButton icon="i-lucide-image-plus" color="neutral" variant="ghost" size="sm" aria-label="Attach" />
        <span class="flex items-center gap-1">
          <UButton
            icon="i-lucide-sparkles"
            label="Claude"
            trailing-icon="i-lucide-chevron-down"
            color="neutral"
            variant="ghost"
            size="sm"
            :ui="{ leadingIcon: 'text-primary' }"
          />
          <UButton icon="i-lucide-arrow-up" size="sm" aria-label="Send" :disabled="!draft.trim()" @click="send" />
        </span>
      </span>
    </div>
  </section>
</template>
