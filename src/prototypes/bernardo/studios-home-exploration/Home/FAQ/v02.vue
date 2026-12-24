<!-- @studio-id 1ta1mk1wwawyg5kf -->
<!-- The questions sorted by what you came to do: Learn, Teach, Play or Contribute in their colors, following the hero's choice, with the questions everyone asks kept once beside them. -->
<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import KitAction from '../_kit/KitAction.vue'
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import { createAccount } from '../_kit/actions'
import { useHeroChoice } from '../_kit/page'
import { heroChoices, type HeroChoiceId } from '../_kit/tokens'
import FaqAnswer from '../_faq/FaqAnswer.vue'
import FaqGist from '../_faq/FaqGist.vue'
import { askUs, everyoneLabel, faqsIn, highlight, lede, title } from '../_faq/answers'
import rocket from '../_faq/art/clay-rocket.webp'
import storybook from '../_faq/art/clay-storybook.webp'
import controller from '../_faq/art/clay-controller.webp'
import blocks from '../_faq/art/clay-blocks.webp'

const art: Record<HeroChoiceId, string> = { learn: rocket, teach: storybook, play: controller, contribute: blocks }
const heading: Record<HeroChoiceId, string> = {
  learn: 'For learners',
  teach: 'For educators',
  play: 'For players',
  contribute: 'For contributors',
}
// Where each kind of visitor reads more, on the published pages the answers come from.
const more: Record<HeroChoiceId, { label: string; href: string }> = {
  learn: { label: 'More for learners', href: 'https://access.endlessstudios.com/learners' },
  teach: { label: 'More for educators', href: 'https://access.endlessstudios.com/educators' },
  play: { label: 'Play Threadbare', href: 'https://play.threadbare.game' },
  contribute: { label: 'How work gets into Threadbare', href: 'https://access.endlessstudios.com/games/threadbare' },
}

const groups = heroChoices.map((choice) => ({
  ...choice,
  faqs: faqsIn(choice.id),
  art: art[choice.id],
  heading: heading[choice.id],
  more: more[choice.id],
}))
const everyone = faqsIn('everyone')

// The tab follows the hero's choice, so a visitor who said "Play" up top finds the players' questions first.
// Choosing a tab here changes only this section: the hero above keeps its place and the page doesn't move.
const { choice } = useHeroChoice()
const active = ref<HeroChoiceId>(choice.value)
watch(choice, (id) => {
  active.value = id
})

const tabs = ref<HTMLButtonElement[]>([])
const activeIndex = computed(() => groups.findIndex((group) => group.id === active.value))

function select(index: number, focus = false) {
  const group = groups[(index + groups.length) % groups.length]!
  active.value = group.id
  if (focus) nextTick(() => tabs.value[groups.indexOf(group)]?.focus())
}

function onKey(event: KeyboardEvent) {
  const moves: Record<string, number> = {
    ArrowRight: activeIndex.value + 1,
    ArrowDown: activeIndex.value + 1,
    ArrowLeft: activeIndex.value - 1,
    ArrowUp: activeIndex.value - 1,
    Home: 0,
    End: groups.length - 1,
  }
  const to = moves[event.key]
  if (to === undefined) return
  event.preventDefault()
  select(to, true)
}

const count = (n: number) => (n === 1 ? '1 question' : `${n} questions`)
</script>

