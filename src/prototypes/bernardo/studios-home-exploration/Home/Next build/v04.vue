<!-- @studio-id h8hah76894mv61tt -->
<!-- One big, four small: Learning pathways takes half the board on one flat cobalt sheet, four large origami skills climbing one line; the other four subjects stay quiet, each one line and one picture. -->
<script setup lang="ts">
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Action from '../_kit2/Action.vue'
import Paper from '../_kit2/Paper.vue'
import Walk from '../_next-build/r2-Walk.vue'
import frog from '../_next-build/r2-art/pixel-stitch-frog.webp'
import {
  aesthetics,
  aiExample,
  lede,
  pixelStitch,
  primary,
  quest,
  recognition,
  subjects,
  title,
  tryLabel,
} from '../_next-build/r2-content'

// The code line broken where a person would break it, so it can be set large in a narrow cell.
const [codeHead, codeTail] = aiExample.code.split(' += ')
</script>

<template>
  <Sheet>
    <div class="nb4-head">
      <Title class="nb4-title" :title="title" :lede="lede" />
      <div class="nb4-actions">
        <Action :label="primary" />
        <Action :label="tryLabel" kind="ghost" :href="pixelStitch.url" />
      </div>
    </div>

    <div class="nb4-board">
      <Paper as="section" color="cobalt" corner="tr" :fold="44" class="nb4-big" aria-labelledby="nb4-pathways">
        <div>
          <h3 id="nb4-pathways" class="nb4-big-title">{{ subjects.pathways.title }}</h3>
          <p class="nb4-big-line">{{ subjects.pathways.line }}</p>
        </div>
        <Walk class="nb4-walk" switchback />
      </Paper>

      <!-- The four quiet subjects: a title, one line and one picture each, on shared rows. -->
      <section class="nb4-cell nb4-quests" aria-labelledby="nb4-quests">
        <h3 id="nb4-quests" class="nb4-cell-title">{{ subjects.quests.title }}</h3>
        <p class="nb4-cell-line">{{ subjects.quests.line }}</p>
        <img
          :src="quest.banner"
          :alt="`${quest.name}, a program of ${quest.detail}`"
          class="nb4-art nb4-cover"
        />
      </section>

      <section class="nb4-cell nb4-ai" aria-labelledby="nb4-ai">
        <h3 id="nb4-ai" class="nb4-cell-title">{{ subjects.ai.title }}</h3>
        <p class="nb4-cell-line">{{ subjects.ai.line }}</p>
        <div class="nb4-art nb4-code" role="img" :aria-label="`Sample code: ${aiExample.code}, marked as suggested by AI`">
          <pre><span class="nb4-comment"># Suggested by AI</span>
{{ codeHead }} +=
    {{ codeTail }}</pre>
        </div>
      </section>

      <section class="nb4-cell nb4-tools" aria-labelledby="nb4-tools">
        <h3 id="nb4-tools" class="nb4-cell-title">{{ subjects.tools.title }}</h3>
        <p class="nb4-cell-line">{{ subjects.tools.line }}</p>
        <a :href="pixelStitch.url" target="_blank" rel="noopener" class="nb4-art nb4-shot">
          <img :src="frog" :alt="`A frog sprite drawn in ${pixelStitch.name}`" />
        </a>
      </section>

      <section class="nb4-cell nb4-xp" aria-labelledby="nb4-xp">
        <h3 id="nb4-xp" class="nb4-cell-title">{{ subjects.xp.title }}</h3>
        <p class="nb4-cell-line">
          Sample: the frog earned XP in {{ recognition.skill }}, recognised by the program leader.
        </p>
        <div class="nb4-art nb4-reward">
          <img :src="aesthetics.art" :alt="recognition.skill" class="nb4-token" />
          <strong>+{{ recognition.xp }} XP</strong>
        </div>
      </section>
    </div>
  </Sheet>
</template>

<style scoped>
.nb4-head {
  display: grid;
  gap: 28px;
}

.nb4-actions {
  display: grid;
  gap: 8px;
}

.nb4-actions :deep(.k2-action) {
  border-radius: 8px;
}

.nb4-board {
  --nb4-art: 120px;
  display: grid;
  margin-top: 24px;
}

/* The one flat colour: Learning pathways. */
.nb4-big {
  display: grid;
  grid-template-rows: auto 1fr;
  gap: 28px;
  padding: 28px 20px 24px;
}

.nb4-walk {
  --nbw-h: 72px;
  --nbw-w: 23%;
  --nbw-rise: 16px;
  align-self: end;
}

.nb4-big-title,
.nb4-cell-title {
  margin: 0;
  color: var(--k2-ink);
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 28px;
}

.nb4-big-line,
.nb4-cell-line {
  max-width: 30em;
  margin: 8px 0 0;
  color: var(--k2-text);
  font-size: 16px;
  line-height: 24px;
  text-wrap: pretty;
}

.nb4-big-line {
  color: #1a439f;
}

/* The four quiet subjects: white, separated by hairlines only. */
.nb4-cell {
  display: grid;
  grid-template-rows: auto auto 1fr;
  padding: 16px 0 20px;
  border-top: 1px solid var(--k2-rule);
}

