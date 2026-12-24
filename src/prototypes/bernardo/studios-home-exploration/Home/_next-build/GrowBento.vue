<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, type Component } from 'vue'
import { useSection } from '../_kit/motion'
import SectionLink from '../_kit/SectionLink.vue'
import AiPiece from './AiPiece.vue'
import PathPiece from './PathPiece.vue'
import QuestPiece from './QuestPiece.vue'
import ToolPiece from './ToolPiece.vue'
import XpPiece from './XpPiece.vue'
import { cells, downTo, type CellId } from './content'

// v03's bento: one cell is open at a time and plays a short demonstration of its interface. A resting pointer,
// keyboard focus or a tap opens a cell; the others make room. The cells' size changes at once, and their
// backgrounds and faces travel from where they were with transforms only (FLIP), so nothing animates layout.
const items: { id: CellId; piece: Component }[] = [
  { id: 'pathways', piece: PathPiece },
  { id: 'quests', piece: QuestPiece },
  { id: 'xp', piece: XpPiece },
  { id: 'tools', piece: ToolPiece },
  { id: 'ai', piece: AiPiece },
]

const { reduced } = useSection()
const active = ref<CellId>('pathways')
// Counts openings, so a cell's demonstration starts again each time it opens.
const plays = ref<Record<string, number>>({})
const root = ref<HTMLElement>()
const cellEls = ref<HTMLElement[]>([])

const said = computed(() => `${cells[active.value].title} open`)

let hoverTimer: ReturnType<typeof setTimeout> | undefined
// While cells travel, the one under a still pointer changes; hovering waits until they settle.
let settledAt = 0

function rects() {
  return new Map(cellEls.value.map((el) => [el.dataset.cell, el.getBoundingClientRect()]))
}

function open(id: CellId) {
  if (id === active.value) return
  const before = reduced.value ? null : rects()
  active.value = id
  plays.value = { ...plays.value, [id]: (plays.value[id] ?? 0) + 1 }
  settledAt = performance.now() + 500
  if (!before) return
  nextTick(() => {
    for (const el of cellEls.value) {
      const from = before.get(el.dataset.cell)
      const back = el.querySelector<HTMLElement>('.nb3-back')
      const face = el.querySelector<HTMLElement>('.nb3-heading')
      if (!from || !back) continue
      const to = el.getBoundingClientRect()
      const dx = from.left - to.left
      const dy = from.top - to.top
      back.style.transition = 'none'
      back.style.transform = `translate(${dx}px, ${dy}px) scale(${from.width / to.width}, ${from.height / to.height})`
      if (face) {
        face.style.transition = 'none'
        face.style.transform = `translate(${dx}px, ${dy}px)`
      }
    }
    // Read once so the starting transforms apply before the transition back to none.
    void root.value?.offsetWidth
    requestAnimationFrame(() => {
      for (const el of cellEls.value) {
        for (const part of el.querySelectorAll<HTMLElement>('.nb3-back, .nb3-heading')) {
          part.style.transition = 'transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)'
          part.style.transform = ''
        }
      }
    })
  })
}

function hover(event: PointerEvent, id: CellId) {
  if (event.pointerType !== 'mouse') return
  clearTimeout(hoverTimer)
  hoverTimer = setTimeout(() => {
    if (performance.now() < settledAt) return
    open(id)
  }, 140)
}

function leave() {
  clearTimeout(hoverTimer)
}

onBeforeUnmount(() => clearTimeout(hoverTimer))
</script>

<template>
  <div ref="root" class="nb3-bento">
    <div
      v-for="item in items"
      :key="item.id"
      ref="cellEls"
      class="nb3-cell"
      :class="{ 'nb3-open': active === item.id }"
      :data-cell="item.id"
      :style="{ '--cell-color': cells[item.id].color, '--cell-ink': cells[item.id].ink, '--cell-soft': cells[item.id].soft, '--cell-wash': cells[item.id].wash }"
      @pointerenter="hover($event, item.id)"
      @pointerleave="leave"
      @focusin="open(item.id)"
    >
      <span class="nb3-back" aria-hidden="true" />
      <h3 class="nb3-heading">
        <button
          :id="`nb3-face-${item.id}`"
          type="button"
          class="nb3-face"
          :aria-expanded="active === item.id"
          :aria-controls="`nb3-panel-${item.id}`"
          @click="open(item.id)"
        >
          <span :key="String(active === item.id)" class="nb3-face-inner">
            <img class="nb3-clay" :src="cells[item.id].clay" alt="" width="120" height="120" />
            <span class="nb3-title">{{ cells[item.id].title }}</span>
            <UIcon v-if="active !== item.id" name="i-lucide-plus" class="nb3-more size-5" aria-hidden="true" />
          </span>
        </button>
      </h3>
      <div
        v-show="active === item.id"
        :id="`nb3-panel-${item.id}`"
        class="nb3-panel"
        role="region"
        :aria-labelledby="`nb3-face-${item.id}`"
      >
        <p class="nb3-line">
          {{ cells[item.id].line }}
          <SectionLink v-if="downTo[item.id]" v-bind="downTo[item.id]!" class="nb3-down" />
        </p>
        <div class="nb3-demo">
          <component :is="item.piece" :key="plays[item.id] ?? 0" play />
        </div>
      </div>
    </div>
    <p class="sr-only" aria-live="polite">{{ said }}</p>
  </div>
