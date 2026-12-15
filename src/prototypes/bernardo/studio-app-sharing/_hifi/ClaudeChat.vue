<script setup lang="ts">
import { ref } from 'vue'
import Icon from './Icon.vue'
import s from './hifi.module.css'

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
  <aside :class="s.chat">
    <div v-if="props.header" :class="s.chatHead">
      <span :class="s.rowStart">
        <span :class="s.claudeMark"><Icon name="sparkles" :size="13" /></span>
        <span :class="s.strong">Claude</span>
      </span>
      <span :class="s.rowStart" style="gap: 0">
        <span :class="[s.button, s.ghost, s.iconButton]" title="New chat"><Icon name="square-pen" /></span>
        <span :class="[s.button, s.ghost, s.iconButton]" title="Close"><Icon name="x" /></span>
      </span>
    </div>
    <div :class="s.messages">
      <template v-for="(message, i) in messages" :key="i">
        <div v-if="message.from === 'you'" :class="s.bubbleYou">{{ message.text }}</div>
        <div v-else :class="s.bubbleClaude">
          <span :class="s.claudeMark"><Icon name="sparkles" :size="13" /></span>
          <div>
            <span>{{ message.text }}</span>
            <span v-if="message.result" :class="s.button"><Icon name="arrow-up-right" /> {{ message.result }}</span>
          </div>
        </div>
      </template>
      <span v-if="working" :class="s.working"><Icon name="loader" :class="s.spin" /> Working on Home…</span>
    </div>
    <button v-if="suggestion" type="button" :class="s.suggestion" @click="addressComments">
      <Icon name="comment" :size="14" /> Address the 2 open comments
    </button>
    <div :class="s.composer">
      <span :class="s.contextChips">
        <span :class="s.badge"><Icon name="view" :size="12" /> Program discovery · Home v03</span>
        <span v-for="n in props.attached" :key="n" :class="[s.badge, s.badgeSolid]"><Icon name="comment" :size="12" /> Comment {{ n }}</span>
      </span>
      <span :class="s.placeholder">Ask Claude about this screen…</span>
      <div :class="s.row">
        <span :class="[s.button, s.ghost]" style="height: 28px; padding: 0 6px; color: var(--muted)"><Icon name="paperclip" :size="14" /> Attach</span>
        <span :class="s.sendButton"><Icon name="arrow-up" :size="15" :stroke="2.2" /></span>
      </div>
    </div>
  </aside>
</template>
