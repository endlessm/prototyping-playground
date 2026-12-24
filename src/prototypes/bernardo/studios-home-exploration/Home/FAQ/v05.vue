<!-- @studio-id bm7knksddr0mg8ck -->
<!-- The card file: the eight questions are flat paper cards overlapping in one file, only their top edge showing; the card you pull slides out toward a large sheet in its group's colour, where its answer stands open in large type. -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Action from '../_kit2/Action.vue'
import Paper from '../_kit2/Paper.vue'
import { papers } from '../_kit2/tokens'
import Answer from '../_faq/r2-Answer.vue'
import { allFaqs, askUs, createAccount, firstOpen, groups, title } from '../_faq/r2-answers'

// One paper per group: the pale one for the cards in the file, the full-strength one for the card you pull.
const tone = {
  start: { paper: papers.tangerine.paper, sheet: papers.tangerine.sheet, on: '#17181c', tab: papers.tangerine.ink, turn: papers.tangerine.fold },
  programs: { paper: papers.cobalt.paper, sheet: papers.cobalt.sheet, on: '#ffffff', tab: papers.cobalt.ink, turn: papers.cobalt.fold },
} as const
const groupOf = (id: string) => groups.find((group) => group.faqs.some((faq) => faq.id === id))!.id

// On a wide section one card stands open beside the file; on a narrow one each card opens in place and several
// can stay open, so tapping one never moves another under the finger.
const root = ref<HTMLElement>()
const wide = ref(false)
const current = ref(firstOpen)
const open = ref(new Set([firstOpen]))
let watcher: ResizeObserver | undefined
onMounted(() => {
  const section = root.value?.closest('.kit-section') as HTMLElement | null
  if (!section) return
  watcher = new ResizeObserver(() => {
    const now = section.clientWidth >= 1024
    if (now && !wide.value) open.value = new Set([current.value])
    wide.value = now
  })
  watcher.observe(section)
})
onBeforeUnmount(() => watcher?.disconnect())

const isOpen = (id: string) => (wide.value ? current.value === id : open.value.has(id))
const pull = (id: string) => {
  if (wide.value) {
    current.value = id
    open.value = new Set([id])
    return
  }
  const next = new Set(open.value)
  if (next.has(id)) next.delete(id)
  else {
    next.add(id)
    current.value = id
  }
  open.value = next
}

// The last card sits on the sheet's bottom edge, so that corner squares off when it is pulled.
const lastId = allFaqs[allFaqs.length - 1]!.id

const stand = computed(() => {
  const t = tone[groupOf(current.value)]
  return { '--k2-paper': t.sheet, '--k2-turn': t.turn, '--k2-paper-ink': t.on }
})
</script>

