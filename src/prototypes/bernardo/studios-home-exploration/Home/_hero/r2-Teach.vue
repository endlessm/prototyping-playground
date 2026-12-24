<script setup lang="ts">
import { computed } from 'vue'
import Paper from '../_kit2/Paper.vue'
import { playbookPages, training } from './content'

// Teach: the four playbooks on a shelf and the chosen one open on its first page, with the Educator Training as the
// sheet everyone starts from. The chosen playbook is the parent's, so it survives a trip to another choice.
const book = defineModel<string>({ required: true })
const page = computed(() => playbookPages.find((p) => p.id === book.value) ?? playbookPages[0]!)
</script>

<template>
  <div class="r2t">
    <div class="r2t-side">
      <Paper color="cobalt" corner="tr" :fold="28" class="r2t-start">
        <p class="r2t-start-name">Start here: {{ training.name }}</p>
        <p class="r2t-start-line">{{ training.parts.length }} parts, free, at your own pace. A certificate when you finish.</p>
      </Paper>
      <p class="r2t-shelf-name">Then pick a playbook</p>
      <div class="r2t-shelf" role="group" aria-label="Playbooks">
        <button
          v-for="p in playbookPages"
          :key="p.id"
          type="button"
          class="r2t-book"
          :aria-pressed="book === p.id"
          @click="book = p.id"
        >
          <span class="r2t-book-name">{{ p.level }}: {{ p.game }}</span>
          <span class="r2t-book-size">{{ p.count }} {{ p.unit }}</span>
        </button>
      </div>
    </div>

    <Transition name="r2t-swap" mode="out-in">
      <article :key="page.id" class="r2t-page">
        <h2 class="r2t-title">{{ page.level }}: {{ page.game }}</h2>
        <p class="r2t-about">{{ page.about }}</p>
        <ol class="r2t-rows" :class="{ 'r2t-words': page.rows.some((r) => !/^\d/.test(r.lead)) }">
          <li v-for="row in page.rows" :key="row.title" class="r2t-row">
            <span class="r2t-lead">{{ row.lead }}</span>
            <span class="r2t-what">
              <span class="r2t-row-title">{{ row.title }}</span>
              <span class="r2t-makes">{{ row.makes }}</span>
            </span>
          </li>
        </ol>
        <p v-if="page.more" class="r2t-more">{{ page.more }}</p>
      </article>
    </Transition>
  </div>
</template>

<style scoped>
.r2t {
  display: grid;
  gap: 28px;
  color: #434754;
}

.r2t-start {
  padding: 18px 44px 18px 18px;
}

.r2t-start-name {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
}

.r2t-start-line {
  margin: 4px 0 0;
  font-size: 15px;
  line-height: 1.45;
}

.r2t-shelf-name {
  margin: 24px 0 8px;
  color: #626777;
  font-size: 14px;
  font-weight: 600;
}

.r2t-shelf {
  display: grid;
  gap: 2px;
}

.r2t-book {
  display: grid;
  gap: 2px;
  min-height: 44px;
  padding: 10px 12px;
  border-radius: 8px;
  text-align: start;
  cursor: pointer;
  transition: background-color 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}

@media (hover: hover) {
  .r2t-book:hover {
    background: #17181c0a;
  }
}

.r2t-book[aria-pressed='true'] {
  background: #dbe7ff;
}

.r2t-book:focus-visible {
  outline: 2px solid #17181c;
  outline-offset: 2px;
}

.r2t-book-name {
  color: #17181c;
  font-size: 16px;
  font-weight: 600;
}

.r2t-book-size {
  color: #626777;
  font-size: 14px;
}

.r2t-book[aria-pressed='true'] .r2t-book-size {
  color: #1a439f;
}

.r2t-title {
  margin: 0;
  color: #17181c;
  font-family: var(--font-heading);
  font-size: 26px;
  font-weight: 700;
  letter-spacing: -0.025em;
}

.r2t-about {
  margin: 6px 0 0;
  font-size: 16px;
  line-height: 1.5;
}

.r2t-rows {
  margin: 20px 0 0;
  padding: 0;
  list-style: none;
}

.r2t-row {
  display: grid;
  grid-template-columns: 40px 1fr;
  gap: 8px;
  padding: 12px 0;
  border-top: 1px solid #17181c14;
}

.r2t-words .r2t-row {
  grid-template-columns: 1fr;
  gap: 2px;
}

.r2t-lead {
  color: #1a439f;
  font-size: 15px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.r2t-what {
  display: grid;
  gap: 2px;
}

.r2t-row-title {
  color: #17181c;
  font-size: 16px;
  font-weight: 600;
}

.r2t-makes {
  font-size: 15px;
}

.r2t-more {
  margin: 0;
  padding-top: 12px;
  border-top: 1px solid #17181c14;
  color: #626777;
  font-size: 14px;
}

.r2t-swap-enter-active {
  transition:
    opacity 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.r2t-swap-leave-active {
  transition: opacity 0.12s ease-in;
}

.r2t-swap-enter-from {
  opacity: 0;
  transform: translateX(8px);
}

.r2t-swap-leave-to {
  opacity: 0;
}

@container kit-section (min-width: 640px) {
  .r2t {
    grid-template-columns: 260px 1fr;
    gap: 40px;
  }
}

@container kit-section (min-width: 1024px) {
  .r2t {
    grid-template-columns: 300px 1fr;
    gap: 56px;
  }

  .r2t-row {
    grid-template-columns: 48px 1fr 1fr;
    align-items: baseline;
  }

  .r2t-words .r2t-row {
    grid-template-columns: 112px 1fr 1fr;
  }

  .r2t-what {
    display: contents;
  }
}

@media (prefers-reduced-motion: reduce) {
  .r2t-book,
  .r2t-swap-enter-active,
  .r2t-swap-leave-active {
    transition: none;
  }
}
</style>
