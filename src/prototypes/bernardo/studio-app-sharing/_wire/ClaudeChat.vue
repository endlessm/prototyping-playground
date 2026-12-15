<script setup lang="ts">
import { ref } from 'vue'
import s from './wire.module.css'

// Claude beside the screen. It knows what is open (the chip over the field: prototype, view and
// version) and works the studio's way: it never overwrites the open version; it makes the next one,
// carrying what was asked as its direction. Suggestions come from the screen, such as open comments.
// Clicking the suggestion here plays one exchange; run() plays one for comments sent from elsewhere,
// and `done` names the comments it finished, so their threads can get Claude's reply.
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
  <aside :class="s.chat">
    <div v-if="props.header" :class="s.row">
      <b>Claude</b>
      <span :class="[s.muted, s.small]">New chat · ✕</span>
    </div>
    <div :class="s.messages">
      <div v-for="(message, i) in messages" :key="i" :class="message.from === 'you' ? s.bubbleYou : s.bubbleClaude">
        <span>{{ message.text }}</span>
        <span v-if="message.result" :class="s.button" style="align-self: flex-start">{{ message.result }}</span>
      </div>
      <span v-if="working" :class="[s.muted, s.small]">Working on Home…</span>
    </div>
    <button v-if="suggestion" type="button" :class="s.personChip" style="align-self: flex-start" @click="addressComments">
      Address the 2 open comments
    </button>
    <div :class="s.composer">
      <span :class="s.row" style="justify-content: flex-start; flex-wrap: wrap; gap: 4px">
        <span :class="s.chip" style="margin: 0">Program discovery · Home v03</span>
        <span v-for="n in props.attached" :key="n" :class="s.chip" style="margin: 0; background: #000; color: #fff">Comment {{ n }}</span>
      </span>
      <span :class="s.muted">Ask Claude about this screen…</span>
      <div :class="s.row">
        <span :class="[s.muted, s.small]">＋ Attach</span>
        <span :class="[s.button, s.primary]" style="padding: 4px 10px">↑</span>
      </div>
    </div>
  </aside>
</template>
