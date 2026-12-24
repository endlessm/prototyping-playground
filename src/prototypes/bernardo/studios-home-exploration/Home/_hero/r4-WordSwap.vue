<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

// One word of a headline that keeps changing (v09), as if someone were editing it: a caret blinks after it, then
// the word is selected and typed over letter by letter, and the grid answers with a small ring. It is part of the
// line it sits in and takes the line's colours. Clicking the word changes it at once.
const props = defineProps<{
  // The words it becomes, in order, starting from the first. They come round again.
  words: string[]
  // False while the hero is off screen: the word waits.
  running: boolean
  // Reduced motion: no caret and no typing. A click still changes the word.
  still: boolean
  // The grid's own ring around a point of the hero.
  ripple: (x: number, y: number, cells?: number) => void
}>()

const WAIT = 2600

const word = ref<HTMLElement>()
const text = ref(props.words[0] ?? '')
const picked = ref(false)

let at = 0
let alive = true
let timer: ReturnType<typeof setTimeout> | undefined
// Ends the wait between two words early.
let hurry: (() => void) | undefined

// Waits, and keeps waiting while the hero is out of sight. A wait that can be hurried ends when `hurry` is called.
function wait(ms: number, hurried = false) {
  return new Promise<void>((resolve, reject) => {
    const check = () => {
      if (!alive) return reject(new Error('gone'))
      if (!props.running) return (timer = setTimeout(check, 300))
      hurry = undefined
      resolve()
    }
    timer = setTimeout(check, ms)
    if (hurried)
      hurry = () => {
        clearTimeout(timer)
        check()
      }
  })
}

function answer() {
  const area = word.value?.closest<HTMLElement>('section')
  if (!area || !word.value) return
  const from = area.getBoundingClientRect()
  const box = word.value.getBoundingClientRect()
  props.ripple(box.left - from.left + box.width / 2, box.top - from.top + box.height / 2, 5)
}

async function edit() {
  while (alive) {
    await wait(WAIT, true)
    picked.value = true
    await wait(480)
    at = (at + 1) % props.words.length
    const next = props.words[at]!
    picked.value = false
    for (let length = 1; length <= next.length; length++) {
      text.value = next.slice(0, length)
      await wait(60 + Math.random() * 60)
    }
    answer()
  }
}

function click() {
  if (!props.still) return hurry?.()
  at = (at + 1) % props.words.length
  text.value = props.words[at]!
}

onMounted(() => {
  if (!props.still && props.words.length > 1) edit().catch((error) => alive && console.error(error))
})
onBeforeUnmount(() => {
  alive = false
  clearTimeout(timer)
})
</script>

<template>
  <span ref="word" class="ws-word" :class="{ 'ws-picked': picked }" @click="click">{{ text }}</span
  ><span v-if="!still" class="ws-caret" />
</template>

<style scoped>
/* Inline, so the line's gradient still paints the letters. */
.ws-word {
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.12s ease;
}

/* Selected, about to be typed over. */
.ws-picked {
  background-color: color-mix(in oklab, var(--g7-from) 26%, transparent);
}

.ws-caret {
  display: inline-block;
  width: 0.05em;
  height: 0.86em;
  margin-inline: 0.02em -0.07em;
  background: var(--g7-to);
  vertical-align: -0.08em;
  animation: ws-blink 1s steps(1) infinite;
}

@keyframes ws-blink {
  50% {
    opacity: 0;
  }
}
</style>
