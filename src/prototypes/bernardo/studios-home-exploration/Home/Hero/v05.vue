<!-- @studio-id dtv1acq4hszd9f2t -->
<!-- Four sheets: the switch is the composition. Four tall sheets of paper, one per choice, each with its word set large on its spine; the chosen one opens wide with its headline and content, the others fold down to their word. -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import Action from '../_kit2/Action.vue'
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import TopBar from '../_kit2/TopBar.vue'
import Paper from '../_kit2/Paper.vue'
import { choicePaper, papers, type PaperId } from '../_kit2/tokens'
import { useHeroAnchor, useHeroChoice, useInsidePage } from '../_kit/page'
import { heroChoices, type HeroChoiceId } from '../_kit/tokens'
import { games, playbookPages, requests, training, urls } from '../_hero/content'
import PixelHero from '../_hero/r2-PixelHero.vue'
import StepTrack from '../_hero/r2-StepTrack.vue'
import { heroCopy, requestNotes } from '../_hero/r2-copy'
import { paletteById, palettes, type PaletteId } from '../_hero/r2-sprite'

const { choice, setChoice } = useHeroChoice()
const insidePage = useInsidePage()
const copy = computed(() => heroCopy[choice.value])

const section = ref<InstanceType<typeof Sheet>>()
useHeroAnchor(computed(() => section.value?.$el as HTMLElement | undefined))

const paperOf: Record<HeroChoiceId, PaperId> = { learn: 'tangerine', teach: 'cobalt', play: 'berry', contribute: 'leaf' }

// The open sheet lies on its paper's stronger shade, its corner turned a step darker; the closed ones stay pale
// (see .he5-sheet:not(.he5-open)), so the chosen one clearly leads.
function sheetLook(id: HeroChoiceId) {
  if (choice.value !== id) return undefined
  const p = papers[paperOf[id]]
  return { '--k2-paper': p.fold, '--k2-turn': `color-mix(in srgb, ${p.sheet} 45%, ${p.fold})` }
}

// Learn's creature: the visitor repaints it. Cobalt stands out on the tangerine sheet.
const palette = ref<PaletteId>('cobalt')
const step = ref(1)
const played = ref(false)
const said = ref('')
function paint(id: PaletteId) {
  palette.value = id
  said.value = `Painted ${paletteById[id].name.toLowerCase()}`
}

const shelf = ['threadbare', 'endstar', 'lino', 'renya'].map((id) => games.find((g) => g.id === id)!)
const hrefs: Record<string, string> = { threadbare: urls.threadbare, endstar: urls.endstar }
</script>

