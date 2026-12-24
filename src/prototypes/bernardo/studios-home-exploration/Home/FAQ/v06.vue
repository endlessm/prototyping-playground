<!-- @studio-id ryzeshkz2e20arce -->
<!-- Ask it: the eight questions are one paragraph of large type you can press, and each answer opens inside the paragraph on a flat berry sheet, pushing the rest gently down. -->
<script setup lang="ts">
import { ref } from 'vue'
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Action from '../_kit2/Action.vue'
import Paper from '../_kit2/Paper.vue'
import { papers } from '../_kit2/tokens'
import Answer from '../_faq/r2-Answer.vue'
import { askUs, createAccount, firstOpen, groups, title, type R2Faq } from '../_faq/r2-answers'

// Several answers can stay open. An answer only ever opens after the question that was pressed, so the question
// under the pointer never moves.
const open = ref(new Set([firstOpen]))
const toggle = (id: string) => {
  const next = new Set(open.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  open.value = next
}

const look = { '--fq6-berry': papers.berry.sheet }

// Each answer is a note on the berry sheet, its corner folded like the kit's paper.
const slabPaper = { '--k2-paper': papers.berry.sheet, '--k2-turn': papers.berry.fold, '--k2-paper-ink': '#ffffff' }

// The plus travels with the question's last word (or the whole Spanish question), so it never ends up alone on a line.
const ending = (faq: R2Faq) => {
  if (faq.es) return { head: `${faq.question} `, last: faq.es }
  const cut = faq.question.lastIndexOf(' ') + 1
  return { head: faq.question.slice(0, cut), last: faq.question.slice(cut) }
}
</script>

<template>
  <Sheet>
    <div class="fq6" :style="look">
      <Title class="fq6-title" :title="title" />

      <div class="fq6-groups">
        <section
          v-for="group in groups"
          :key="group.id"
          class="fq6-group"
          :aria-labelledby="`fq6-${group.id}`"
        >
          <h3 :id="`fq6-${group.id}`" class="fq6-name">{{ group.name }}</h3>
          <div class="fq6-para">
            <template v-for="faq in group.faqs" :key="faq.id">
              <button
                :id="`fq6-q-${faq.id}`"
                type="button"
                class="fq6-ask"
                :class="{ 'fq6-asked': open.has(faq.id) }"
                :aria-expanded="open.has(faq.id)"
                :aria-controls="`fq6-a-${faq.id}`"
                @click="toggle(faq.id)"
              >
                <span class="fq6-words">{{ ending(faq).head }}</span>
                <span class="fq6-tail">
                  <span :lang="faq.es ? 'es' : undefined" class="fq6-words" :class="{ 'fq6-es': faq.es }">{{
                    ending(faq).last
                  }}</span>
                  <span class="fq6-mark" aria-hidden="true">
                    <span class="fq6-bar" />
                    <span class="fq6-bar fq6-bar-v" />
                  </span>
                </span>
              </button>
              {{ ' ' }}
              <Transition name="fq6-open">
                <div
                  v-if="open.has(faq.id)"
                  :id="`fq6-a-${faq.id}`"
                  class="fq6-answer"
                  role="region"
                  :aria-labelledby="`fq6-q-${faq.id}`"
                >
                  <div class="fq6-clip">
                    <Paper corner="tr" :fold="24" class="fq6-slab" :style="slabPaper">
                      <Answer :faq="faq" class="fq6-body" />
                    </Paper>
                  </div>
                </div>
              </Transition>
            </template>
          </div>
        </section>
      </div>

      <div class="fq6-actions">
        <Action :label="createAccount" class="fq6-action" />
        <Action :label="askUs.label" kind="link" :href="askUs.href" class="fq6-action" />
      </div>
    </div>
  </Sheet>
</template>

<style scoped>
.fq6 {
  display: grid;
  gap: 28px;
}

.fq6-groups {
  display: grid;
  gap: 28px;
}

.fq6-group {
  display: grid;
  gap: 8px;
}

.fq6-name {
  margin: 0;
  color: var(--k2-muted);
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}

/* The paragraph: questions set as running text, each one a whole button that never breaks apart. Lines break
   greedily (never balanced), so opening an answer can't rewrap the lines above the question that was pressed. */
.fq6-para {
  color: var(--k2-ink);
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 28px;
}

.fq6-ask {
  display: inline-block;
  max-width: 100%;
  min-height: 48px;
  margin-right: 12px;
  padding: 10px 0;
  color: inherit;
  font: inherit;
  letter-spacing: inherit;
  text-align: start;
  cursor: pointer;
  transition: color 240ms var(--k2-ease);
}

/* No underline at rest: it appears under the words only under the pointer. */
.fq6-words {
  text-decoration: underline;
  text-decoration-color: transparent;
  text-decoration-thickness: 2px;
  text-underline-offset: 5px;
  transition: text-decoration-color 240ms var(--k2-ease);
}

.fq6-tail {
  white-space: nowrap;
}

.fq6-ask:focus-visible {
  border-radius: 4px;
  outline: 2px solid var(--k2-ink);
  outline-offset: 2px;
}

/* Asked, the question turns berry and its plus becomes a minus; the underline is kept for the pointer. */
.fq6-asked {
  color: var(--fq6-berry);
}

@media (hover: hover) {
  .fq6-ask:hover .fq6-words {
    text-decoration-color: currentColor;
  }
}

.fq6-es {
  font-weight: 500;
}

/* A small plus right after each question, in quiet ink; asked, it is a berry minus. Drawn, so it never changes the
   line's width. */
.fq6-mark {
  position: relative;
  display: inline-block;
  width: 12px;
  height: 12px;
  margin-left: 8px;
  vertical-align: 0.14em;
}

.fq6-bar {
  position: absolute;
  top: 5px;
  left: 0;
  width: 100%;
  height: 2px;
  border-radius: 1px;
  background: var(--k2-muted);
  transition:
    transform 440ms var(--k2-ease),
    background-color 240ms var(--k2-ease);
}

.fq6-asked .fq6-bar,
.fq6-ask:focus-visible .fq6-bar {
  background: var(--fq6-berry);
}

@media (hover: hover) {
  .fq6-ask:hover .fq6-bar {
    background: var(--fq6-berry);
  }
}

.fq6-bar-v {
  transform: rotate(90deg);
}

.fq6-asked .fq6-bar-v {
  transform: rotate(0deg);
}

/* The answer: a flat berry sheet that takes the paragraph's whole width, in quiet body type, never a question. */
.fq6-answer {
  display: grid;
  grid-template-rows: 1fr;
}

.fq6-clip {
  min-height: 0;
  overflow: hidden;
}

/* The answer sheet opens 8px under the asked question and is only as wide as its words. */
.fq6-slab {
  width: fit-content;
  max-width: 100%;
  margin: 8px 0 16px;
  padding: 20px 20px 22px;
  border-radius: 8px;
  background: var(--fq6-berry);
}

.fq6-body {
  --r2a-size: 17px;
  --r2a-measure: 34em;
  --r2a-text: #ffffff;
  --r2a-strong: #ffffff;
  font-family: var(--font-sans);
  font-weight: 400;
  letter-spacing: 0;
}

.fq6-open-enter-active,
.fq6-open-leave-active {
  transition: grid-template-rows 440ms var(--k2-ease);
}

.fq6-open-enter-active .fq6-slab,
.fq6-open-leave-active .fq6-slab {
  transition: opacity 320ms var(--k2-ease);
}

.fq6-open-enter-from,
.fq6-open-leave-to {
  grid-template-rows: 0fr;
}

.fq6-open-enter-from .fq6-slab,
.fq6-open-leave-to .fq6-slab {
  opacity: 0;
}

.fq6-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 24px;
}

