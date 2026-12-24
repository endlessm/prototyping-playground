<script setup lang="ts">
import { ref } from 'vue'
import ClaudeMark from './ClaudeMark.vue'

// Claude beside the screen. It knows what is open (the chip in the composer: prototype, view and
// version) and works the studio's way: it never overwrites the open version; it makes the next one.
// Suggestions come from the screen, such as open comments. Clicking the suggestion plays one
// exchange; run() plays one for comments sent from elsewhere, and `done` names the comments it
// finished, so their threads can get Claude's reply.
const props = withDefaults(defineProps<{ attached?: number[]; header?: boolean }>(), { attached: () => [], header: true })
const emit = defineEmits<{ done: [comments: number[]] }>()

type Message = { from: 'you' | 'claude'; text: string; result?: string }

const messages = ref<Message[]>([
  { from: 'you', text: 'Make the code field bigger and put it before the cohort list.' },
  {
    from: 'claude',
    text: 'Made v03 of Home from v02: the code field is first and full width. v02 stays as it was.',
    result: 'Open v03',
  },
])
const working = ref(false)
const suggestion = ref(true)

function run(comments: number[], asked = `Address comments ${comments.join(' and ')} on Home.`) {
  suggestion.value = false
  messages.value.push({ from: 'you', text: asked })
  working.value = true
  setTimeout(() => {
    working.value = false
    messages.value.push({
      from: 'claude',
      text: `Made v04 from v03 with ${comments.length === 1 ? 'it' : comments.length === 2 ? 'both' : 'all of them'}. I replied on each comment.`,
      result: 'Open v04',
    })
    emit('done', comments)
  }, 1400)
}

function addressComments() {
  run([1, 2], 'Address the 2 open comments on Home.')
}

defineExpose({ run })
</script>

<template>
  <aside class="flex min-h-0 flex-col bg-default" :class="props.header && 'border-s border-default'">
    <div v-if="props.header" class="flex h-[52px] shrink-0 items-center justify-between border-b border-default px-4">
      <span class="flex items-center gap-2 text-sm font-semibold text-highlighted"><ClaudeMark /> Claude</span>
      <span class="flex items-center">
        <UButton icon="i-lucide-square-pen" color="neutral" variant="ghost" aria-label="New chat" />
        <UButton icon="i-lucide-x" color="neutral" variant="ghost" aria-label="Close Claude" />
      </span>
    </div>
    <div class="flex min-h-0 flex-1 flex-col gap-4 overflow-auto p-4">
      <template v-for="(message, i) in messages" :key="i">
        <div
          v-if="message.from === 'you'"
          class="max-w-[85%] self-end rounded-2xl rounded-br-md bg-elevated px-3 py-2 text-sm text-default"
        >
          {{ message.text }}
        </div>
        <div v-else class="flex gap-2.5">
          <ClaudeMark />
          <div class="flex min-w-0 flex-col items-start gap-2 text-sm text-default">
            <span>{{ message.text }}</span>
            <UButton
              v-if="message.result"
              :label="message.result"
              trailing-icon="i-lucide-arrow-up-right"
              color="neutral"
              variant="outline"
              size="xs"
            />
          </div>
        </div>
      </template>
      <span v-if="working" class="flex items-center gap-2 text-sm text-muted">
        <UIcon name="i-lucide-loader-circle" class="size-4 animate-spin text-primary motion-reduce:animate-none" />
        Working on Home…
      </span>
    </div>
    <div class="flex shrink-0 flex-col gap-2 p-3">
      <UButton
        v-if="suggestion"
        icon="i-lucide-message-square"
        label="Address the 2 open comments"
        color="neutral"
        variant="outline"
        size="sm"
        class="self-start"
        @click="addressComments"
      />
      <div class="flex flex-col gap-2 rounded-xl border border-default p-2">
        <span class="flex flex-wrap gap-1">
          <UBadge icon="i-lucide-app-window" label="Program discovery · Home v03" color="neutral" variant="soft" size="sm" />
          <UBadge
            v-for="n in props.attached"
            :key="n"
            icon="i-lucide-message-square"
            :label="`Comment ${n}`"
            color="primary"
            variant="soft"
            size="sm"
          />
        </span>
        <UTextarea placeholder="Ask Claude about this screen…" variant="none" :rows="2" autoresize aria-label="Message Claude" />
        <div class="flex items-center justify-between">
          <UButton icon="i-lucide-paperclip" label="Attach" color="neutral" variant="ghost" size="xs" />
          <UButton icon="i-lucide-arrow-up" size="sm" aria-label="Send" />
        </div>
      </div>
    </div>
  </aside>
</template>
