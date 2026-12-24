<!-- @studio-id qg7jb24anbxp4102 -->
<!-- Type-led: no cells. The five subjects as five large lines, and one large paper stage beside them that shows the pointed one at full size; the first is open on arrival, and on a phone each opens under its line. -->
<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Action from '../_kit2/Action.vue'
import Paper from '../_kit2/Paper.vue'
import { papers, type PaperId } from '../_kit2/tokens'
import Panel from '../_next-build/r2-v06-Panel.vue'
import {
  lede,
  pixelStitch,
  primary,
  subjectList,
  title,
  tryLabel,
  type SubjectId,
} from '../_next-build/r2-content'

// Each subject's stage is one flat paper.
const stagePaper: Record<SubjectId, PaperId> = {
  quests: 'berry',
  pathways: 'cobalt',
  ai: 'leaf',
  xp: 'butter',
  tools: 'tangerine',
}

const open = ref<SubjectId>('quests')
const names = ref<HTMLButtonElement[]>([])

// Pointing opens after a short pause, so sweeping across the list doesn't flicker through every stage.
let timer: ReturnType<typeof setTimeout> | undefined
function point(id: SubjectId) {
  clearTimeout(timer)
  timer = setTimeout(() => (open.value = id), 90)
}
function leave() {
  clearTimeout(timer)
}
function choose(id: SubjectId) {
  clearTimeout(timer)
  open.value = id
}

// Up and down arrows, Home and End move through the list.
function keys(event: KeyboardEvent, i: number) {
  const last = subjectList.length - 1
  const to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: last }[event.key]
  if (to === undefined) return
  event.preventDefault()
  const next = Math.max(0, Math.min(last, to))
  names.value[next]?.focus()
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <Sheet>
    <div class="nb6-grid">
      <Title class="nb6-head" :title="title" :lede="lede" />

      <ul class="nb6-list" @pointerleave="leave">
        <li v-for="(s, i) in subjectList" :key="s.id" class="nb6-item">
          <button
            :id="`nb6-name-${s.id}`"
            ref="names"
            type="button"
            class="nb6-name"
            :class="{ 'nb6-on': open === s.id }"
            :aria-expanded="open === s.id"
            :aria-controls="`nb6-stage nb6-inline-${s.id}`"
            @pointerenter="point(s.id)"
            @focus="choose(s.id)"
            @click="choose(s.id)"
            @keydown="keys($event, i)"
          >
            <span class="nb6-word">{{ s.title }}</span>
          </button>
          <div
            v-show="open === s.id"
            :id="`nb6-inline-${s.id}`"
            class="nb6-inline"
            :style="{ background: papers[stagePaper[s.id]].paper }"
          >
            <Panel :id="s.id" size="sm" />
          </div>
        </li>
      </ul>

      <div class="nb6-actions">
        <Action :label="primary" />
        <Action :label="tryLabel" kind="ghost" :href="pixelStitch.url" />
      </div>

      <Paper
        id="nb6-stage"
        :color="stagePaper[open]"
        corner="tr"
        :fold="48"
        class="nb6-stage"
        role="region"
        :aria-labelledby="`nb6-name-${open}`"
      >
        <Transition name="nb6-swap" mode="out-in">
          <Panel :key="open" :id="open" />
        </Transition>
      </Paper>
    </div>
  </Sheet>
</template>

<style scoped>
.nb6-grid {
  display: grid;
  grid-template-areas:
    'head'
    'list'
    'actions';
  gap: 28px;
}

.nb6-head {
  grid-area: head;
}

.nb6-actions {
  display: grid;
  grid-area: actions;
  gap: 8px;
  margin-top: 4px;
}

.nb6-actions :deep(.k2-action) {
  border-radius: 8px;
}

.nb6-list {
  grid-area: list;
  margin: 8px 0 0;
  padding: 0;
  border-top: 1px solid var(--k2-rule);
  list-style: none;
}

/* The five names: large and available, the chosen one in ink with a short ink rule under its own width that
   sits on the hairline. */
.nb6-name {
  display: block;
  width: 100%;
  padding: 12px 0 0;
  border-bottom: 1px solid var(--k2-rule);
  color: #555660;
  font-family: var(--font-heading);
  font-size: 26px;
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.12;
  text-align: left;
  cursor: pointer;
  transition: color 0.25s var(--k2-ease);
}

.nb6-word {
  display: inline-block;
  margin-bottom: -2px;
  padding-bottom: 11px;
  border-bottom: 3px solid transparent;
  transition: border-color 0.25s var(--k2-ease);
}

.nb6-name:hover,
.nb6-on {
  color: var(--k2-ink);
}

.nb6-on .nb6-word {
  border-bottom-color: var(--k2-ink);
}

.nb6-name:focus-visible {
  border-radius: 4px;
  outline: 2px solid var(--k2-ink);
  outline-offset: 2px;
}

/* On a phone the open subject unfolds under its name, on its own paper. */
.nb6-inline {
  margin: 12px 0 16px;
  padding: 20px;
  border-radius: 8px;
}

.nb6-stage {
  display: none;
}

@container kit-section (min-width: 640px) {
  .nb6-actions {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .nb6-name {
    font-size: 32px;
  }

  .nb6-inline {
    padding: 28px;
  }
}

/* Desktop (1200px and up, where the stage has room for two cards and the two-tier route): the names and the
   actions on the left; the stage on the right, the same size whatever it shows. */
@container kit-section (min-width: 1200px) {
  .nb6-grid {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    grid-template-rows: auto 1fr auto;
    grid-template-areas:
      'head stage'
      'list stage'
      'actions stage';
    column-gap: 64px;
    row-gap: 0;
  }

  .nb6-list {
    align-self: center;
    margin: 40px 0;
  }

  .nb6-name {
    padding: 16px 0 0;
    font-size: clamp(30px, 3.3cqw, 42px);
  }

  .nb6-inline {
    display: none;
  }

  .nb6-grid .nb6-stage {
    display: block;
    grid-area: stage;
    height: 640px;
    padding: 48px;
    transition:
      background-color 0.45s var(--k2-ease),
      --k2-fold 0.45s var(--k2-ease);
  }
}

/* The one moment: the new subject comes up into the stage while the paper changes colour. */
.nb6-swap-enter-active {
  transition:
    opacity 0.3s var(--k2-ease),
    transform 0.4s var(--k2-ease);
}

.nb6-swap-leave-active {
  transition:
    opacity 0.16s ease-in,
    transform 0.16s ease-in;
}

.nb6-swap-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.nb6-swap-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (prefers-reduced-motion: reduce) {
  .nb6-swap-enter-active,
  .nb6-swap-leave-active,
  .nb6-grid .nb6-stage,
  .nb6-name {
    transition: none;
  }
}
</style>
