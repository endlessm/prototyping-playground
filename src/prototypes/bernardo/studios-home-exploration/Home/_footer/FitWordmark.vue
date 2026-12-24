<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

// A word mark that fills its own width exactly, at any width: one line from 640px of the section's width, one word
// per line below. Each line's size is measured at 100px, then set in container units, so it follows the section's
// width without measuring again. The width is cut into as many equal parts as there are `colors`, and each letter
// takes the colour of the part its middle falls in.
const props = defineProps<{ text: string; colors: string[] }>()

const words = computed(() => props.text.split(' '))
const lines = computed(() => [props.text, ...words.value])
const probe = ref<HTMLElement>()
// Font size, in hundredths of the box's width, that makes each line fill it.
const fit = ref({ one: 11, words: 22 })
// For each line (the whole text, then each word), each letter's colour.
const paint = ref<string[][]>(lines.value.map((line) => [...line].map(() => props.colors[0]!)))

function measure() {
  const rows = probe.value?.querySelectorAll<HTMLElement>(':scope > span')
  if (!rows?.length) return
  const widths = [...rows].map((row) => row.getBoundingClientRect().width)
  const longestWord = Math.max(...widths.slice(1))
  if (!(widths[0]! > 0 && longestWord > 0)) return
  fit.value = { one: 10000 / widths[0]!, words: 10000 / longestWord }
  paint.value = [...rows].map((row, index) => {
    const start = row.getBoundingClientRect().left
    // A word's line is as wide as the longest word, so its parts are measured against that width.
    const width = index === 0 ? widths[0]! : longestWord
    return [...row.children].map((letter) => {
      const box = letter.getBoundingClientRect()
      const middle = (box.left + box.width / 2 - start) / width
      return props.colors[Math.min(props.colors.length - 1, Math.floor(middle * props.colors.length))]!
    })
  })
}

// The probe's lines change size when the heading font arrives, so they are watched rather than measured once.
let observer: ResizeObserver | undefined
onMounted(() => {
  measure()
  observer = new ResizeObserver(measure)
  probe.value?.querySelectorAll(':scope > span').forEach((row) => observer!.observe(row))
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div class="ft-mark" aria-hidden="true">
    <div class="ft-mark-fit" :style="{ '--ft-one': fit.one, '--ft-words': fit.words }">
      <span class="ft-mark-one">
        <span v-for="(letter, i) in text" :key="i" :style="{ color: paint[0]?.[i] }">{{ letter }}</span>
      </span>
      <span class="ft-mark-words">
        <span v-for="(word, w) in words" :key="word">
          <span v-for="(letter, i) in word" :key="i" :style="{ color: paint[w + 1]?.[i] }">{{ letter }}</span>
        </span>
      </span>
    </div>
    <div ref="probe" class="ft-mark-probe">
      <span v-for="line in lines" :key="line">
        <span v-for="(letter, i) in line" :key="i">{{ letter }}</span>
      </span>
    </div>
  </div>
</template>

<style scoped>
.ft-mark {
  position: relative;
  container: ft-mark / inline-size;
  user-select: none;
}

.ft-mark-fit,
.ft-mark-probe {
  font-family: var(--font-heading);
  font-weight: 800;
  line-height: 0.82;
  white-space: pre;
}

/* Set on each line: letter spacing in em is fixed where it is declared, so it must sit where the size is. Tight, but
   loose enough that no two letters touch. */
.ft-mark-one,
.ft-mark-words > span,
.ft-mark-probe > span {
  letter-spacing: -0.02em;
}

.ft-mark-one,
.ft-mark-words > span {
  display: block;
  width: fit-content;
  padding-bottom: 0.06em;
}

/* 0.99: a hair under the full width, so rounding never makes the line wider than its box. */
.ft-mark-one {
  display: none;
  font-size: calc(var(--ft-one) * 0.99cqi);
}

.ft-mark-words > span {
  font-size: calc(var(--ft-words) * 0.99cqi);
}

.ft-mark-probe {
  position: absolute;
  top: 0;
  left: 0;
  width: 0;
  height: 0;
  overflow: hidden;
  visibility: hidden;
  font-size: 100px;
}

.ft-mark-probe > span {
  position: absolute;
  top: 0;
  left: 0;
}

@container kit-section (min-width: 640px) {
  .ft-mark-one {
    display: block;
  }

  .ft-mark-words {
    display: none;
  }
}
</style>