<template>
  <TopBar v-if="!insidePage" />
  <Sheet ref="section" lines :tints="[choicePaper[choice].sheet]" :strength="0.15" space="tight" class="he5-root">
    <div class="he5">
      <Paper
        v-for="c in heroChoices"
        :key="c.id"
        :color="paperOf[c.id]"
        :corner="choice === c.id ? 'tr' : 'none'"
        :fold="48"
        class="he5-sheet"
        :class="{ 'he5-open': choice === c.id }"
        :style="sheetLook(c.id)"
      >
        <button
          :id="`he5-tab-${c.id}`"
          type="button"
          class="he5-tab"
          :aria-expanded="choice === c.id"
          :aria-controls="`he5-panel-${c.id}`"
          @click="setChoice(c.id)"
        >
          <span class="he5-word">{{ c.label }}</span>
          <UIcon name="i-lucide-chevron-down" class="he5-chevron" aria-hidden="true" />
        </button>

        <Transition name="he5-in">
          <div
            v-if="choice === c.id"
            :id="`he5-panel-${c.id}`"
            role="region"
            :aria-labelledby="`he5-tab-${c.id}`"
            class="he5-panel"
          >
            <div class="he5-words">
              <Title :title="copy.title" :lede="copy.line" :level="1" size="lg" class="he5-title" />
              <div class="he5-actions">
                <Action label="Create free account" />
                <Action :label="copy.second.label" :href="copy.second.href" kind="ghost" />
              </div>
            </div>

            <div class="he5-thing">
              <div v-if="c.id === 'learn'" class="he5-learn">
                <div class="he5-scene" :class="{ 'he5-level': step >= 12 }">
                  <svg
                    class="he5-platform"
                    viewBox="0 0 20 6"
                    shape-rendering="crispEdges"
                    aria-hidden="true"
                  >
                    <rect x="0" y="1" width="20" height="5" fill="#f2a35c" />
                    <rect x="0" y="0" width="20" height="1" fill="#26904a" />
                    <rect x="2" y="1" width="1" height="1" fill="#26904a" />
                    <rect x="9" y="1" width="1" height="1" fill="#26904a" />
                    <rect x="15" y="1" width="1" height="1" fill="#26904a" />
                    <rect x="4" y="3" width="2" height="1" fill="#de8338" />
                    <rect x="12" y="4" width="2" height="1" fill="#de8338" />
                  </svg>
                  <PixelHero
                    class="he5-hero"
                    :palette="palette"
                    :step="step"
                    label="A small round creature, drawn in pixels"
                  />
                </div>
                <StepTrack v-model:step="step" v-model:played="played" center class="he5-track" />
                <div class="he5-colours" role="group" aria-label="Paint it">
                  <button
                    v-for="p in palettes"
                    :key="p.id"
                    type="button"
                    class="he5-colour"
                    :aria-pressed="palette === p.id"
                    :aria-label="p.name"
                    @click="paint(p.id)"
                  >
                    <span :style="{ background: p.body }" />
                  </button>
                </div>
                <p class="he5-said" aria-live="polite">{{ said }}</p>
              </div>

              <div v-else-if="c.id === 'teach'" class="he5-teach">
                <p class="he5-start">
                  <strong>Start here: {{ training.name }}.</strong>
                  {{ training.parts.length }} parts, free, at your own pace.
                </p>
                <ul class="he5-books">
                  <li v-for="p in playbookPages" :key="p.id">
                    <span class="he5-book-name">{{ p.level }}: {{ p.game }}</span>
                    <span class="he5-book-size">{{ p.count }} {{ p.unit }}</span>
                  </li>
                </ul>
              </div>

              <ul v-else-if="c.id === 'play'" class="he5-games">
                <li v-for="g in shelf" :key="g.id">
                  <component
                    :is="hrefs[g.id] ? 'a' : 'div'"
                    :href="hrefs[g.id]"
                    :target="hrefs[g.id] ? '_blank' : undefined"
                    :rel="hrefs[g.id] ? 'noopener' : undefined"
                    class="he5-game"
                  >
                    <img
                      :src="g.art"
                      :alt="`${g.name} cover`"
                      :style="{ objectPosition: g.artPosition ?? 'center' }"
                    />
                    <span class="he5-game-name">
                      {{ g.name }}
                      <UIcon v-if="hrefs[g.id]" name="i-lucide-arrow-up-right" class="he5-out" aria-hidden="true" />
                    </span>
                  </component>
                </li>
              </ul>

              <ul v-else class="he5-asks">
                <li v-for="r in requests" :key="r.kind">
                  <span class="he5-ask-kind">{{ r.label }}</span>
                  <span class="he5-ask-title">{{ r.title }}</span>
                  <span class="he5-ask-note">{{ requestNotes[r.kind] }}</span>
                </li>
              </ul>
            </div>
          </div>
        </Transition>
      </Paper>
    </div>
  </Sheet>
</template>

<style scoped>
/* Bernardo's lines stay; the plus marks at their crossings go (DIRECTION, Never 2). */
.he5-root :deep(.kit-grid-svg path + path) {
  display: none;
}