<template>
  <KitSection lines glow="top" :tints="heroChoices.map((c) => c.accent)" :strength="0.3">
    <SectionHeading :title="title" :highlight="highlight" :lede="lede" />

    <p id="fq2-prompt" class="fq2-prompt">I’m here to</p>
    <div class="fq2-tabs" role="tablist" aria-labelledby="fq2-prompt" @keydown="onKey">
      <button
        v-for="group in groups"
        :id="`fq2-tab-${group.id}`"
        :key="group.id"
        ref="tabs"
        type="button"
        role="tab"
        class="fq2-tab"
        :aria-selected="active === group.id"
        :aria-controls="`fq2-panel-${group.id}`"
        :tabindex="active === group.id ? 0 : -1"
        :style="{ '--fq2-accent': group.accent, '--fq2-ink': group.ink, '--fq2-soft': group.soft }"
        @click="select(groups.indexOf(group))"
      >
        <span class="fq2-tab-icon" aria-hidden="true"><UIcon :name="group.icon" class="size-5" /></span>
        <span class="fq2-tab-text">
          <span class="fq2-tab-label">{{ group.label }}</span>
          <span class="fq2-tab-count">{{ count(group.faqs.length) }}</span>
        </span>
      </button>
    </div>

    <div class="fq2-board">
      <!-- Every panel shares one grid cell, so the board keeps the tallest one's height and switching never moves the page. -->
      <div class="fq2-stack">
        <section
          v-for="group in groups"
          :id="`fq2-panel-${group.id}`"
          :key="group.id"
          role="tabpanel"
          class="fq2-panel"
          :class="{ 'fq2-panel-active': active === group.id }"
          :aria-labelledby="`fq2-tab-${group.id}`"
          :tabindex="active === group.id ? 0 : -1"
          :aria-hidden="active !== group.id"
          :inert="active !== group.id"
          :style="{
            '--fq2-accent': group.accent,
            '--fq2-ink': group.ink,
            '--fq2-soft': group.soft,
            '--fg-accent': group.accent,
            '--fg-ink': group.ink,
          }"
        >
          <div class="fq2-panel-text">
            <h3 class="fq2-panel-title">{{ group.heading }}</h3>
            <dl class="fq2-list">
              <div v-for="faq in group.faqs" :key="faq.id" class="fq2-item">
                <dt class="fq2-question">{{ faq.question }}</dt>
                <dd class="fq2-answer"><FaqAnswer :faq="faq" /></dd>
              </div>
            </dl>
            <!-- A group with one question shows its answer drawn as well, so its panel is as full as the others. -->
            <div v-if="group.faqs.length === 1 && group.faqs[0]!.gist" class="fq2-gist">
              <FaqGist :gist="group.faqs[0]!.gist" />
            </div>
            <KitAction class="fq2-more" kind="link" :label="group.more.label" :href="group.more.href" />
          </div>
          <img class="fq2-art" :src="group.art" alt="" aria-hidden="true" width="640" height="640" />
        </section>
      </div>

      <section class="fq2-everyone" aria-labelledby="fq2-everyone-title">
        <h3 id="fq2-everyone-title" class="fq2-everyone-title">
          <UIcon name="i-lucide-users" class="size-5" aria-hidden="true" />
          {{ everyoneLabel }}
        </h3>
        <dl class="fq2-list">
          <div v-for="faq in everyone" :key="faq.id" class="fq2-item">
            <dt class="fq2-question">{{ faq.question }}</dt>
            <dd class="fq2-answer"><FaqAnswer :faq="faq" /></dd>
          </div>
        </dl>
      </section>
    </div>

    <div class="fq2-actions">
      <SectionActions :actions="[createAccount, askUs]" />
    </div>
  </KitSection>
</template>

<style scoped>
.fq2-prompt {
  margin: 40px 0 12px;
  color: var(--ui-text-muted);
  font-size: 14px;
  font-weight: 600;
}

.fq2-tabs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.fq2-tab {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 56px;
  padding: 8px 12px;
  border: 1px solid var(--kit-line-strong);
  border-radius: var(--kit-radius-md);
  background: #fff;
  color: var(--ui-text-highlighted);
  text-align: start;
  cursor: pointer;
  transition:
    background-color 150ms ease,
    border-color 150ms ease;
}

.fq2-tab:hover {
  border-color: var(--fq2-accent);
}

.fq2-tab:focus-visible {
  outline: 2px solid var(--fq2-ink);
  outline-offset: 2px;
}

.fq2-tab[aria-selected='true'] {
  border-color: var(--fq2-accent);
  background: var(--fq2-soft);
  box-shadow: inset 0 0 0 1px var(--fq2-accent);
}

.fq2-tab-icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: var(--kit-radius-sm);
  background: var(--fq2-soft);
  color: var(--fq2-ink);
}

.fq2-tab[aria-selected='true'] .fq2-tab-icon {
  background: var(--fq2-ink);
  color: #fff;
}

.fq2-tab-text {
  display: flex;
  min-width: 0;
  flex-direction: column;
}

.fq2-tab-label {
  font-size: 16px;
  font-weight: 700;
  line-height: 22px;
}

.fq2-tab[aria-selected='true'] .fq2-tab-label {
  color: var(--fq2-ink);
}

.fq2-tab-count {
  color: var(--ui-text-muted);
  font-size: 13px;
  line-height: 18px;
}

.fq2-board {
  display: grid;
  gap: 16px;
  margin-top: 16px;
}

.fq2-stack {
  display: grid;
}

