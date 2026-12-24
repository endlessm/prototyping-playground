<!-- @studio-id e67rehx8r0y5vcac -->
<!-- Grouped grid: every tool in three labeled rows (make the pieces, build the game, work together), each tile a picture of the real tool, what it makes and a link to open it. -->
<script setup lang="ts">
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import { createAccount } from '../_kit/actions'
import { domains } from '../_kit/tokens'
import { allToolsUrl, grounds, groups, squares, thumbs, toolColor, toolsIn } from '../_workshop-tools/tools'
</script>

<template>
  <KitSection lines glow="right" :tints="[domains.art.color, domains['game-design'].color]" :strength="0.4">
    <SectionHeading
      title="Streamline across"
      highlight="Workshop Tools"
      lede="Draw it, score it, build it, share it. Most of these run in the browser, with nothing to install."
    />

    <div class="wt1-groups">
      <section
        v-for="group in groups"
        :key="group.id"
        class="wt1-group"
        :aria-labelledby="`wt1-${group.id}`"
      >
        <header class="wt1-label">
          <img class="wt1-clay" :src="group.art" alt="" width="88" height="88" aria-hidden="true" />
          <div class="wt1-label-text">
            <span class="wt1-number" aria-hidden="true">{{ group.number }}</span>
            <h3 :id="`wt1-${group.id}`" class="wt1-group-name">{{ group.label }}</h3>
            <p class="wt1-group-line">{{ group.line }}</p>
          </div>
        </header>

        <ul class="wt1-tiles">
          <li
            v-for="tool in toolsIn(group.id)"
            :key="tool.id"
            class="wt1-item"
            :style="{
              '--wt1-color': toolColor(tool).color,
              '--wt1-ink': toolColor(tool).ink,
              '--wt1-soft': toolColor(tool).soft,
            }"
          >
            <component
              :is="tool.url ? 'a' : 'div'"
              class="wt1-tile"
              :class="{ 'wt1-soon': tool.soon }"
              v-bind="tool.url ? { href: tool.url, target: '_blank', rel: 'noopener' } : {}"
            >
              <span
                class="wt1-shot"
                aria-hidden="true"
                :class="{ 'wt1-grounded': grounds[tool.id] }"
                :style="{ backgroundColor: grounds[tool.id] }"
              >
                <template v-if="thumbs[tool.id]">
                  <img
                    class="wt1-wide"
                    :src="thumbs[tool.id]"
                    alt=""
                    loading="lazy"
                    :style="{ objectPosition: tool.id === 'endstar' ? '68% 50%' : undefined }"
                  />
                  <img class="wt1-square" :src="squares[tool.id]" alt="" loading="lazy" />
                </template>
                <span v-else class="wt1-placeholder">
                  <img v-if="tool.mark" :src="tool.mark" alt="" width="44" height="44" />
                </span>
              </span>
              <span class="wt1-body">
                <span class="wt1-name-row">
                  <span class="wt1-name">{{ tool.name }}</span>
                  <UIcon v-if="tool.url" name="i-lucide-arrow-up-right" class="wt1-arrow size-4" aria-hidden="true" />
                </span>
                <span class="wt1-tags">
                  <span class="wt1-tag">{{ tool.tag }}</span>
                  <span v-if="tool.soon" class="wt1-badge">Coming soon</span>
                </span>
                <span class="wt1-makes">{{ tool.makes }}</span>
                <span v-if="tool.exports" class="wt1-exports">{{ tool.exports }}</span>
              </span>
              <span v-if="tool.url" class="sr-only">(opens in a new tab)</span>
            </component>
          </li>
        </ul>
      </section>
    </div>

    <SectionActions
      class="wt1-actions"
      :actions="[createAccount, { label: 'See all tools', kind: 'secondary', href: allToolsUrl }]"
    />
  </KitSection>
</template>

<style scoped>
.wt1-groups {
  display: grid;
  margin-top: 40px;
  border-top: 1px solid var(--kit-line-strong);
}

.wt1-group {
  display: grid;
  gap: 20px;
  padding-block: 28px;
  border-bottom: 1px solid var(--kit-line-strong);
}

.wt1-label {
  display: flex;
  align-items: center;
  gap: 16px;
}

.wt1-clay {
  flex: none;
  width: 64px;
  height: 64px;
  object-fit: contain;
}

.wt1-label-text {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 4px 10px;
}

.wt1-number {
  display: grid;
  width: 24px;
  height: 24px;
  place-items: center;
  border-radius: var(--kit-radius-sm);
  background: var(--ui-text-highlighted);
  color: #fff;
  font-size: 13px;
  font-weight: 700;
}

.wt1-group-name {
  margin: 0;
  color: var(--kit-ink);
  font-family: var(--font-heading);
  font-size: 20px;
  font-weight: 800;
  line-height: 1.2;
}

