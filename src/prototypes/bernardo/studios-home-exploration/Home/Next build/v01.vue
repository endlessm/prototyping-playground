<!-- @studio-id nkvz5v8p91f2wt5w -->
<!-- Two cells over three: each cell names one side of the platform in a line and shows a whole piece of its real interface. -->
<script setup lang="ts">
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import SectionLink from '../_kit/SectionLink.vue'
import AiPiece from '../_next-build/AiPiece.vue'
import PathPiece from '../_next-build/PathPiece.vue'
import QuestPiece from '../_next-build/QuestPiece.vue'
import ToolPiece from '../_next-build/ToolPiece.vue'
import XpPiece from '../_next-build/XpPiece.vue'
import { cells, downTo } from '../_next-build/content'

const grid = [
  { cell: cells.quests, piece: QuestPiece },
  { cell: cells.pathways, piece: PathPiece },
  { cell: cells.ai, piece: AiPiece },
  { cell: cells.xp, piece: XpPiece },
  { cell: cells.tools, piece: ToolPiece },
]
</script>

<template>
  <KitSection lines glow="left" :tints="['#ff6900', '#ad46ff']" :strength="0.4">
    <SectionHeading
      title="Your next build starts here"
      lede="Skills, tools and people to take you from a first idea to a game others play."
    />
    <ul class="nb1-grid">
      <li
        v-for="item in grid"
        :key="item.cell.id"
        class="nb1-cell"
        :class="`nb1-${item.cell.id}`"
        :style="{ '--cell-color': item.cell.color, '--cell-ink': item.cell.ink, '--cell-soft': item.cell.soft }"
      >
        <div class="nb1-text">
          <span class="nb1-icon" aria-hidden="true"><UIcon :name="item.cell.icon" class="size-5" /></span>
          <h3 class="nb1-title">{{ item.cell.title }}</h3>
          <p class="nb1-line">{{ item.cell.line }}</p>
          <SectionLink v-if="downTo[item.cell.id]" v-bind="downTo[item.cell.id]!" class="nb1-down" />
          <dl v-if="item.cell.id === 'quests'" class="nb1-key">
            <div>
              <dt class="nb1-kind">Quest</dt>
              <dd>A whole program</dd>
            </div>
            <div>
              <dt class="nb1-kind nb1-kind-side">Sidequest</dt>
              <dd>A short lesson, any time</dd>
            </div>
          </dl>
        </div>
        <div class="nb1-stage">
          <component :is="item.piece" />
        </div>
      </li>
    </ul>
    <SectionActions class="nb1-actions" />
  </KitSection>
</template>

<style scoped>
.nb1-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
  margin: 40px 0 0;
  padding: 0;
  list-style: none;
}

.nb1-cell {
  display: flex;
  flex-direction: column;
  border: 1px solid color-mix(in srgb, var(--cell-color) 22%, #fff);
  border-radius: var(--kit-radius-xl);
  background: var(--cell-soft);
}

.nb1-text {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: 4px 12px;
  padding: 24px 24px 0;
}

.nb1-icon {
  display: grid;
  width: 40px;
  height: 40px;
  place-items: center;
  border-radius: var(--kit-radius-md);
  background: #fff;
  color: var(--cell-ink);
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--cell-color) 25%, #fff);
}

.nb1-title {
  margin: 0;
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.01em;
  line-height: 1.2;
}

.nb1-line {
  grid-column: 1 / -1;
  max-width: 440px;
  margin: 8px 0 0;
  color: #475569;
  font-size: 15px;
  line-height: 1.5;
  text-wrap: pretty;
}

/* On the builder's page, the cell points down to its own section. */
.nb1-down {
  grid-column: 1 / -1;
  justify-self: start;
  margin-top: 4px;
  color: var(--cell-ink);
}

/* The quest cell's key: what a quest and a sidequest are, in the chips the quest log uses. */
.nb1-key {
  display: none;
  grid-column: 1 / -1;
  gap: 10px;
  margin: 0;
}

.nb1-key div {
  display: flex;
  align-items: center;
  gap: 10px;
}

.nb1-key dd {
  margin: 0;
  color: #334155;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
}

.nb1-kind {
  min-width: 84px;
  padding: 2px 10px;
  border: 1px solid var(--cell-ink);
  border-radius: 999px;
  background: var(--cell-ink);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  line-height: 18px;
  text-align: center;
}

.nb1-kind-side {
  background: #fff;
  color: var(--cell-ink);
}

/* Every piece is shown whole; on a phone it takes the cell's full width. */
.nb1-stage {
  display: flex;
  flex: 1;
  align-items: flex-start;
  padding: 24px;
}

.nb1-stage > * {
  width: 100%;
}

.nb1-actions {
  margin-top: 40px;
}

@container kit-section (min-width: 640px) {
  .nb1-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }

  .nb1-tools {
    grid-column: 1 / -1;
  }

  .nb1-tools .nb1-stage {
    justify-content: center;
  }

  .nb1-text {
    padding: 28px 28px 0;
  }

  .nb1-stage {
    padding: 24px 28px 28px;
  }
}

/* Desktop: two cells over three. Quests puts its log beside its text and key; Learning Pathways stacks. */
@container kit-section (min-width: 1024px) {
  .nb1-grid {
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 24px;
    margin-top: 52px;
  }

  .nb1-cell {
    grid-column: span 2;
  }

  .nb1-quests,
  .nb1-pathways {
    grid-column: span 3;
  }

  .nb1-tools {
    grid-column: span 2;
  }

  .nb1-tools .nb1-stage {
    justify-content: flex-start;
  }

  .nb1-quests {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }

  .nb1-quests .nb1-text {
    grid-template-rows: auto auto 1fr;
    align-items: start;
    padding: 32px 0 32px 32px;
  }

  .nb1-quests .nb1-icon {
    align-self: center;
  }

  .nb1-quests .nb1-key {
    display: grid;
    align-self: end;
  }

  .nb1-quests .nb1-stage {
    padding: 28px;
  }

  .nb1-pathways .nb1-stage > * {
    max-width: none;
  }

  /* The bottom row shares one height: AI's answer box grows to it, XP's two cards meet its top and bottom. */
  .nb1-ai .nb1-stage,
  .nb1-xp .nb1-stage {
    align-items: stretch;
  }

  .nb1-ai .nb-ai,
  .nb1-xp .nb-xp {
    display: flex;
    flex-direction: column;
  }

  .nb1-ai :deep(.nb-ai-step) {
    flex: 1;
    grid-template-rows: auto auto auto 1fr;
  }

  .nb1-xp .nb-xp {
    justify-content: space-between;
  }
}

/* The kit's account button is 36px tall; on a phone it gets a full touch target. */
@container kit-section (max-width: 639px) {
  .nb1-actions :deep(button) {
    min-height: 44px;
  }
}
</style>