.nb4-quests {
  border-top: 0;
}

/* Every picture takes the same box, so the four line up. */
.nb4-art {
  align-self: start;
  height: var(--nb4-art);
  margin: 16px 0 0;
}

.nb4-cover {
  display: block;
  width: 100%;
  border-radius: 8px;
  object-fit: cover;
  object-position: 48% 50%;
}

.nb4-code {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 20px;
  overflow: hidden;
  border-radius: 8px;
  background: #f5f5f3;
  color: var(--k2-ink);
}

.nb4-code pre {
  margin: 0;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 18px;
  line-height: 28px;
}

.nb4-comment {
  color: #145a29;
}

.nb4-reward {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 12px;
}

.nb4-token {
  height: 100%;
  width: auto;
  flex: none;
  object-fit: contain;
  object-position: left bottom;
}

.nb4-reward strong {
  padding-bottom: 6px;
  color: var(--k2-ink);
  font-family: var(--font-heading);
  font-size: 28px;
  letter-spacing: -0.02em;
  line-height: 1;
  white-space: nowrap;
}

/* The frog alone on the clean page, its own shadow under it. */
.nb4-shot {
  display: block;
  justify-self: start;
  border-radius: 8px;
  outline-offset: 4px;
}

.nb4-shot img {
  display: block;
  height: 100%;
  width: auto;
  image-rendering: pixelated;
  transition: transform 0.5s var(--k2-ease);
}

@media (hover: hover) {
  .nb4-shot:hover img {
    transform: translateY(-6px);
  }
}

@container kit-section (min-width: 640px) {
  .nb4-head {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
    gap: 40px;
  }

  .nb4-actions {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  /* Each pair of subjects shares three rows (title, line, picture), so their parts sit on the same lines. */
  .nb4-board {
    --nb4-art: 144px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: auto repeat(2, auto auto minmax(0, 1fr));
    margin-top: 56px;
  }

  .nb4-big {
    grid-row: 1;
    grid-column: 1 / -1;
    margin-bottom: 8px;
    padding: 36px 36px 32px;
  }

  .nb4-walk {
    --nbw-h: 128px;
    --nbw-w: 24%;
    --nbw-rise: 24px;
  }

  .nb4-cell {
    grid-template-rows: subgrid;
    grid-row: span 3;
    padding: 32px;
  }

  .nb4-quests {
    grid-area: 2 / 1 / span 3;
  }

  .nb4-ai {
    grid-area: 2 / 2 / span 3;
  }

  .nb4-tools {
    grid-area: 5 / 1 / span 3;
  }

  .nb4-xp {
    grid-area: 5 / 2 / span 3;
  }

  .nb4-quests,
  .nb4-tools {
    padding-left: 0;
    border-right: 1px solid var(--k2-rule);
  }

  .nb4-ai,
  .nb4-xp {
    padding-right: 0;
  }

  .nb4-ai {
    border-top: 0;
  }

  .nb4-cell-line {
    font-size: 17px;
    line-height: 26px;
  }

  .nb4-art {
    margin-top: 24px;
  }
}

/* Desktop: the flat sheet takes the left half, six rows tall; the four quiet subjects share the right half. */
@container kit-section (min-width: 1200px) {
  .nb4-head {
    gap: 64px;
  }

  .nb4-board {
    --nb4-art: 160px;
    grid-template-columns: minmax(0, 6fr) minmax(0, 3fr) minmax(0, 3fr);
    grid-template-rows: repeat(2, auto auto minmax(0, 1fr));
    margin-top: 64px;
  }

  .nb4-big {
    grid-area: 1 / 1 / span 6;
    margin: 0 8px 0 0;
    padding: 40px 40px 36px;
  }

  .nb4-big-title {
    font-size: 32px;
    line-height: 36px;
  }

  .nb4-big-line {
    font-size: 18px;
    line-height: 26px;
  }

  .nb4-walk {
    --nbw-h: 180px;
    --nbw-w: 35%;
    --nbw-rise: 72px;
  }

  .nb4-cell {
    padding: 32px 0 40px 32px;
  }

  .nb4-quests {
    grid-area: 1 / 2 / span 3;
  }

  .nb4-ai {
    grid-area: 1 / 3 / span 3;
  }

  .nb4-tools {
    grid-area: 4 / 2 / span 3;
  }

  .nb4-xp {
    grid-area: 4 / 3 / span 3;
  }

  .nb4-quests,
  .nb4-tools {
    padding-right: 32px;
    padding-left: 32px;
  }

  /* The top row's titles line up with the sheet's. */
  .nb4-quests,
  .nb4-ai {
    padding-top: 44px;
  }

  .nb4-xp,
  .nb4-tools {
    padding-bottom: 0;
  }

  .nb4-code pre {
    font-size: 20px;
    line-height: 30px;
  }

  /* The piece a little smaller than the box, so the amount fits beside it in a third of the board. */
  .nb4-token {
    height: 132px;
  }

  .nb4-reward strong {
    font-size: 24px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .nb4-shot img {
    transition: none;
  }
}
</style>
