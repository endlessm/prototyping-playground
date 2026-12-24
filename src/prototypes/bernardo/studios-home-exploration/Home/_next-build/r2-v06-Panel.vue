<script setup lang="ts">
import PixelHero from '../_hero/r2-PixelHero.vue'
import Action from '../_kit2/Action.vue'
import Walk from './r2-Walk.vue'
import {
  aesthetics,
  aiExample,
  pixelStitch,
  pixelStitchEditor,
  quest,
  recognition,
  sidequest,
  subjects,
  type SubjectId,
} from './r2-content'

// v06: what the stage shows for one subject, at full size: its line, then one large thing. `sm` is the same panel
// opened under its name on a phone.
defineProps<{ id: SubjectId; size?: 'lg' | 'sm' }>()
</script>

<template>
  <div class="nb6p" :class="[`nb6p-${id}`, `nb6p-${size ?? 'lg'}`]">
    <p class="nb6p-line">{{ subjects[id].line }}</p>

    <!-- Quests: the size of the sheet is the size of the thing. -->
    <div v-if="id === 'quests'" class="nb6p-sheets">
      <div class="nb6p-sheet nb6p-quest">
        <img :src="quest.banner" :alt="`${quest.name}, the program's banner`" class="nb6p-banner" />
        <strong>{{ quest.name }}</strong>
        <span>{{ quest.detail }}, with a group</span>
      </div>
      <div class="nb6p-sheet nb6p-side">
        <PixelHero palette="berry" :live="false" label="A pixel hero, what the lesson draws" class="nb6p-side-hero" />
        <div class="nb6p-side-words">
          <strong>{{ sidequest.name }}</strong>
          <span>{{ sidequest.detail }}, on your own</span>
        </div>
      </div>
    </div>

    <Walk v-else-if="id === 'pathways'" :switchback="size !== 'sm'" class="nb6p-walk" />

    <div v-else-if="id === 'ai'" class="nb6p-ai">
      <code class="nb6p-code">{{ aiExample.code }}</code>
      <p class="nb6p-said">{{ aiExample.disclosed }}</p>
    </div>

    <figure v-else-if="id === 'xp'" class="nb6p-xp">
      <div class="nb6p-reward">
        <img :src="aesthetics.art" alt="" class="nb6p-token" />
        <strong>+{{ recognition.xp }} XP</strong>
      </div>
      <figcaption class="nb6p-caption">
        <span class="nb6p-for">for the {{ recognition.workshop }}</span>
        <span class="nb6p-work">
          <PixelHero palette="berry" :live="false" label="Sample work: a pixel hero" class="nb6p-hero" />
          <span>Sample work: Pixel hero<br />Recognised by the program leader</span>
        </span>
      </figcaption>
    </figure>

    <div v-else class="nb6p-tools">
      <a :href="pixelStitch.url" target="_blank" rel="noopener" class="nb6p-shot">
        <img :src="pixelStitchEditor" :alt="`${pixelStitch.name}: a frog sprite on its canvas, beside the palette`" />
      </a>
      <Action :label="`Open ${pixelStitch.name}`" kind="link" size="md" :href="pixelStitch.url" class="nb6p-open" />
    </div>
  </div>
</template>

<style scoped>
.nb6p {
  display: grid;
  grid-template-rows: auto 1fr;
  gap: 20px;
  height: 100%;
}

.nb6p-line {
  max-width: 30em;
  margin: 0;
  color: var(--k2-ink);
  font-size: 16px;
  line-height: 24px;
  text-wrap: pretty;
}

.nb6p-lg .nb6p-line {
  font-size: 20px;
  line-height: 28px;
}

/* On the stage the one large thing sits in the middle of the room under the line. */
.nb6p-lg > :not(.nb6p-line) {
  align-self: center;
}

/* Quests: a large sheet for a program, a small one for a lesson. The lesson's hero has climbed half out of its
   card onto the paper. On a phone they stack; on the stage the small one overlaps the large one's corner. */
.nb6p-sheets {
  display: grid;
  justify-items: end;
  max-width: 560px;
  gap: 32px;
}

.nb6p-sheet {
  border-radius: 8px;
  background: #fff;
  color: var(--k2-text);
  font-size: 16px;
  line-height: 22px;
}

.nb6p-sheet strong {
  display: block;
  color: var(--k2-ink);
  font-family: var(--font-heading);
  font-size: 18px;
  letter-spacing: -0.02em;
  line-height: 24px;
}

.nb6p-quest {
  justify-self: stretch;
  padding: 12px 12px 18px;
}

.nb6p-banner {
  display: block;
  width: 100%;
  margin: 0 0 14px;
  aspect-ratio: 16 / 10;
  border-radius: 4px;
  object-fit: cover;
}

