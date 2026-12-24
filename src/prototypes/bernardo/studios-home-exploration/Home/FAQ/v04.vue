<!-- @studio-id qt79fwnhzzd94etg -->
<!-- Two quiet lists: the title large across the width, then the two groups of questions side by side as hairline lists whose answers open in place; type and spacing are the whole design. -->
<script setup lang="ts">
import { ref } from 'vue'
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Action from '../_kit2/Action.vue'
import { papers } from '../_kit2/tokens'
import Answer from '../_faq/r2-Answer.vue'
import { askUs, createAccount, firstOpen, groups, title } from '../_faq/r2-answers'

// Several answers can stay open; the price is open when the page arrives.
const open = ref(new Set([firstOpen]))
const toggle = (id: string) => {
  const next = new Set(open.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  open.value = next
}

// One paper per group, for the plus and minus only.
const mark = { start: papers.tangerine.sheet, programs: papers.cobalt.sheet }
</script>

<template>
  <Sheet>
    <div class="fq4">
      <Title class="fq4-title" :title="title" />

      <div class="fq4-groups">
        <section
          v-for="group in groups"
          :key="group.id"
          class="fq4-group"
          :class="`fq4-group-${group.id}`"
          :aria-labelledby="`fq4-${group.id}`"
          :style="{ '--fq4-mark': mark[group.id] }"
        >
          <h3 :id="`fq4-${group.id}`" class="fq4-name">{{ group.name }}</h3>
          <ul class="fq4-list">
            <li
              v-for="faq in group.faqs"
              :key="faq.id"
              class="fq4-row"
              :class="{ 'fq4-open': open.has(faq.id) }"
            >
              <h4 class="fq4-q">
                <button
                  :id="`fq4-q-${faq.id}`"
                  type="button"
                  class="fq4-trigger"
                  :aria-expanded="open.has(faq.id)"
                  :aria-controls="`fq4-a-${faq.id}`"
                  @click="toggle(faq.id)"
                >
                  <span class="fq4-words">
                    <span>{{ faq.question }}</span>
                    <span v-if="faq.es" lang="es" class="fq4-es">{{ faq.es }}</span>
                  </span>
                  <span class="fq4-mark" aria-hidden="true">
                    <span class="fq4-bar" />
                    <span class="fq4-bar fq4-bar-v" />
                  </span>
                </button>
              </h4>
              <div
                :id="`fq4-a-${faq.id}`"
                class="fq4-answer"
                role="region"
                :aria-labelledby="`fq4-q-${faq.id}`"
              >
                <div class="fq4-clip">
                  <Answer :faq="faq" class="fq4-body" />
                </div>
              </div>
            </li>
          </ul>
        </section>

        <div class="fq4-actions">
          <Action :label="createAccount" class="fq4-action" />
          <Action :label="askUs.label" kind="link" :href="askUs.href" class="fq4-action" />
        </div>
      </div>
    </div>
  </Sheet>
</template>

<style scoped>
.fq4 {
  display: grid;
  gap: 32px;
}

.fq4-title :deep(.k2-title) {
  max-width: none;
}

.fq4-groups {
  display: grid;
  gap: 24px;
}

.fq4-name {
  margin: 0 0 12px;
  color: var(--k2-ink);
  font-size: 16px;
  font-weight: 700;
  line-height: 22px;
}

.fq4-list {
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--k2-ink);
  list-style: none;
}

.fq4-row {
  position: relative;
  border-bottom: 1px solid var(--k2-rule);
}

/* An open question opens under a rule in its group's colour, drawn out from the minus's side across the row. */
.fq4-row::after {
  position: absolute;
  top: -1px;
  right: 0;
  left: 0;
  height: 2px;
  background: var(--fq4-mark);
  content: '';
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 420ms var(--k2-ease);
}

.fq4-open::after {
  transform: none;
}

.fq4-q {
  margin: 0;
}