</template>

<style scoped>
/* Phone and tablet: a column. The open cell is tall, the others are rows, so the total height never changes. */
.nb3-bento {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.nb3-cell {
  position: relative;
  display: flex;
  flex: none;
  flex-direction: column;
  height: 76px;
}

.nb3-open {
  height: 530px;
}

.nb3-back {
  position: absolute;
  inset: 0;
  border: 1px solid color-mix(in srgb, var(--cell-color) 25%, #fff);
  border-radius: var(--kit-radius-xl);
  background: var(--cell-soft);
  transform-origin: 0 0;
}

.nb3-open .nb3-back {
  background: linear-gradient(160deg, var(--cell-wash), var(--cell-soft) 70%);
}

.nb3-heading {
  position: relative;
  margin: 0;
}

.nb3-face {
  display: block;
  width: 100%;
  min-height: 76px;
  padding: 0;
  border: 0;
  border-radius: var(--kit-radius-xl);
  background: none;
  color: inherit;
  cursor: pointer;
  font: inherit;
  text-align: start;
}

.nb3-face:focus-visible {
  outline: 3px solid var(--cell-ink);
  outline-offset: -5px;
}

.nb3-face-inner {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 76px;
  padding: 10px 20px 10px 12px;
  animation: nb3-arrive 0.35s 0.1s ease-out both;
  animation-play-state: var(--kit-play, running);
}

.nb3-clay {
  width: 56px;
  height: 56px;
  flex: none;
  object-fit: contain;
}

.nb3-title {
  flex: 1;
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -0.01em;
  line-height: 1.2;
}

.nb3-more {
  flex: none;
  color: var(--cell-ink);
}

.nb3-panel {
  position: relative;
  display: flex;
  min-height: 0;
  flex: 1;
  flex-direction: column;
  gap: 16px;
  overflow: hidden;
  padding: 0 20px 20px;
  animation: nb3-arrive 0.4s 0.2s ease-out both;
  animation-play-state: var(--kit-play, running);
}

.nb3-line {
  max-width: 440px;
  margin: 0;
  color: #334155;
  font-size: 15px;
  line-height: 1.5;
  text-wrap: pretty;
}

/* On the builder's page, the open cell points down to its own section, at the end of its line. */
.nb3-down {
  min-height: 0;
  margin-left: 4px;
  color: var(--cell-ink);
  vertical-align: baseline;
}

/* The demonstration's stage fills the rest of the open cell; the piece sits in it at the stage's width. */
.nb3-demo {
  display: flex;
  min-height: 0;
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 16px;
  border-radius: var(--kit-radius-lg);
  background: color-mix(in srgb, #fff 62%, transparent);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--cell-color) 18%, transparent);
}

.nb3-demo > * {
  width: 100%;
}

.nb3-demo > .nb-path {
  max-width: none;
  align-self: stretch;
}

@keyframes nb3-arrive {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
}

/* Desktop: one row. The open cell takes most of the width; closed cells stand tall with their clay piece. */
@container kit-section (min-width: 1024px) {
  .nb3-bento {
    flex-direction: row;
    gap: 16px;
    height: 560px;
  }

  .nb3-cell,
  .nb3-open {
    height: auto;
    min-width: 0;
    flex: 1 1 0;
  }

  .nb3-open {
    flex-grow: 2.9;
  }

  .nb3-cell:not(.nb3-open) .nb3-heading {
    display: flex;
    flex: 1;
  }

  .nb3-cell:not(.nb3-open) .nb3-face {
    display: flex;
    flex: 1;
  }

  .nb3-cell:not(.nb3-open) .nb3-face-inner {
    flex: 1;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-end;
    gap: 16px;
    padding: 24px 20px;
  }

  .nb3-cell:not(.nb3-open) .nb3-clay {
    width: 112px;
    height: 112px;
    margin: auto 0;
    align-self: center;
  }

  .nb3-cell:not(.nb3-open) .nb3-title {
    flex: none;
  }

  .nb3-cell:not(.nb3-open) .nb3-more {
    position: absolute;
    top: 20px;
    right: 20px;
  }

  .nb3-open .nb3-face-inner {
    padding: 20px 28px 12px 20px;
  }

  .nb3-open .nb3-title {
    font-size: 24px;
  }

  .nb3-panel {
    padding: 0 28px 28px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .nb3-face-inner,
  .nb3-panel {
    animation: none;
  }
}
</style>
