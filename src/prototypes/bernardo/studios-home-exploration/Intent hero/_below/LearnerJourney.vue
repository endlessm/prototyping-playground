<script setup lang="ts">
import { ref } from 'vue'
import { levels, milestones, workshops, type LevelId } from './sections'

// The stop that is lit on the path: the card under the pointer, or Explore, where a new learner starts.
const active = ref<LevelId>('explore')

const stops: Record<LevelId, { x: number; y: number }> = {
  explore: { x: 17, y: 70 },
  core: { x: 40, y: 54 },
  more: { x: 64, y: 41 },
  encore: { x: 87, y: 24 },
}

const byId = Object.fromEntries(levels.map((level) => [level.id, level])) as Record<
  LevelId,
  (typeof levels)[number]
>
const order = (id: LevelId) => String(levels.findIndex((l) => l.id === id) + 1).padStart(2, '0')
</script>

<template>
  <section class="journey" aria-labelledby="journey-title">
    <header class="head">
      <h2 id="journey-title" class="title">Your journey.</h2>
      <p class="lede">Start with one hour. Go as far as you want.</p>
    </header>

    <div class="bento">
      <div class="card path" aria-label="The four levels, in order">
        <svg class="route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path
            class="ahead"
            d="M 17 70 C 27 64, 32 57, 40 54 S 56 45, 64 41 S 80 30, 87 24 S 96 16, 100 13"
          />
          <path class="done" d="M 0 82 C 7 79, 13 73, 17 70" />
        </svg>

        <div class="here" :style="{ left: `${stops.explore.x}%`, top: `${stops.explore.y}%` }">
          <span class="here-eyebrow">You are here</span>
          <span class="here-name">Your first workshop</span>
          <span class="here-meta">1 hour · You make one thing</span>
        </div>

        <button
          v-for="level in levels"
          :key="level.id"
          type="button"
          class="stop"
          :class="{ lit: active === level.id, first: level.id === 'explore' }"
          :style="{ left: `${stops[level.id].x}%`, top: `${stops[level.id].y}%` }"
          :aria-pressed="active === level.id"
          @click="active = level.id"
          @pointerenter="active = level.id"
        >
          <span class="dot" />
          <img :src="level.art" alt="" class="stop-art" />
          <span class="stop-name">{{ level.name }}</span>
        </button>
      </div>

      <article
        v-for="id in ['explore', 'core', 'more', 'encore'] as LevelId[]"
        :key="id"
        class="card level"
        :class="[id, { lit: active === id }]"
        @pointerenter="active = id"
      >
        <div class="level-top">
          <span class="step">{{ order(id) }}</span>
          <img :src="byId[id].art" alt="" class="level-art" />
        </div>
        <h3 class="level-name">{{ byId[id].name }}</h3>
        <p class="level-line">{{ byId[id].line }}</p>

        <ul v-if="id === 'explore'" class="mini checklist">
          <li v-for="item in workshops" :key="item.name" :class="{ open: !item.done }">
            <span>{{ item.name }}</span>
            <UIcon :name="item.done ? 'i-lucide-circle-check' : 'i-lucide-circle'" class="check" />
          </li>
        </ul>

        <div v-else-if="id === 'core'" class="mini milestones">
          <ol>
            <li v-for="(name, i) in milestones" :key="name" :class="{ done: i < 2, now: i === 2 }">
              <span class="bar" />
              <span class="m-name">{{ name }}</span>
            </li>
          </ol>
          <p class="m-caption">Your team's StoryQuest · Milestone 3 of 5</p>
        </div>

        <div v-else-if="id === 'more'" class="mini pr">
          <UIcon name="i-lucide-git-merge" class="pr-icon" />
          <span class="pr-text">
            <span class="pr-title">Fix the lantern glow in Frays End</span>
            <span class="pr-meta">threadbare · #1482</span>
          </span>
          <span class="pr-chip">Merged</span>
        </div>

        <div v-else class="mini pass">
          <span class="pass-eyebrow">Internship</span>
          <span class="pass-title">Threadbare team</span>
          <span class="pass-meta">Features for official releases</span>
        </div>

        <p class="facts">
          <span v-for="fact in byId[id].facts" :key="fact">{{ fact }}</span>
        </p>
      </article>
    </div>

    <div class="cta">
      <UButton size="xl" trailing-icon="i-lucide-arrow-right">Start your first workshop</UButton>
    </div>
  </section>
