<!-- @studio-id gazn9k2t155e3hkn -->
<!-- Learning Pathways stands tall in the center as a route of origami skills; two cells on each side are led by one large clay piece and a wash of color, with very little text. -->
<script setup lang="ts">
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import SectionLink from '../_kit/SectionLink.vue'
import { domains } from '../_kit/tokens'
import { cells, downTo, moreSkills, quests, route, sidequests, tools } from '../_next-build/content'

// Five stops from four domains, top to bottom.
const stops = [route[0]!, route[1]!, moreSkills[0]!, route[3]!, moreSkills[1]!]
const sides = {
  left: [cells.ai, cells.xp],
  right: [cells.tools, cells.quests],
}
</script>

<template>
  <KitSection lines glow="sides" :tints="['#ff6900', '#3b82f6']" :strength="0.35">
    <SectionHeading
      title="Your next build starts here"
      lede="Skills, tools and people to take you from a first idea to a game others play."
      align="center"
    />

    <div class="nb2-grid">
      <article
        class="nb2-path"
        :style="{ '--wash': cells.pathways.wash, '--ink': cells.pathways.ink }"
        aria-labelledby="nb2-pathways"
      >
        <header class="nb2-path-head">
          <h3 id="nb2-pathways" class="nb2-title">{{ cells.pathways.title }}</h3>
          <p class="nb2-line">{{ cells.pathways.line }}</p>
          <SectionLink v-bind="downTo.pathways!" class="nb2-down" />
        </header>
        <ol class="nb2-route" aria-label="One route through five workshops">
          <li
            v-for="(stop, index) in stops"
            :key="stop.id"
            class="nb2-stop"
            :class="index % 2 ? 'nb2-right' : 'nb2-left'"
            :style="{ '--dot': domains[stop.domain].color, '--i': index }"
          >
            <span class="nb2-paper">
              <img :src="stop.art" alt="" width="96" height="96" />
            </span>
            <span class="nb2-stop-name" aria-hidden="true">{{ stop.short }}</span>
            <span class="sr-only">{{ stop.name }}, {{ domains[stop.domain].label }}</span>
          </li>
        </ol>
        <img class="nb2-flag" :src="cells.pathways.clay" :alt="cells.pathways.clayAlt" width="120" height="120" />
      </article>

      <article
        v-for="cell in [...sides.left, ...sides.right]"
        :key="cell.id"
        class="nb2-cell"
        :class="`nb2-${cell.id}`"
        :style="{ '--wash': cell.wash, '--ink': cell.ink }"
        :aria-labelledby="`nb2-${cell.id}-title`"
      >
        <img class="nb2-clay" :src="cell.clay" :alt="cell.clayAlt" width="200" height="200" />
        <div class="nb2-text">
          <h3 :id="`nb2-${cell.id}-title`" class="nb2-title">{{ cell.title }}</h3>

          <ul v-if="cell.id === 'ai'" class="nb2-facts">
            <li><UIcon name="i-lucide-sparkles" class="size-4" aria-hidden="true" />Work made with AI is marked AI-assisted</li>
            <li><UIcon name="i-lucide-message-circle-question" class="size-4" aria-hidden="true" />Lessons ask what an answer means</li>
          </ul>

          <p v-else-if="cell.id === 'xp'" class="nb2-big">
            <span class="nb2-number">+150 XP</span>
            <span class="nb2-small">for every workshop, in its skill</span>
          </p>

          <ul v-else-if="cell.id === 'tools'" class="nb2-chips" aria-label="Tools">
            <li v-for="tool in tools" :key="tool.id">
              <UIcon :name="tool.icon" class="size-4" aria-hidden="true" />{{ tool.name }}
            </li>
          </ul>
          <SectionLink v-if="cell.id === 'tools'" v-bind="downTo.tools!" class="nb2-down" />

          <template v-else>
            <p class="nb2-small nb2-q-line">Programs are quests. Short lessons are sidequests, any time.</p>
            <ul class="nb2-qlist">
              <li class="nb2-quest">
                <span class="nb2-kind">Quest</span>{{ quests[1]!.name }}
              </li>
              <li class="nb2-side">
                <span class="nb2-kind">Sidequest, any time</span>{{ sidequests[0]!.name }}
              </li>
            </ul>
          </template>
        </div>
      </article>
    </div>

    <SectionActions class="nb2-actions" align="center" />
  </KitSection>
</template>

<style scoped>
.nb2-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
  margin-top: 40px;
}

.nb2-path,
.nb2-cell {
  position: relative;
  overflow: hidden;
  border-radius: var(--kit-radius-xl);
  background: var(--wash);
}

.nb2-title {
  margin: 0;
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.01em;
  line-height: 1.15;
}

.nb2-line {
  margin: 6px 0 0;
  color: #334155;
  font-size: 15px;
  line-height: 1.45;
}

/* On the builder's page, the cell points down to its own section. */
.nb2-down {
  margin-top: 6px;
  color: var(--ink);
}

/* Learning Pathways: a stepped route down the cell, one origami skill at each turn. */
.nb2-path {
  display: grid;
  grid-template-rows: auto 1fr;
  padding: 24px 20px 28px;
}

.nb2-path-head {
  max-width: 300px;
  padding-right: 64px;
}

.nb2-flag {
  position: absolute;
  top: 12px;
  right: 8px;
  width: 92px;
  height: 92px;
  object-fit: contain;
}

