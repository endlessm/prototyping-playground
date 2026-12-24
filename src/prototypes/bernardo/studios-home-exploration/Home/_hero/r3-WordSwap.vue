<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

// One word of a headline that keeps changing, as if someone were editing it: the word is selected, typed over
// letter by letter with a caret, then left alone for a while. It reads its colour from the line it sits in.
const props = defineProps<{
  // The words it becomes, in order, starting from the first. They come round again.
  words: string[]
  // False while the hero is off screen: the word waits.
  running: boolean
  // Reduced motion: the first word, and nothing moves.
  still: boolean
}>()

const text = ref(props.words[0] ?? '')
const picked = ref(false)
const typing = ref(false)

let alive = true
let timer: ReturnType<typeof setTimeout> | undefined

// Waits, and keeps waiting while the hero is out of sight.
function wait(ms: number) {
  return new Promise<void>((resolve, reject) => {
    const check = () => {
      if (!alive) return reject(new Error('gone'))
      if (!props.running) return (timer = setTimeout(check, 300))
      resolve()
    }
    timer = setTimeout(check, ms)
  })
}

async function edit() {
  let at = 0
  while (alive) {
    await wait(2400)
    picked.value = true
    await wait(520)
    at = (at + 1) % props.words.length
    const word = props.words[at]!
    picked.value = false
    typing.value = true
    for (let length = 1; length <= word.length; length++) {
      text.value = word.slice(0, length)
      await wait(70 + Math.random() * 70)
    }
    await wait(900)
    typing.value = false
  }
}

onMounted(() => {
  if (!props.still && props.words.length > 1) edit().catch(() => {})
})
onBeforeUnmount(() => {
  alive = false
  clearTimeout(timer)
})
</script>

<template>
  <span class="ws-word" :class="{ 'ws-picked': picked }">{{ text }}</span
  ><span v-if="typing" class="ws-caret" />
</template>

<style scoped>
/* Inline, so the line's gradient still paints the letters. */
.ws-word {
  border-radius: 4px;
  transition: background-color 0.12s ease;
}

.ws-picked {
  background-color: color-mix(in oklab, var(--g7-from) 24%, transparent);
}

.ws-caret {
  display: inline-block;
  width: 0.05em;
  height: 0.86em;
  margin-inline: 0.02em -0.07em;
  background: var(--g7-to);
  vertical-align: -0.08em;
  animation: ws-blink 0.9s steps(1) infinite;
}

@keyframes ws-blink {
  50% {
    opacity: 0;
  }
}
</style>