<template>
  <Sheet>
    <div ref="root" class="fq5">
      <Title class="fq5-title" :title="title" />

      <div class="fq5-desk">
        <div class="fq5-file">
          <section
            v-for="group in groups"
            :key="group.id"
            class="fq5-group"
            :class="`fq5-group-${group.id}`"
            :aria-labelledby="`fq5-${group.id}`"
            :style="{
              '--fq5-paper': tone[group.id].paper,
              '--fq5-sheet': tone[group.id].sheet,
              '--fq5-on': tone[group.id].on,
              '--fq5-tab': tone[group.id].tab,
            }"
          >
            <h3 :id="`fq5-${group.id}`" class="fq5-tab">{{ group.name }}</h3>
            <ul class="fq5-cards">
              <li
                v-for="faq in group.faqs"
                :key="faq.id"
                class="fq5-card"
                :class="{ 'fq5-pulled': isOpen(faq.id) }"
              >
                <h4 class="fq5-q">
                  <button
                    :id="`fq5-q-${faq.id}`"
                    type="button"
                    class="fq5-pull"
                    :aria-expanded="isOpen(faq.id)"
                    :aria-controls="wide ? `fq5-s-${faq.id}` : `fq5-a-${faq.id}`"
                    @click="pull(faq.id)"
                  >
                    <span class="fq5-words">
                      <span>{{ faq.question }}</span>
                      <span v-if="faq.es" lang="es" class="fq5-es">{{ faq.es }}</span>
                    </span>
                    <span class="fq5-mark" aria-hidden="true">
                      <span class="fq5-bar" />
                      <span class="fq5-bar fq5-bar-v" />
                    </span>
                  </button>
                </h4>
                <div
                  v-if="!wide"
                  :id="`fq5-a-${faq.id}`"
                  class="fq5-inplace"
                  role="region"
                  :aria-labelledby="`fq5-q-${faq.id}`"
                >
                  <div class="fq5-clip">
                    <Answer :faq="faq" class="fq5-small" />
                  </div>
                </div>
              </li>
            </ul>
          </section>
        </div>

        <Paper
          v-if="wide"
          corner="tr"
          :fold="48"
          class="fq5-stand"
          :class="{ 'fq5-stand-foot': current === lastId }"
          :style="stand"
        >
          <div class="fq5-panels">
            <div
              v-for="faq in allFaqs"
              :id="`fq5-s-${faq.id}`"
              :key="faq.id"
              class="fq5-panel"
              :class="{ 'fq5-panel-on': current === faq.id }"
              role="region"
              :aria-labelledby="`fq5-q-${faq.id}`"
            >
              <p class="fq5-big" aria-hidden="true">{{ faq.question }}</p>
              <Answer :faq="faq" class="fq5-large" />
            </div>
          </div>
        </Paper>
      </div>

      <div class="fq5-actions">
        <Action :label="createAccount" class="fq5-action" />
        <Action :label="askUs.label" kind="link" :href="askUs.href" class="fq5-action" />
      </div>
    </div>
  </Sheet>
</template>

<style scoped>
.fq5 {
  display: grid;
  gap: 24px;
}

.fq5-desk {
  display: grid;
  gap: 40px;
}

.fq5-file {
  display: grid;
  gap: 24px;
}

/* Each group opens with a divider tab, the second one further along, as in a real card file. */
.fq5-tab {
  width: fit-content;
  margin: 0;
  padding: 8px 16px 6px;
  border-radius: 8px 8px 0 0;
  background: var(--fq5-paper);
  color: var(--fq5-tab);
  font-size: 14px;
  font-weight: 700;
  line-height: 18px;
}

.fq5-group-programs .fq5-tab {
  margin-left: auto;
}

.fq5-cards {
  margin: 0;
  padding: 0;
  list-style: none;
}

/* The cards overlap: each one hides the bottom 12px of the one before it, and a white edge shows where it starts. */
.fq5-card {
  position: relative;
  border-radius: 8px;
  background: var(--fq5-paper);
  color: #17181c;
  box-shadow: 0 -2px 0 #ffffff;
  transition:
    background-color 450ms var(--k2-ease),
    color 450ms var(--k2-ease),
    transform 450ms var(--k2-ease);
}

.fq5-card + .fq5-card {
  margin-top: -12px;
}

.fq5-card:first-child {
  border-top-left-radius: 0;
  box-shadow: none;
}

.fq5-group-programs .fq5-card:first-child {
  border-top-left-radius: 8px;
  border-top-right-radius: 0;
}

.fq5-pulled {
  background: var(--fq5-sheet);
  color: var(--fq5-on);
}

.fq5-q {
  margin: 0;
}

.fq5-pull {
  display: flex;
  width: 100%;
  min-height: 68px;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 20px 28px;
  border-radius: 8px;
  color: inherit;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 24px;
  text-align: start;
  cursor: pointer;
}

.fq5-card:last-child .fq5-pull {
  min-height: 56px;
  padding-bottom: 16px;
}

.fq5-pull:focus-visible {
  outline: 2px solid #17181c;
  outline-offset: 2px;
}

.fq5-words {
  display: flex;
  flex-wrap: wrap;
  column-gap: 10px;
}

.fq5-es {
  font-weight: 500;
  opacity: 0.75;
}

.fq5-mark {
  position: relative;
  flex: none;
  width: 18px;
  height: 18px;
  margin-top: 3px;
}