.nb6p-side {
  position: relative;
  display: flex;
  align-items: center;
  gap: 14px;
  width: min(100%, 286px);
  padding: 12px 16px 12px 12px;
  box-shadow: 0 8px 20px rgb(25 24 29 / 10%);
}

.nb6p-side-hero {
  width: 72px;
  height: 72px;
  flex: none;
  margin-top: -36px;
}

.nb6p-lg .nb6p-sheets {
  position: relative;
  display: block;
  height: 492px;
}

.nb6p-lg .nb6p-sheet {
  position: absolute;
}

.nb6p-lg .nb6p-quest {
  top: 0;
  left: 0;
  width: 416px;
  padding: 12px 12px 22px;
}

.nb6p-lg .nb6p-banner {
  margin-bottom: 18px;
}

.nb6p-lg .nb6p-quest strong {
  font-size: 30px;
  line-height: 36px;
}

.nb6p-lg .nb6p-side {
  right: 0;
  bottom: 27px;
  display: block;
  width: 264px;
  padding: 68px 24px 24px;
}

.nb6p-lg .nb6p-side-hero {
  position: absolute;
  top: -72px;
  right: 24px;
  width: 128px;
  height: 128px;
  margin: 0;
}

.nb6p-lg .nb6p-side strong {
  font-size: 22px;
  line-height: 28px;
}

.nb6p-walk {
  --nbw-h: 72px;
  --nbw-w: 23%;
  --nbw-rise: 14px;
  align-self: end;
}

.nb6p-lg .nb6p-walk {
  --nbw-h: 170px;
  --nbw-w: 25%;
  --nbw-rise: 40px;
}

/* Wide enough for the two-tier route: each piece near 200px. */
@container kit-section (min-width: 1200px) {
  .nb6p-lg .nb6p-walk {
    --nbw-h: 168px;
    --nbw-w: 36%;
    --nbw-rise: 28px;
  }
}

/* AI: the line of code, then what it is and what it does, said plainly and large. */
.nb6p-ai {
  display: grid;
  align-self: end;
  gap: 16px;
}

.nb6p-code {
  justify-self: start;
  max-width: 100%;
  padding: 10px 14px;
  border-radius: 8px;
  background: #17181c;
  color: #f5f5f3;
  font-size: 14px;
  line-height: 20px;
  overflow-wrap: anywhere;
}

.nb6p-said {
  margin: 0;
  color: var(--k2-ink);
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.2;
  text-wrap: balance;
}

.nb6p-lg .nb6p-ai {
  gap: 28px;
}

.nb6p-lg .nb6p-code {
  padding: 16px 20px;
  font-size: 19px;
  line-height: 26px;
}

.nb6p-lg .nb6p-said {
  max-width: 14em;
  font-size: 40px;
  line-height: 1.08;
}

/* XP: the skill's origami piece and the amount, large; under them what earned it and who recognised it. */
.nb6p-xp {
  display: grid;
  align-self: end;
  gap: 16px;
  margin: 0;
}

.nb6p-reward {
  display: flex;
  align-items: center;
  gap: 16px;
}

.nb6p-token {
  width: 112px;
  height: 96px;
  object-fit: contain;
}

.nb6p-reward strong {
  color: var(--k2-ink);
  font-family: var(--font-heading);
  font-size: 40px;
  letter-spacing: -0.03em;
  line-height: 1;
  white-space: nowrap;
}

.nb6p-caption {
  display: grid;
  gap: 12px;
  color: var(--k2-text);
  font-size: 14px;
  line-height: 20px;
}

.nb6p-work {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--k2-muted);
}

.nb6p-hero {
  width: 48px;
  height: 48px;
  flex: none;
}

.nb6p-lg .nb6p-token {
  width: 240px;
  height: 200px;
}

.nb6p-lg .nb6p-reward {
  gap: 28px;
}

.nb6p-lg .nb6p-reward strong {
  font-size: 80px;
}

.nb6p-lg .nb6p-caption {
  font-size: 16px;
  line-height: 24px;
}

/* Tools: the real Pixel Stitch, big, and the way to open it. */
.nb6p-tools {
  display: grid;
  align-self: end;
  justify-items: start;
  gap: 4px;
}

.nb6p-shot {
  display: block;
  width: 100%;
  overflow: hidden;
  border-radius: 8px;
  background: #fff;
  outline-offset: 3px;
}

.nb6p-shot img {
  display: block;
  width: 100%;
  aspect-ratio: 2 / 1;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

@media (hover: hover) {
  .nb6p-shot:hover img {
    transform: scale(1.02);
  }
}

.nb6p-open :deep(.k2-action),
.nb6p-open {
  border-radius: 8px;
}

@media (prefers-reduced-motion: reduce) {
  .nb6p-shot img {
    transition: none;
  }
}
</style>
