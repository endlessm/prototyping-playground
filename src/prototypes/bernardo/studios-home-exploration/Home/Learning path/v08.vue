<!-- @studio-id ey7at8h5zv8n0v7w -->
<!-- Lanes, cards only: v01's two tilted lanes of skill cards, without the path below. The cards are there to be seen: nothing to pick, and the lanes keep sliding under the pointer. -->
<script setup lang="ts">
import KitContainer from '../_kit/KitContainer.vue'
import KitSection from '../_kit/KitSection.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import { domains } from '../_kit/tokens'
import { skills, type Piece } from '../_learning-path/pieces'

// Mixed so each lane carries every colour.
const order = [
  ['core', 'aesthetics', 'marketing', 'systems', 'project', 'narrative', 'music'],
  ['animation', 'publishing', 'optimization', 'qa', 'gameFeel', 'progression'],
]
const lanes = order.map((ids) => ids.map((id) => skills.find((skill) => skill.id === id)!))

const tone = (skill: Piece) => ({
  '--lp8-color': domains[skill.domain!].color,
  '--lp8-soft': domains[skill.domain!].soft,
  '--lp8-ink': domains[skill.domain!].ink,
})
</script>

<template>
  <KitSection v-slot="{ reduced }" bleed lines glow="sides" :tints="[domains.art.color, domains['game-design'].color]" :strength="0.34">
    <KitContainer>
      <SectionHeading
        title="Make your own"
        highlight="learning path"
        lede="You can specialize in something or you can branch out and pursue multiple domains."
      />
    </KitContainer>

    <KitContainer v-if="reduced">
      <ul class="lp8-grid" aria-label="The 13 skills">
        <li v-for="skill in lanes.flat()" :key="skill.id" class="lp8-card" :style="tone(skill)">
          <span class="lp8-art"><img :src="skill.art" alt="" draggable="false" /></span>
          <span class="lp8-words">
            <span class="lp8-domain"><i class="lp8-pip" />{{ domains[skill.domain!].label }}</span>
            <span class="lp8-name">{{ skill.name }}</span>
            <span class="lp8-time">1 hour</span>
          </span>
        </li>
      </ul>
    </KitContainer>

    <div v-else class="lp8-lanes">
      <div class="lp8-tilt">
        <div v-for="(lane, index) in lanes" :key="index" class="lp8-belt" :style="{ '--lp8-count': lane.length }">
          <!-- Drawn three times so the loop has no seam, even on a very wide screen. -->
          <ul
            v-for="copy in 3"
            :key="copy"
            class="lp8-run"
            :aria-label="index === 0 ? 'Skills, first lane' : 'Skills, second lane'"
            :aria-hidden="copy > 1 ? true : undefined"
          >
            <li v-for="skill in lane" :key="skill.id" class="lp8-card" :style="tone(skill)">
              <span class="lp8-art"><img :src="skill.art" alt="" draggable="false" /></span>
              <span class="lp8-words">
                <span class="lp8-domain"><i class="lp8-pip" />{{ domains[skill.domain!].label }}</span>
                <span class="lp8-name">{{ skill.name }}</span>
                <span class="lp8-time">1 hour</span>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </KitSection>
</template>

<style scoped>
.lp8-lanes {
  --lp8-card-w: 252px;
  --lp8-card-h: 112px;
  --lp8-gap: 12px;
  /* Seconds a lane takes to slide by one card. */
  --lp8-step: 9.4s;
  /* The tilt lifts the lanes' far ends by about 30px and the shadows reach 20px further: the band keeps room for both,
     and gives it back above and below so the section's rhythm stays. */
  margin-block: -8px -40px;
  padding-block: 56px;
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
}

.lp8-tilt {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
  margin-inline: -30px;
  rotate: -2deg;
}

.lp8-belt {
  display: flex;
  width: max-content;
  animation: lp8-slide calc(var(--lp8-count) * var(--lp8-step)) linear infinite;
  animation-play-state: var(--kit-play);
}

/* The second lane slides the other way, starting part of a card in so the two never line up. */
.lp8-belt:nth-child(2) {
  animation-direction: reverse;
  animation-delay: calc(var(--lp8-step) * -0.45);
}

@keyframes lp8-slide {
  to {
    transform: translate3d(calc(-100% / 3), 0, 0);
  }
}

.lp8-run {
  display: flex;
  flex: none;
  gap: var(--lp8-gap);
  margin: 0;
  padding: 0 var(--lp8-gap) 0 0;
  list-style: none;
}

.lp8-card {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: none;
  width: var(--lp8-card-w);
  height: var(--lp8-card-h);
  padding: 10px 14px 10px 10px;
  border: 1px solid var(--kit-line-strong);
  border-radius: var(--kit-radius-lg);
  background: #fff;
  color: var(--kit-ink);
  text-align: start;
  box-shadow: 0 1px 2px #0f172a0d, 0 8px 24px -12px #0f172a26;
  transition:
    transform 0.2s ease-out,
    box-shadow 0.2s ease-out;
}

.lp8-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 1px 2px #0f172a0d, 0 14px 30px -14px #0f172a40;
}

.lp8-art {
  display: grid;
  flex: none;
  place-items: center;
  width: calc(var(--lp8-card-h) - 20px);
  height: 100%;
  border-radius: var(--kit-radius-md);
  background: var(--lp8-soft);
}

.lp8-art img {
  width: 78%;
  height: 78%;
  object-fit: contain;
}

.lp8-words {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.lp8-domain {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  color: var(--lp8-ink);
  font-size: 12px;
  font-weight: 600;
}

.lp8-pip {
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--lp8-color);
}

.lp8-name {
  font-size: 15px;
  font-weight: 600;
  line-height: 1.25;
}

.lp8-time {
  color: var(--kit-muted);
  font-size: 13px;
}

.lp8-grid {
  --lp8-card-w: 100%;
  --lp8-card-h: 104px;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px;
  margin: 40px 0 0;
  padding: 0;
  list-style: none;
}

@container kit-section (min-width: 640px) {
  .lp8-lanes {
    --lp8-card-w: 300px;
    --lp8-card-h: 128px;
    --lp8-gap: 16px;
    --lp8-step: 11.3s;
    margin-top: 0;
  }

  .lp8-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container kit-section (min-width: 1024px) {
  .lp8-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@container kit-section (min-width: 1280px) {
  .lp8-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .lp8-card {
    transition: none;
  }

  .lp8-card:hover {
    transform: none;
  }
}
</style>