.fq2-panel {
  position: relative;
  display: grid;
  grid-area: 1 / 1;
  grid-template-columns: minmax(0, 1fr);
  align-items: stretch;
  gap: 16px;
  padding: 24px 20px;
  border: 1px solid color-mix(in srgb, var(--fq2-accent) 45%, #fff);
  border-radius: var(--kit-radius-lg);
  background: var(--fq2-soft);
  visibility: hidden;
  opacity: 0;
}

.fq2-panel-active {
  visibility: visible;
  opacity: 1;
  transition: opacity 200ms ease;
}

.fq2-panel:focus-visible {
  outline: 2px solid var(--fq2-ink);
  outline-offset: 2px;
}

.fq2-panel-active .fq2-art {
  animation: fq2-pop 320ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

@keyframes fq2-pop {
  from {
    opacity: 0;
    transform: translateY(8px) scale(0.92);
  }
}

.fq2-panel-title {
  margin: 0 0 16px;
  color: var(--fq2-ink);
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 800;
  line-height: 28px;
}

/* On a phone the piece sits beside the panel's title, so the answers keep the full width. */
.fq2-art {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 52px;
  height: auto;
  align-self: start;
}

.fq2-panel-title {
  padding-right: 56px;
}

/* The link sits at the panel's foot, so a panel with one question ends as firmly as one with two. */
.fq2-panel-text {
  display: flex;
  min-width: 0;
  flex-direction: column;
}

.fq2-more {
  align-self: flex-start;
  margin-top: auto;
  color: var(--fq2-ink);
  font-weight: 700;
}

.fq2-panel-text > .fq2-list {
  margin-bottom: 20px;
}

.fq2-gist {
  max-width: 420px;
  margin-bottom: 20px;
  padding: 16px;
  border-radius: var(--kit-radius-md);
  background: rgb(255 255 255 / 0.75);
}

.fq2-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 0;
}

.fq2-item + .fq2-item {
  padding-top: 20px;
  border-top: 1px solid color-mix(in srgb, var(--fq2-accent, #a1a1aa) 30%, transparent);
}

.fq2-question {
  margin: 0 0 6px;
  color: var(--ui-text-highlighted);
  font-size: 17px;
  font-weight: 700;
  line-height: 24px;
}

.fq2-answer {
  margin: 0;
  max-width: 60ch;
  color: var(--ui-text-toned);
  font-size: 15px;
  line-height: 24px;
}

.fq2-everyone {
  padding: 24px 20px;
  border: 1px solid var(--kit-line-strong);
  border-radius: var(--kit-radius-lg);
  background: #fff;
}

.fq2-everyone-title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 16px;
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 800;
  line-height: 28px;
}

.fq2-actions {
  margin-top: 40px;
}

@media (prefers-reduced-motion: reduce) {
  .fq2-panel-active {
    transition: none;
  }

  .fq2-panel-active .fq2-art {
    animation: none;
  }

  .fq2-tab {
    transition: none;
  }
}

@container kit-section (max-width: 639px) {
  .fq2-actions :deep(a),
  .fq2-actions :deep(button),
  .fq2-more {
    min-height: 44px;
  }
}

@container kit-section (min-width: 640px) {
  .fq2-tabs {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px;
  }

  .fq2-tab {
    min-height: 64px;
    padding: 10px 14px;
  }

  .fq2-panel,
  .fq2-everyone {
    padding: 32px;
  }

  .fq2-panel {
    grid-template-columns: minmax(0, 1fr) 120px;
    gap: 24px;
  }

  .fq2-art {
    position: static;
    width: 120px;
  }

  .fq2-panel-title {
    padding-right: 0;
  }

  .fq2-everyone .fq2-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px;
  }

  .fq2-everyone .fq2-item + .fq2-item {
    padding-top: 0;
    border-top: 0;
  }
}

@container kit-section (min-width: 1024px) {
  .fq2-board {
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
    gap: 24px;
  }

  .fq2-panel {
    grid-template-columns: minmax(0, 1fr) 160px;
    padding: 40px;
  }

  /* The same top inset as the panel beside it, so the two headings sit on one line. */
  .fq2-everyone {
    padding-block: 40px;
  }

  .fq2-art {
    width: 160px;
    align-self: center;
  }

  .fq2-everyone .fq2-list {
    display: flex;
    gap: 20px;
  }

  .fq2-everyone .fq2-item + .fq2-item {
    padding-top: 20px;
    border-top: 1px solid var(--kit-line-strong);
  }
}
</style>