/* On a phone the sheets stack and open like an accordion. */
.he5 {
  --he5-spine: 52px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.he5-sheet {
  position: relative;
  overflow: hidden;
  transition: background-color 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

/* The closed sheets are paler, so the open one leads. */
.he5-sheet:not(.he5-open) {
  background: color-mix(in srgb, var(--k2-paper) 65%, #fff);
}

.he5-tab {
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--he5-spine);
  padding: 0 20px;
  border-radius: 8px;
  color: inherit;
  text-align: start;
  cursor: pointer;
}

.he5-open .he5-tab {
  cursor: default;
}

.he5-tab:focus-visible {
  outline: 2px solid #17181c;
  outline-offset: -4px;
}

.he5-word {
  font-family: var(--font-heading);
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

@media (hover: hover) {
  .he5-sheet:not(.he5-open) .he5-tab:hover .he5-word {
    transform: translateX(6px);
  }
}

.he5-panel {
  padding: 4px 20px 24px;
}

.he5-title :deep(.k2-title) {
  font-size: 40px;
}

.he5-title :deep(.k2-lede) {
  color: #2b2e37;
}

.he5-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;
}

/* The page's corners are 8px; the kit's Action is rounder. */
.he5-actions :deep(.k2-action) {
  border-radius: 8px;
}

/* The ghost action on a coloured sheet: dark text, a darker wash on hover. */
.he5-actions :deep(.k2-action-ghost:hover) {
  background: #17181c14;
}

.he5-thing {
  margin-top: 20px;
}

/* Learn: the creature, the step it is at and the paints, one group on one axis. */
.he5-learn {
  --he5-hero: 128px;
  display: grid;
  justify-items: center;
  gap: 8px;
}

.he5-scene {
  position: relative;
  padding-bottom: calc(var(--he5-hero) / 16 * 5);
}

.he5-platform {
  position: absolute;
  top: calc(var(--he5-hero) / 16 * 15);
  left: 50%;
  width: calc(var(--he5-hero) / 16 * 20);
  opacity: 0;
  translate: -50% 8px;
  transition:
    opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1),
    translate 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.he5-level .he5-platform {
  opacity: 1;
  translate: -50% 0;
}

.he5-hero {
  position: relative;
  width: var(--he5-hero);
  height: var(--he5-hero);
}

.he5-track {
  max-width: 320px;
  color: #8f3600;
  --r2k-fill: #8f3600;
}

.he5-colours {
  display: flex;
}

.he5-chevron {
  width: 20px;
  height: 20px;
  margin-left: auto;
  transition: rotate 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.he5-tab[aria-expanded='true'] .he5-chevron {
  rotate: 180deg;
}

.he5-colour {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 8px;
  cursor: pointer;
}

.he5-colour span {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}

.he5-colour[aria-pressed='true'] span {
  box-shadow:
    0 0 0 2px var(--k2-paper),
    0 0 0 4px #17181c;
}

@media (hover: hover) {
  .he5-colour:hover span {
    transform: scale(1.12);
  }
}

.he5-colour:focus-visible {
  outline: 2px solid #17181c;
  outline-offset: -2px;
}

.he5-said {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

/* Teach */
.he5-start {
  margin: 0 0 8px;
  font-size: 16px;
  line-height: 1.5;
}

.he5-books {
  margin: 0;
  padding: 0;
  list-style: none;
}

.he5-books li {
  display: grid;
  gap: 2px;
  padding: 12px 0;
  border-top: 1px solid #1a439f26;
}

.he5-book-name {
  color: #17181c;
  font-size: 16px;
  font-weight: 600;
}

.he5-book-size {
  font-size: 15px;
}

/* Play */
.he5-games {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.he5-game {
  display: grid;
  gap: 8px;
  border-radius: 8px;
  color: inherit;
  text-decoration: none;
}

.he5-game img {
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: 6px;
  object-fit: cover;
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

@media (hover: hover) {
  a.he5-game:hover img {
    transform: translateY(-4px);
  }
}

.he5-game:focus-visible {
  outline: 2px solid #17181c;
  outline-offset: 4px;
}

.he5-game-name {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #17181c;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.3;
}

.he5-out {
  width: 16px;
  height: 16px;
}

/* Contribute: the three requests as words on the sheet, no pictures. */
.he5-asks {
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
}

.he5-asks li {
  display: grid;
  gap: 4px;
  padding: 16px 0;
  border-top: 1px solid #145a2926;
}

.he5-ask-kind {
  font-size: 14px;
  font-weight: 700;
}

.he5-ask-title {
  color: #17181c;
  font-family: var(--font-heading);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.he5-ask-note {
  font-size: 15px;
  line-height: 1.45;
}

.he5-in-enter-active {
  transition:
    opacity 0.36s cubic-bezier(0.22, 1, 0.36, 1) 0.16s,
    transform 0.36s cubic-bezier(0.22, 1, 0.36, 1) 0.16s;
}

.he5-in-leave-active {
  transition: opacity 0.1s ease-in;
}

.he5-in-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.he5-in-leave-to {
  opacity: 0;
}

/* A tablet keeps the accordion, with more room: the open sheet sets its words and its object side by side, so its
   right half is never empty. */
@container kit-section (min-width: 640px) {
  .he5 {
    --he5-spine: 64px;
  }

  .he5-word {
    font-size: 36px;
  }

  .he5-panel {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: center;
    gap: 32px;
    padding: 4px 28px 32px;
  }

  .he5-title :deep(.k2-title) {
    font-size: 44px;
  }

  .he5-thing {
    margin-top: 0;
  }

  .he5-learn {
    --he5-hero: 176px;
    gap: 12px;
  }

  .he5-track {
    max-width: 288px;
  }
}

@container kit-section (min-width: 900px) {
  .he5-panel {
    gap: 48px;
    padding: 8px 40px 40px;
  }

  .he5-title :deep(.k2-title) {
    font-size: 52px;
  }
}

/* From a laptop's width: four sheets side by side. The chosen one takes the room; the others keep their spine, the
   word set vertically and large. Opening one is the section's moment. */
@container kit-section (min-width: 1200px) {
  .he5 {
    --he5-spine: 88px;
    --he5-gap: 12px;
    --he5-open: calc(min(100cqw - 2 * var(--kit-gutter), 1216px) - 3 * (var(--he5-spine) + var(--he5-gap)));
    flex-direction: row;
    gap: var(--he5-gap);
    height: 600px;
  }

  .he5-sheet {
    display: flex;
    flex: 0 0 var(--he5-spine);
    transition: flex 0.56s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .he5-open {
    flex: 1 1 0;
  }

  .he5-tab {
    position: absolute;
    inset: 0 auto 0 0;
    align-items: flex-end;
    justify-content: center;
    width: var(--he5-spine);
    min-height: 0;
    padding: 28px 0;
  }

  .he5-word {
    font-size: 44px;
    letter-spacing: -0.035em;
    writing-mode: vertical-rl;
    transform: rotate(180deg);
  }

  @media (hover: hover) {
    .he5-sheet:not(.he5-open) .he5-tab:hover .he5-word {
      transform: rotate(180deg) translateY(8px);
    }
  }

  /* The open sheet: the words hang from a fixed line under the sheet's top edge, so the headline starts at the same
     place for every choice; the object is one group, centred on its own axis and in the sheet's height. */
  .he5-panel {
    flex: none;
    grid-template-columns: 392px minmax(0, 1fr);
    align-items: start;
    gap: 40px;
    width: calc(var(--he5-open) - var(--he5-spine));
    margin-left: var(--he5-spine);
    padding: 52px 48px 28px 4px;
  }

  .he5-title :deep(.k2-title) {
    font-size: 60px;
    letter-spacing: -0.045em;
    line-height: 0.98;
  }

  .he5-title :deep(.k2-lede) {
    font-size: 18px;
  }

  /* Headline, line and actions are one group that hangs from a fixed line, set so the group sits about the sheet's
     middle; the headline starts at the same place for every choice. */
  .he5-words {
    padding-top: 52px;
  }

  .he5-actions {
    margin-top: 32px;
  }

  .he5-thing {
    display: grid;
    align-self: stretch;
    align-content: center;
    margin-top: 0;
  }

  .he5-learn {
    --he5-hero: 224px;
    gap: 14px;
  }

  /* A closed sheet shows a small arrow at its top, pointing to where it would open. */
  .he5-chevron {
    position: absolute;
    top: 28px;
    left: calc(50% - 10px);
    margin: 0;
    rotate: -90deg;
  }

  .he5-open ~ .he5-sheet .he5-chevron {
    rotate: 90deg;
  }

  .he5-tab[aria-expanded='true'] .he5-chevron {
    display: none;
  }

  .he5-title {
    gap: 24px;
  }
  .he5-in-enter-from {
    transform: translateX(16px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .he5-sheet,
  .he5-word,
  .he5-colour span,
  .he5-game img,
  .he5-in-enter-active,
  .he5-in-leave-active {
    transition: none;
  }
}
</style>