.nb2-route {
  position: relative;
  display: grid;
  gap: 4px;
  margin: 20px 0 0;
  padding: 0;
  list-style: none;
}

/* The spine: one line down the middle; each stop meets it at a right angle. */
.nb2-route::before {
  content: '';
  position: absolute;
  top: 40px;
  bottom: 40px;
  left: 50%;
  border-left: 3px solid color-mix(in srgb, var(--ink) 45%, #fff);
}

.nb2-stop {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  width: 50%;
  min-height: 84px;
}

.nb2-stop::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 20px;
  border-top: 3px solid color-mix(in srgb, var(--ink) 45%, #fff);
}

.nb2-left {
  flex-direction: row-reverse;
  justify-self: start;
  padding-right: 20px;
  text-align: right;
}

.nb2-left::after {
  right: 0;
}

.nb2-right {
  justify-self: end;
  padding-left: 20px;
}

.nb2-right::after {
  left: 0;
}

.nb2-paper {
  display: grid;
  width: 64px;
  height: 64px;
  flex: none;
  place-items: center;
  border-radius: var(--kit-radius-lg);
  background: #fff;
  box-shadow:
    0 0 0 3px var(--dot),
    0 10px 20px -12px #0f172a59;
}

.nb2-paper img {
  width: 54px;
  height: 54px;
  object-fit: contain;
}

.nb2-stop-name {
  color: var(--ui-text-highlighted);
  font-size: 15px;
  font-weight: 700;
  line-height: 1.3;
  white-space: nowrap;
}

.nb2-q-line {
  margin: -6px 0 0;
}

/* The side cells: one whole clay piece at the top, the title and a hint of what is inside under it. The top padding
   keeps the text clear of the piece. */
.nb2-cell {
  display: flex;
  min-height: 248px;
  flex-direction: column;
  justify-content: flex-end;
  padding: 148px 24px 24px;
}

.nb2-clay {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 120px;
  height: 120px;
  object-fit: contain;
}

.nb2-text {
  position: relative;
  display: grid;
  gap: 12px;
}

.nb2-facts,
.nb2-chips,
.nb2-qlist {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.nb2-facts li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  color: #1e293b;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
}

.nb2-facts :deep(.iconify),
.nb2-facts span {
  margin-top: 2px;
  flex: none;
  color: var(--ink);
}

.nb2-big {
  display: grid;
  margin: 0;
}

.nb2-number {
  color: var(--ink);
  font-family: var(--font-heading);
  font-size: 40px;
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1;
}

.nb2-small {
  margin-top: 6px;
  color: #334155;
  font-size: 14px;
  line-height: 20px;
}

.nb2-chips {
  display: flex;
  flex-wrap: wrap;
}

.nb2-chips li,
.nb2-qlist li {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  background: #fff;
  color: var(--ui-text-highlighted);
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}

.nb2-chips li :deep(.iconify),
.nb2-chips li span {
  color: var(--ink);
}

.nb2-qlist {
  justify-items: start;
}

.nb2-kind {
  padding: 1px 8px;
  border-radius: 999px;
  background: var(--ink);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  line-height: 18px;
}

.nb2-side {
  margin-left: 24px;
}

.nb2-side .nb2-kind {
  border: 1px solid var(--ink);
  background: #fff;
  color: var(--ink);
}

.nb2-actions {
  margin-top: 40px;
}

/* Tablet: the route stands on the left, the four cells beside and under it. */
@container kit-section (min-width: 640px) {
  .nb2-stop {
    gap: 12px;
  }

  .nb2-stop::after {
    width: 28px;
  }

  .nb2-left {
    padding-right: 28px;
  }

  .nb2-right {
    padding-left: 28px;
  }

  .nb2-paper {
    width: 76px;
    height: 76px;
  }

  .nb2-paper img {
    width: 64px;
    height: 64px;
  }

  .nb2-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }

  .nb2-path {
    grid-row: span 2;
  }

  .nb2-actions {
    margin-top: 48px;
  }
}

/* Desktop: the route in the centre, two cells on each side. */
@container kit-section (min-width: 1024px) {
  .nb2-grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr) minmax(0, 1fr);
    grid-template-rows: repeat(2, minmax(300px, auto));
    gap: 24px;
    margin-top: 52px;
  }

  .nb2-path {
    grid-column: 2;
    grid-row: 1 / span 2;
    padding: 32px 28px;
  }

  .nb2-ai {
    grid-column: 1;
    grid-row: 1;
  }

  .nb2-xp {
    grid-column: 1;
    grid-row: 2;
  }

  .nb2-tools {
    grid-column: 3;
    grid-row: 1;
  }

  .nb2-quests {
    grid-column: 3;
    grid-row: 2;
  }

  .nb2-cell {
    padding: 188px 28px 28px;
  }

  .nb2-clay {
    top: 20px;
    right: 20px;
    width: 156px;
    height: 156px;
  }

  .nb2-title {
    font-size: 24px;
  }

  .nb2-paper {
    width: 84px;
    height: 84px;
  }

  .nb2-paper img {
    width: 70px;
    height: 70px;
  }
}

/* The kit's account button is 36px tall; on a phone it gets a full touch target. */
@container kit-section (max-width: 639px) {
  .nb2-actions :deep(button) {
    min-height: 44px;
  }
}
</style>