.fq4-trigger {
  display: flex;
  width: 100%;
  min-height: 56px;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 12px 0;
  border-radius: 4px;
  color: var(--k2-ink);
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.01em;
  line-height: 1.3;
  text-align: start;
  cursor: pointer;
}

.fq4-trigger:focus-visible {
  outline: 2px solid var(--k2-ink);
  outline-offset: 2px;
}

.fq4-words {
  display: flex;
  flex-wrap: wrap;
  column-gap: 12px;
  row-gap: 2px;
}

.fq4-es {
  color: var(--k2-muted);
  font-weight: 500;
}

/* The plus: two bars in the group's colour. Open, the upright one lies flat and it reads as a minus. */
.fq4-mark {
  position: relative;
  flex: none;
  width: 20px;
  height: 20px;
}

.fq4-bar {
  position: absolute;
  top: 9px;
  left: 0;
  width: 20px;
  height: 2px;
  border-radius: 1px;
  background: var(--k2-muted);
  transition:
    transform 420ms var(--k2-ease),
    background-color 240ms var(--k2-ease);
}

/* The group's colour is kept for the open minus and for the question under the pointer or the keyboard. */
.fq4-open .fq4-bar,
.fq4-trigger:focus-visible .fq4-bar {
  background: var(--fq4-mark);
}

@media (hover: hover) {
  .fq4-trigger:hover .fq4-bar {
    background: var(--fq4-mark);
  }
}

.fq4-bar-v {
  transform: rotate(90deg);
}

.fq4-open .fq4-bar-v {
  transform: rotate(0deg);
}

/* The answer opens by its own height; closed, it is out of the keyboard's reach too. */
.fq4-answer {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition:
    grid-template-rows 420ms var(--k2-ease),
    visibility 0s linear 420ms;
}

.fq4-open .fq4-answer {
  grid-template-rows: 1fr;
  visibility: visible;
  transition:
    grid-template-rows 420ms var(--k2-ease),
    visibility 0s;
}

.fq4-clip {
  min-height: 0;
  overflow: hidden;
}

.fq4-body {
  --r2a-size: 16px;
  --r2a-measure: 34em;
  padding: 0 0 20px;
  opacity: 0;
  transform: translateY(-6px);
  transition:
    opacity 300ms var(--k2-ease),
    transform 420ms var(--k2-ease);
}

.fq4-open .fq4-body {
  opacity: 1;
  transform: none;
  transition-delay: 80ms;
}

.fq4-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 20px;
}

.fq4-action {
  border-radius: 8px;
}

@media (prefers-reduced-motion: reduce) {
  .fq4-bar,
  .fq4-row::after,
  .fq4-answer,
  .fq4-open .fq4-answer,
  .fq4-body,
  .fq4-open .fq4-body {
    transition: none;
  }
}

@container kit-section (min-width: 640px) {
  .fq4 {
    gap: 64px;
  }

  .fq4-groups {
    gap: 48px;
  }

  .fq4-trigger {
    min-height: 64px;
    padding-block: 14px;
    font-size: 20px;
  }

  .fq4-body {
    --r2a-size: 17px;
    padding: 0 40px 24px 0;
  }
}

@container kit-section (min-width: 1024px) {
  .fq4 {
    gap: 56px;
  }

  .fq4-body {
    --r2a-size: 18px;
  }

  .fq4-title :deep(.k2-title) {
    font-size: 88px;
    letter-spacing: -0.04em;
    line-height: 0.96;
  }

  /* The two groups side by side; the actions belong to both, so they end the section under them. */
  .fq4-groups {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-areas:
      'start programs'
      'actions actions';
    align-items: start;
    column-gap: 72px;
    row-gap: 40px;
  }

  .fq4-group-start {
    grid-area: start;
  }

  .fq4-group-programs {
    grid-area: programs;
  }

  .fq4-actions {
    grid-area: actions;
    align-self: start;
  }
}
</style>
