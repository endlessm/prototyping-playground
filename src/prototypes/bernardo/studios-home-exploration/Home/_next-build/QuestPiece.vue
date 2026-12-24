<script setup lang="ts">
import { quests, sidequests } from './content'

// Quests & sidequests as a quest log: a program is the quest, with its progress; short lessons stand apart as
// sidequests anyone takes at any time; the next programs wait below. With `play`, the sidequests tick off one by one.
withDefaults(defineProps<{ play?: boolean }>(), { play: false })

const [current, ...later] = quests
</script>

<template>
  <div class="nb-quest" :class="{ 'nb-quest-play': play }">
    <div class="nb-quest-main">
      <p class="nb-quest-kind"><UIcon name="i-lucide-flag" class="size-3.5" aria-hidden="true" />Quest</p>
      <p class="nb-quest-name">{{ current!.name }}</p>
      <p class="nb-quest-meta">{{ current!.size }} · {{ current!.age }}</p>
      <span class="nb-quest-bar" role="img" aria-label="3 of 13 workshops done"><span /></span>
    </div>

    <ul class="nb-quest-later" aria-label="Next quests">
      <li v-for="quest in later" :key="quest.id">
        <UIcon name="i-lucide-flag" class="size-4" aria-hidden="true" />
        <span class="nb-quest-later-name">{{ quest.name }}</span>
        <span>{{ quest.size }}</span>
      </li>
    </ul>

    <!-- Sidequests stand on their own, after the programs: short lessons anyone can take at any time. -->
    <p class="nb-quest-sides-title">Sidequests, any time</p>
    <ul class="nb-quest-sides" aria-label="Sidequests, any time">
      <li v-for="(side, index) in sidequests" :key="side.id" class="nb-quest-side" :style="{ '--i': index }">
        <span class="nb-quest-check" :class="{ 'nb-quest-done': index < 2 }">
          <UIcon v-if="index < 2" name="i-lucide-check" class="size-3.5" />
        </span>
        <span class="nb-quest-side-text">
          <span class="nb-quest-side-name">{{ side.name }}</span>
          <span class="nb-quest-tag">Sidequest · {{ side.minutes }} min</span>
        </span>
        <span class="sr-only">{{ index < 2 ? 'done' : 'to do' }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.nb-quest {
  display: grid;
  width: 100%;
  max-width: 420px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  border-radius: var(--kit-radius-lg, 20px);
  background: #fff;
  box-shadow: 0 10px 24px -14px #0f172a40;
}

.nb-quest-main {
  display: grid;
  gap: 2px;
  padding: 14px 16px 12px;
  background: #fff1f2;
}

.nb-quest-kind {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin: 0 0 2px;
  color: #be123c;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  line-height: 16px;
  text-transform: uppercase;
}

.nb-quest-name {
  margin: 0;
  color: var(--ui-text-highlighted);
  font-size: 16px;
  font-weight: 700;
  line-height: 22px;
}

.nb-quest-meta {
  margin: 0;
  color: #475569;
  font-size: 13px;
  line-height: 18px;
}

.nb-quest-bar {
  display: block;
  height: 8px;
  margin-top: 8px;
  overflow: hidden;
  border-radius: 999px;
  background: #ffffff;
}

.nb-quest-bar span {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 999px;
  background: #f43f5e;
  transform: scaleX(0.23);
  transform-origin: left center;
}

/* Sidequests sit apart from the quest, under their own small title, with no line tying them to it. */
.nb-quest-sides-title {
  margin: 0;
  padding: 12px 16px 0;
  border-top: 1px solid #f1f5f9;
  color: #475569;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  line-height: 16px;
  text-transform: uppercase;
}

.nb-quest-sides {
  position: relative;
  display: grid;
  gap: 6px;
  margin: 0;
  padding: 8px 16px 12px;
  list-style: none;
}

.nb-quest-side {
  position: relative;
  display: grid;
  grid-template-columns: 22px minmax(0, 1fr);
  align-items: center;
  gap: 10px;
  min-height: 40px;
}

.nb-quest-side-text {
  display: grid;
  min-width: 0;
}

.nb-quest-check {
  display: grid;
  width: 22px;
  height: 22px;
  place-items: center;
  border: 2px solid #cbd5e1;
  border-radius: 999px;
  color: #fff;
}

.nb-quest-done {
  border-color: #be123c;
  background: #be123c;
}

.nb-quest-side-name {
  overflow: hidden;
  color: var(--ui-text-highlighted);
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.nb-quest-tag {
  color: #be123c;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  white-space: nowrap;
}

.nb-quest-later {
  display: grid;
  margin: 0;
  padding: 0;
  border-top: 1px solid #f1f5f9;
  list-style: none;
}

.nb-quest-later li {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  color: #475569;
  font-size: 13px;
  line-height: 18px;
  white-space: nowrap;
}

.nb-quest-later li + li {
  border-top: 1px solid #f1f5f9;
}

.nb-quest-later-name {
  flex: 1;
  color: var(--ui-text-highlighted);
  font-weight: 600;
}

.nb-quest-play .nb-quest-done {
  animation: nb-quest-tick 0.4s calc(0.5s + var(--i) * 0.45s) cubic-bezier(0.2, 0.9, 0.3, 1.4) both;
  animation-play-state: var(--kit-play, running);
}

.nb-quest-play .nb-quest-bar span {
  animation: nb-quest-grow 0.7s 1.5s cubic-bezier(0.4, 0, 0.2, 1) both;
  animation-play-state: var(--kit-play, running);
}

@keyframes nb-quest-tick {
  from {
    opacity: 0;
    transform: scale(0.4);
  }
}

@keyframes nb-quest-grow {
  from {
    transform: scaleX(0.15);
  }
}

@media (prefers-reduced-motion: reduce) {
  .nb-quest-play .nb-quest-done,
  .nb-quest-play .nb-quest-bar span {
    animation: none;
  }
}
</style>