.fq5-bar {
  position: absolute;
  top: 8px;
  left: 0;
  width: 18px;
  height: 2px;
  border-radius: 1px;
  background: currentColor;
  transition: transform 420ms var(--k2-ease);
}

.fq5-bar-v {
  transform: rotate(90deg);
}

.fq5-pulled .fq5-bar-v {
  transform: rotate(0deg);
}

/* In place, on a narrow section. */
.fq5-inplace {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition:
    grid-template-rows 420ms var(--k2-ease),
    visibility 0s linear 420ms;
}

.fq5-pulled .fq5-inplace {
  grid-template-rows: 1fr;
  visibility: visible;
  transition:
    grid-template-rows 420ms var(--k2-ease),
    visibility 0s;
}

.fq5-clip {
  min-height: 0;
  overflow: hidden;
}

.fq5-small {
  --r2a-size: 16px;
  --r2a-text: currentColor;
  --r2a-strong: currentColor;
  padding: 0 20px 28px;
}

.fq5-card:last-child .fq5-small {
  padding-bottom: 20px;
}

/* The standing card, on a wide section: the question and its answer together in the middle of the sheet. */
.fq5-stand {
  display: grid;
  padding: 56px 56px 64px;
  transition: background-color 450ms var(--k2-ease);
}

.fq5-panels {
  display: grid;
}

.fq5-panel {
  display: grid;
  grid-area: 1 / 1;
  align-content: center;
  gap: 28px;
  visibility: hidden;
}

.fq5-panel-on {
  visibility: visible;
  animation: fq5-stand 450ms var(--k2-ease) both;
}

@keyframes fq5-stand {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
}

.fq5-big {
  max-width: 13em;
  margin: 0;
  padding-right: 40px;
  color: var(--k2-paper-ink);
  font-family: var(--font-heading);
  font-size: 38px;
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.05;
  text-wrap: balance;
}

.fq5-large {
  --r2a-size: 19px;
  --r2a-gap: 12px;
  --r2a-measure: 26em;
  --r2a-text: var(--k2-paper-ink);
  --r2a-strong: var(--k2-paper-ink);
  line-height: 1.5;
}

.fq5-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 24px;
}

.fq5-action {
  border-radius: 8px;
}

@media (hover: hover) {
  .fq5-card:not(.fq5-pulled):hover {
    transform: translateX(6px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .fq5-card,
  .fq5-bar,
  .fq5-inplace,
  .fq5-pulled .fq5-inplace,
  .fq5-stand {
    transition: none;
  }

  .fq5-panel-on {
    animation: none;
  }

  .fq5-card:not(.fq5-pulled):hover {
    transform: none;
  }
}

@container kit-section (min-width: 640px) {
  .fq5 {
    gap: 56px;
  }

  .fq5-pull {
    padding-inline: 24px;
    font-size: 19px;
  }

  .fq5-small {
    --r2a-size: 17px;
    padding-inline: 24px;
  }
}

@container kit-section (min-width: 1024px) {
  .fq5 {
    gap: 64px;
  }

  .fq5-desk {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    align-items: stretch;
    gap: 64px;
  }

  /* The pulled card reaches across the gap into the standing sheet: one paper from the file to the answer. */
  .fq5-pulled {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }

  .fq5-pulled::after {
    position: absolute;
    top: 0;
    bottom: 12px;
    left: 100%;
    width: 72px;
    background: var(--fq5-sheet);
    content: '';
    transform-origin: left;
    animation: fq5-reach 450ms var(--k2-ease) both;
  }

  .fq5-card:last-child.fq5-pulled::after {
    bottom: 0;
  }

  .fq5-pulled .fq5-mark {
    visibility: hidden;
  }

  .fq5-stand-foot {
    border-bottom-left-radius: 0;
  }
}

@keyframes fq5-reach {
  from {
    transform: scaleX(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .fq5-pulled::after {
    animation: none;
  }
}

@container kit-section (min-width: 1280px) {
  .fq5-stand {
    padding: 64px 72px 72px;
  }

  .fq5-big {
    font-size: 40px;
    line-height: 44px;
  }

  .fq5-large {
    --r2a-size: 20px;
    line-height: 29px;
  }
}
</style>
