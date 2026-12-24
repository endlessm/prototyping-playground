<script setup lang="ts">
import { computed } from 'vue'
import { playbookPages, training } from './content'

// v06's Teach: a playbook lying open on its first spread. The left page says what the program is, the right page
// lists its first sessions; choosing another playbook turns the right page. The chosen one is the parent's.
const book = defineModel<string>({ required: true })
const page = computed(() => playbookPages.find((p) => p.id === book.value) ?? playbookPages[0]!)
</script>

<template>
  <div class="r6b">
    <div class="r6b-spread">
      <div class="r6b-page r6b-left">
        <h2 class="r6b-title">{{ page.level }}: {{ page.game }}</h2>
        <p class="r6b-about">{{ page.about }}</p>
        <p class="r6b-size">{{ page.count }} {{ page.unit }}</p>
        <p class="r6b-start">
          Before the first session: the {{ training.name }}. {{ training.parts.length }} parts, free, at your own pace.
        </p>
      </div>
      <Transition name="r6b-turn" mode="out-in">
        <ol
          :key="page.id"
          class="r6b-page r6b-right"
          :class="{ 'r6b-words': page.rows.some((r) => !/^\d/.test(r.lead)) }"
        >
          <li v-for="row in page.rows" :key="row.title" class="r6b-row">
            <span class="r6b-lead">{{ row.lead }}</span>
            <span class="r6b-what">
              <span class="r6b-row-title">{{ row.title }}</span>
              <span class="r6b-makes">{{ row.makes }}</span>
            </span>
          </li>
          <li v-if="page.more" class="r6b-more">{{ page.more }}</li>
        </ol>
      </Transition>
    </div>
    <div class="r6b-tabs" role="group" aria-label="Playbooks">
      <button
        v-for="p in playbookPages"
        :key="p.id"
        type="button"
        class="r6b-tab"
        :aria-pressed="book === p.id"
        @click="book = p.id"
      >
        {{ p.level }}: {{ p.game }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.r6b {
  display: grid;
  align-content: center;
  gap: 16px;
  height: 100%;
  padding: 20px 0 20px 16px;
}

.r6b-spread {
  display: grid;
  perspective: 1400px;
}

.r6b-page {
  margin: 0;
  padding: 20px;
  border-radius: 8px;
  background: #fff;
  color: #434754;
}

.r6b-left {
  display: none;
}

.r6b-right {
  box-shadow: 0 24px 40px -28px #1a439f80;
  list-style: none;
  transform-origin: left center;
}

.r6b-title {
  margin: 0;
  color: #17181c;
  font-family: var(--font-heading);
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.1;
}

.r6b-about {
  margin: 12px 0 0;
  font-size: 16px;
  line-height: 1.5;
}

.r6b-size {
  margin: 12px 0 0;
  color: #1a439f;
  font-size: 15px;
  font-weight: 600;
}

.r6b-start {
  margin: auto 0 0;
  padding-top: 16px;
  border-top: 1px solid #17181c14;
  font-size: 15px;
  line-height: 1.45;
}

.r6b-row {
  display: grid;
  grid-template-columns: 36px 1fr;
  gap: 4px;
  padding: 10px 0;
  border-bottom: 1px solid #17181c10;
}

.r6b-lead {
  color: #1a439f;
  font-size: 15px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.r6b-what {
  display: grid;
  gap: 2px;
}

.r6b-row-title {
  color: #17181c;
  font-size: 15px;
  font-weight: 600;
}

.r6b-makes {
  display: none;
  font-size: 14px;
}

/* On a phone the page lists the sessions by name only, so the open page and the four tabs fit the stage. */
.r6b-row {
  padding: 7px 0;
}

.r6b-more {
  padding-top: 10px;
  color: #626777;
  font-size: 14px;
}

/* Explore: Threadbare's workshops are led by their domain, not a number: the domain goes above the title. */
.r6b-words .r6b-row {
  grid-template-columns: 1fr;
  gap: 2px;
}

.r6b-words .r6b-lead {
  font-size: 13px;
}

.r6b-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.r6b-tab {
  min-height: 44px;
  padding: 0 12px;
  border-radius: 8px;
  color: #1a439f;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}

@media (hover: hover) {
  .r6b-tab:hover {
    background: #1a439f14;
  }
}

.r6b-tab[aria-pressed='true'] {
  background: #fff;
  color: #17181c;
}

.r6b-tab:focus-visible {
  outline: 2px solid #17181c;
  outline-offset: 2px;
}

.r6b-turn-enter-active {
  transition:
    transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.r6b-turn-leave-active {
  transition:
    transform 0.18s ease-in,
    opacity 0.18s ease-in;
}

.r6b-turn-enter-from {
  opacity: 0;
  transform: rotateY(-28deg);
}

.r6b-turn-leave-to {
  opacity: 0;
  transform: rotateY(18deg);
}

@container kit-section (min-width: 1024px) {
  .r6b {
    gap: 24px;
    padding: 48px 0 48px 56px;
  }

  .r6b-spread {
    grid-template-columns: 300px 380px;
    gap: 4px;
  }

  .r6b-page {
    min-height: 420px;
    padding: 32px;
  }

  .r6b-left {
    display: flex;
    flex-direction: column;
    border-radius: 8px 2px 2px 8px;
    box-shadow: 0 24px 40px -28px #1a439f80;
  }

  .r6b-right {
    border-radius: 2px 8px 8px 2px;
  }

  .r6b-row {
    grid-template-columns: 40px 1fr;
    padding: 10px 0;
  }

  .r6b-makes {
    display: block;
  }

  .r6b-words .r6b-row {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .r6b-tab,
  .r6b-turn-enter-active,
  .r6b-turn-leave-active {
    transition: none;
  }
}
</style>