</template>

<style scoped>
.journey {
  --bg: #0e0f11;
  --card: #18191c;
  --line: #27282d;
  --text: #f4f4f5;
  --muted: #a1a1aa;
  --dim: #71717a;
  --hot: #ff6900;
  --hot-2: #ec0a57;
  padding: 88px 24px 96px;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-sans);
}

.head {
  text-align: center;
}

.title {
  margin: 0;
  color: var(--text);
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.lede {
  margin: 10px 0 0;
  color: var(--muted);
  font-size: 15px;
}

.bento {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-auto-rows: minmax(340px, auto);
  gap: 20px;
  width: min(100%, 1024px);
  margin: 44px auto 0;
}

.card {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 24px;
  background: var(--card);
}

/* The route card */

.path {
  grid-column: span 2;
  background-color: var(--card);
  background-image: radial-gradient(rgb(255 255 255 / 0.06) 1px, transparent 1px);
  background-size: 18px 18px;
}

.route {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.route path {
  fill: none;
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
}

.route .done {
  stroke: var(--hot);
  stroke-width: 3;
}

.route .ahead {
  stroke: #4a4b52;
  stroke-width: 2;
  stroke-dasharray: 6 8;
}

.here {
  position: absolute;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 14px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: #222327;
  box-shadow: 0 16px 32px -16px rgb(0 0 0 / 0.7);
  translate: -50% calc(-100% - 44px);
  white-space: nowrap;
}

.here-eyebrow {
  color: var(--hot);
  font-size: 11px;
  font-weight: 700;
}

.here-name {
  font-size: 14px;
  font-weight: 700;
}

.here-meta {
  color: var(--dim);
  font-size: 12px;
}

.stop {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--muted);
  cursor: pointer;
  translate: -50% -9px;
}

.dot {
  position: relative;
  width: 18px;
  height: 18px;
  border: 2px solid #4a4b52;
  border-radius: 50%;
  background: var(--card);
  transition:
    border-color 0.25s ease-out,
    background-color 0.25s ease-out,
    scale 0.35s cubic-bezier(0.34, 1.4, 0.64, 1);
}

.stop.first .dot {
  border-color: var(--hot);
  background: var(--hot);
}

.stop.first .dot::after {
  content: '';
  position: absolute;
  inset: -12px;
  border: 1px dashed rgb(255 105 0 / 0.55);
  border-radius: 50%;
  background: rgb(255 105 0 / 0.12);
  animation: pulse 2.4s ease-in-out infinite;
}

.stop-art {
  width: 56px;
  height: 56px;
  object-fit: contain;
  opacity: 0.55;
  filter: saturate(0.4);
  transition:
    opacity 0.25s ease-out,
    filter 0.25s ease-out,
    translate 0.35s cubic-bezier(0.34, 1.4, 0.64, 1);
}

.stop-name {
  font-family: var(--font-heading);
  font-size: 15px;
  font-weight: 700;
  transition: color 0.25s ease-out;
}

.stop.lit .dot {
  border-color: var(--hot);
  scale: 1.15;
}

.stop.lit .stop-art {
  opacity: 1;
  filter: none;
  translate: 0 -4px;
}

.stop.lit .stop-name {
  color: var(--text);
}

.stop:focus-visible {
  outline: 2px solid var(--hot);
  outline-offset: 6px;
  border-radius: 12px;
}

/* The level cards */

.level {
  display: flex;
  flex-direction: column;
  padding: 26px 26px 22px;
  transition:
    border-color 0.25s ease-out,
    translate 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.level.lit {
  border-color: #3f4047;
  translate: 0 -3px;
}

.level-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.step {
  color: var(--dim);
  font-size: 13px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.level-art {
  width: 52px;
  height: 52px;
  margin: -6px -6px 0 0;
  object-fit: contain;
}

.level-name {
  margin: 4px 0 0;
  font-family: var(--font-heading);
  font-size: 34px;
  font-weight: 800;
  line-height: 36px;
  letter-spacing: -0.6px;
  text-transform: uppercase;
}

.level.lit .level-name {
  background: linear-gradient(90deg, var(--hot), var(--hot-2));
  background-clip: text;
  color: transparent;
}

.level-line {
  margin: 10px 0 0;
  color: var(--muted);
  font-size: 15px;
  line-height: 22px;
}

.mini {
  margin: 22px 0 0;
}

.facts {
  display: flex;
  gap: 8px;
  margin: auto 0 0;
  padding-top: 20px;
}

.facts span {
  padding: 3px 10px;
  border: 1px solid var(--line);
  border-radius: 999px;
  color: var(--muted);
  font-size: 12px;
  font-weight: 500;
}

/* Explore: the reference's homework list */

.checklist {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 6px;
  border-radius: 16px;
  background: #222327;
  list-style: none;
}

.checklist li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 9px 12px;
  border-radius: 10px;
  background: #2b2c31;
  font-size: 14px;
  font-weight: 600;
}

.checklist li.open {
  color: var(--dim);
  background: #26272b;
}

.check {
  flex: none;
  color: #22c55e;
  font-size: 18px;
}

.checklist li.open .check {
  color: var(--dim);
}

/* Core: five milestones */

.milestones ol {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.milestones li {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.bar {
  height: 8px;
  border-radius: 999px;
  background: #2b2c31;
}

.milestones li.done .bar {
  background: linear-gradient(90deg, var(--hot), var(--hot-2));
}

.milestones li.now .bar {
  background: linear-gradient(90deg, var(--hot-2) 45%, #2b2c31 45%);
}

.m-name {
  color: var(--dim);
  font-size: 11px;
  font-weight: 600;
}

.milestones li.done .m-name,
.milestones li.now .m-name {
  color: var(--text);
}

.m-caption {
  margin: 14px 0 0;
  color: var(--muted);
  font-size: 13px;
}

/* More: a merged pull request */

.pr {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  border-radius: 16px;
  background: #222327;
}

.pr-icon {
  flex: none;
  color: #a78bfa;
  font-size: 20px;
}

.pr-text {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
}

.pr-title {
  overflow: hidden;
  font-size: 14px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pr-meta {
  color: var(--dim);
  font-size: 12px;
}

.pr-chip {
  flex: none;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgb(167 139 250 / 0.16);
  color: #c4b5fd;
  font-size: 12px;
  font-weight: 600;
}

/* Encore: the reference's certificate, as an internship pass */

.pass {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 18px 18px 20px;
  border-radius: 16px;
  background: linear-gradient(135deg, var(--hot), var(--hot-2));
  box-shadow: 0 18px 40px -18px rgb(236 10 87 / 0.7);
  color: #fff;
  rotate: -2deg;
}

.pass-eyebrow {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  opacity: 0.8;
}

.pass-title {
  font-family: var(--font-heading);
  font-size: 20px;
  font-weight: 800;
}

.pass-meta {
  font-size: 13px;
  opacity: 0.85;
}

.cta {
  display: flex;
  justify-content: center;
  margin-top: 44px;
}

@keyframes pulse {
  50% {
    scale: 1.25;
    opacity: 0.4;
  }
}

@media (max-width: 720px) {
  .journey {
    padding: 64px 16px 72px;
  }

  .bento {
    grid-template-columns: minmax(0, 1fr);
    grid-auto-rows: auto;
    gap: 14px;
    margin-top: 32px;
  }

  .path {
    grid-column: auto;
    height: 300px;
  }

  .here {
    display: none;
  }

  .stop-art {
    width: 40px;
    height: 40px;
  }

  .level-name {
    font-size: 28px;
    line-height: 30px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .stop.first .dot::after {
    animation: none;
  }

  .level,
  .dot,
  .stop-art {
    transition-duration: 0.01s;
  }
}
</style>