.wt1-group-line {
  grid-column: 1 / -1;
  margin: 0;
  color: var(--kit-muted);
  font-size: 14px;
  line-height: 1.45;
}

.wt1-tiles {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.wt1-item {
  display: flex;
}

/* A phone: one row per tool, the picture as a small square on the left. */
.wt1-tile {
  position: relative;
  display: grid;
  grid-template-columns: 88px minmax(0, 1fr);
  flex: 1;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  border-radius: var(--kit-radius-md);
  background: #fff;
  color: inherit;
  text-decoration: none;
  box-shadow: 0 1px 2px #0f172a0d;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    border-color 0.2s ease;
}

a.wt1-tile:hover {
  border-color: color-mix(in srgb, var(--wt1-color) 55%, #e2e8f0);
  box-shadow: 0 14px 28px -18px #0f172a59;
  transform: translateY(-2px);
}

a.wt1-tile:focus-visible {
  outline: 2px solid var(--wt1-ink);
  outline-offset: 3px;
}

.wt1-soon {
  border-style: dashed;
  border-color: #cbd5e1;
  background: #f8fafc;
  box-shadow: none;
}

.wt1-shot {
  position: relative;
  display: block;
  width: 76px;
  height: 76px;
  margin: 12px 0 0 12px;
  overflow: hidden;
  border-radius: var(--kit-radius-sm);
  background: var(--wt1-soft);
}

.wt1-shot img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.wt1-grounded img {
  object-fit: contain;
}

/* The phone shows the square crop; wider tiles show the 16:10 one. */
.wt1-shot .wt1-wide {
  display: none;
}

@container kit-section (min-width: 640px) {
  .wt1-shot {
    width: auto;
    height: auto;
    margin: 0;
    border-radius: 0;
  }

  .wt1-shot .wt1-wide {
    display: block;
  }

  .wt1-shot .wt1-square {
    display: none;
  }
}

.wt1-placeholder {
  display: grid;
  height: 100%;
  min-height: 88px;
  place-items: center;
  background-image: repeating-linear-gradient(
    -45deg,
    transparent 0 8px,
    color-mix(in srgb, var(--wt1-color) 10%, transparent) 8px 9px
  );
}

.wt1-placeholder img {
  width: 44px;
  height: 44px;
  opacity: 0.55;
  filter: grayscale(0.3);
}

.wt1-body {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 6px;
  padding: 12px 14px;
}

.wt1-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.wt1-name {
  min-width: 0;
  color: var(--kit-ink);
  font-size: 16px;
  font-weight: 700;
  line-height: 1.25;
}

.wt1-arrow {
  margin-left: auto;
  flex: none;
  color: var(--kit-muted);
  transition: transform 0.2s ease;
}

a.wt1-tile:hover .wt1-arrow {
  color: var(--wt1-ink);
  transform: translate(2px, -2px);
}

.wt1-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.wt1-tag,
.wt1-badge {
  padding: 1px 8px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  line-height: 20px;
}

.wt1-tag {
  background: var(--wt1-soft);
  color: var(--wt1-ink);
}

.wt1-badge {
  background: var(--ui-text-highlighted);
  color: #fff;
}

.wt1-makes {
  color: var(--kit-text);
  font-size: 14px;
  line-height: 1.45;
  text-wrap: pretty;
}

.wt1-exports {
  margin-top: auto;
  color: var(--kit-muted);
  font-size: 13px;
  line-height: 1.4;
}

.wt1-actions {
  margin-top: 40px;
}

/* The kit's actions are 36px tall: on a phone, make them a thumb's size. */

/* A tablet: the tools as picture tiles, three or more to a row. */
@container kit-section (min-width: 640px) {
  .wt1-tiles {
    grid-template-columns: repeat(auto-fit, minmax(188px, 1fr));
    gap: 16px;
  }

  .wt1-tile {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto 1fr;
  }

  /* The picture keeps the crop's 16:10 shape, up to a height that keeps wide tiles calm. */
  .wt1-tile .wt1-shot {
    width: 100%;
    height: auto;
    max-height: 168px;
    aspect-ratio: 16 / 10;
  }

  .wt1-placeholder {
    min-height: 112px;
  }
}

/* A desktop: the group's label on the left, its tools beside it. */
@container kit-section (min-width: 1024px) {
  .wt1-group {
    grid-template-columns: 232px minmax(0, 1fr);
    gap: 32px;
    padding-block: 32px;
  }

  .wt1-label {
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
  }

  .wt1-clay {
    width: 88px;
    height: 88px;
  }

  .wt1-tiles {
    grid-template-columns: repeat(auto-fit, minmax(164px, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .wt1-tile,
  .wt1-arrow {
    transition: none;
  }

  a.wt1-tile:hover,
  a.wt1-tile:hover .wt1-arrow {
    transform: none;
  }
}
</style>
