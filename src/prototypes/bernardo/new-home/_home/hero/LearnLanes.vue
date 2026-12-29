<script setup lang="ts">
import { skillLanes } from './skills'

// The 13 skills as cards on two tilted lanes that slide past each other from edge to edge of the hero. They are there
// to be seen: nothing to pick, and pointing at them doesn't stop them. Under reduced motion the lanes stand level and
// scroll by hand.
defineProps<{ running: boolean; still: boolean }>()
</script>

<template>
  <div
    class="lanes"
    :class="{ 'lanes-still': still }"
    :role="still ? 'region' : undefined"
    :aria-label="still ? 'Skills' : undefined"
    :tabindex="still ? 0 : undefined"
  >
    <div class="lanes-tilt">
      <div
        v-for="(lane, index) in skillLanes"
        :key="index"
        class="lane-belt"
        :style="{ '--count': lane.length, animationPlayState: running ? 'running' : 'paused' }"
      >
        <!-- Drawn three times so the loop has no seam, even on a very wide screen. -->
        <ul
          v-for="copy in still ? 1 : 3"
          :key="copy"
          class="lane-run"
          :aria-label="index === 0 ? 'Skills, first lane' : 'Skills, second lane'"
          :aria-hidden="copy > 1 ? true : undefined"
        >
          <li
            v-for="skill in lane"
            :key="skill.name"
            class="skill-card"
            :style="{ '--tone': skill.domain.color, '--tone-ink': skill.domain.ink, '--tone-soft': skill.domain.soft }"
          >
            <span class="skill-art"><img :src="skill.art" alt="" draggable="false" /></span>
            <span class="flex min-w-0 flex-col gap-1">
              <span class="skill-domain"><i class="skill-pip" />{{ skill.domain.label }}</span>
              <span class="text-[15px] leading-tight font-semibold text-highlighted">{{ skill.name }}</span>
              <span class="text-[13px] text-muted">1 hour</span>
            </span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* As wide as the hero, out of the page's container. The room above and below holds the tilt and the shadows, and is
   given back so the stage keeps its height. */
.lanes {
  --card-w: 288px;
  --card-h: 124px;
  --gap: 12px;
  /* Seconds a lane takes to slide by one card. */
  --step: 10.7s;
  width: 100cqw;
  margin-block: -56px;
  margin-inline: calc(50% - 50cqw);
  padding-block: 56px;
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
}

.lanes-tilt {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--lane-gap, 14px);
  margin-inline: -30px;
  rotate: -2deg;
}

.lane-belt {
  display: flex;
  width: max-content;
  animation: lane-slide calc(var(--count) * var(--step)) linear infinite;
}

/* The second lane slides the other way, starting part of a card in so the two never line up. */
.lane-belt:nth-child(2) {
  animation-direction: reverse;
  animation-delay: calc(var(--step) * -0.45);
}

@keyframes lane-slide {
  to {
    transform: translate3d(calc(-100% / 3), 0, 0);
  }
}

.lane-run {
  display: flex;
  flex: none;
  gap: var(--gap);
  margin: 0;
  padding: 0 var(--gap) 0 0;
  list-style: none;
}

.skill-card {
  display: flex;
  width: var(--card-w);
  height: var(--card-h);
  flex: none;
  align-items: center;
  gap: 12px;
  padding: 10px 14px 10px 10px;
  border: 1px solid var(--ui-border);
  border-radius: 20px;
  background: var(--ui-bg);
  box-shadow:
    0 1px 2px #0f172a0d,
    0 8px 24px -12px #0f172a26;
  text-align: start;
}

.skill-art {
  display: grid;
  width: calc(var(--card-h) - 22px);
  height: 100%;
  flex: none;
  place-items: center;
  border-radius: 12px;
  background: var(--tone-soft);
}

.skill-art img {
  width: 84%;
  aspect-ratio: 1;
  object-fit: contain;
}

.skill-domain {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  color: var(--tone-ink);
  font-size: 12px;
  font-weight: 600;
  line-height: 1.3;
}

.skill-pip {
  width: 8px;
  height: 8px;
  flex: none;
  border-radius: 50%;
  background: var(--tone);
}

.lanes-still {
  overflow-x: auto;
  mask-image: none;
}

.lanes-still .lanes-tilt {
  width: max-content;
  margin-inline: 20px;
  rotate: none;
}

.lanes-still .lane-belt {
  animation: none;
}

.lanes-still:focus-visible {
  outline: 2px solid var(--ui-text-highlighted);
  outline-offset: -2px;
}

@container hero (min-width: 640px) {
  .lanes {
    --card-w: 300px;
    --card-h: 128px;
    --gap: 16px;
    --step: 11.3s;
  }
}

/* Two lanes as tall as the other choices' stages, so the page below stays put when the choice changes. */
@container hero (min-width: 900px) {
  .lanes {
    --card-w: 306px;
    --card-h: 134px;
    --lane-gap: 16px;
  }
}
</style>