.fq6-action {
  border-radius: 8px;
}

@media (prefers-reduced-motion: reduce) {
  .fq6-ask,
  .fq6-words,
  .fq6-bar,
  .fq6-open-enter-active,
  .fq6-open-leave-active,
  .fq6-open-enter-active .fq6-slab,
  .fq6-open-leave-active .fq6-slab {
    transition: none;
  }
}

@container kit-section (min-width: 640px) {
  .fq6 {
    gap: 56px;
  }

  .fq6-para {
    font-size: 32px;
    line-height: 40px;
  }

  .fq6-ask {
    padding-block: 4px;
  }

  .fq6-slab {
    margin: 8px 0 20px;
    padding: 28px 32px 30px;
  }

  .fq6-body {
    --r2a-size: 18px;
  }
}

@container kit-section (min-width: 1024px) {
  .fq6 {
    gap: 64px;
  }

  /* The group's name hangs in the margin, on the baseline of the paragraph's first line. */
  .fq6-group {
    grid-template-columns: 192px minmax(0, 1fr);
    column-gap: 24px;
  }

  .fq6-groups {
    gap: 48px;
  }

  .fq6-name {
    padding-top: 19px;
  }

  .fq6-para {
    font-size: 30px;
    line-height: 38px;
  }

  .fq6-ask {
    min-height: 56px;
    margin-right: 28px;
    padding-block: 9px;
  }

  .fq6-actions {
    padding-left: 216px;
  }

  .fq6-body {
    --r2a-size: 18px;
    --r2a-measure: 36em;
  }
}
</style>
