<script setup lang="ts">
import { computed } from 'vue'
import type { Offer } from './offers'
import { skills } from './subdomains'

// Every measure is in pixels of the hero's design frame; times are in ms unless named.
export interface LearnLook {
  columns: number
  left: number
  width: number
  gap: number
  // Seconds a card takes to pass, so a longer column doesn't run faster.
  secondsPerCard: number
  alternate: boolean
  // How far each other column starts lower, so the rows don't line up.
  offset: number
  fade: number
  radius: number
  padding: number
  art: number
  wellTint: number
  showDomain: boolean
  showMakes: boolean
  nameSize: number
  hoverLift: number
  hoverScale: number
  hoverTilt: number
  enter: number
  enterStagger: number
  pauseOnHover: boolean
}

const props = defineProps<{
  selectedId?: string
  away: Set<string>
  look: LearnLook
  /** Another art set for the same skills; the picked Clay Morphism set when left out. */
  skills?: Offer[]
}>()
defineEmits<{ pick: [id: string] }>()

// Each column draws its skills twice, so its loop has no seam.
const belts = computed(() => {
  const count = Math.max(1, Math.round(props.look.columns))
  return Array.from({ length: count }, (_, b) =>
    (props.skills ?? skills).filter((_, i) => i % count === b),
  )
})
const domain = (skill: Offer) => skill.kind.split(' · ')[0]
const px = (value: number) => `calc(var(--u) * ${value})`

const style = computed(() => ({
  left: px(props.look.left),
  width: px(props.look.width),
  gap: px(props.look.gap),
  '--gap': px(props.look.gap),
  '--fade': `${props.look.fade}%`,
  '--radius': px(props.look.radius),
  '--padding': px(props.look.padding),
  '--art': `${props.look.art}%`,
  '--well-tint': `${props.look.wellTint}%`,
  '--name-size': px(props.look.nameSize),
  '--lift': px(props.look.hoverLift),
  '--scale': props.look.hoverScale,
  '--tilt': `${props.look.hoverTilt}deg`,
  '--enter': `${props.look.enter}ms`,
  '--enter-stagger': `${props.look.enterStagger}ms`,
}))
</script>

<template>
  <div
    class="learn"
    :class="{ dimmed: selectedId, pausing: look.pauseOnHover }"
    :style="style"
  >
    <div
      v-for="(belt, b) in belts"
      :key="`${belts.length}-${b}`"
      class="lane"
      :style="{ marginTop: b % 2 ? px(-look.offset) : undefined }"
    >
      <div
        class="belt"
        :style="{
          animationDuration: `${belt.length * look.secondsPerCard}s`,
          animationDirection: look.alternate && b % 2 ? 'reverse' : 'normal',
        }"
      >
        <div
          v-for="copy in 2"
          :key="copy"
          class="run"
          :aria-hidden="copy === 2 || undefined"
        >
          <button
            v-for="(skill, i) in belt"
            :key="skill.id"
            type="button"
            class="skill"
            :class="{ away: away.has(skill.id) }"
            :style="{ '--accent': skill.accent, '--i': i + b }"
            :data-offer="skill.id"
            :tabindex="copy === 2 ? -1 : undefined"
            :aria-pressed="selectedId === skill.id"
            :aria-label="skill.name"
            @click="$emit('pick', skill.id)"
          >
            <span class="well">
              <img :src="skill.art" alt="" draggable="false" />
            </span>
            <span v-if="look.showDomain" class="domain"
              ><i class="pip" />{{ domain(skill) }}</span
            >
            <span class="name">{{ skill.name }}</span>
            <span v-if="look.showMakes" class="makes">{{ skill.get }}</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.learn {
  position: absolute;
  top: 0;
  bottom: 0;
  display: flex;
  padding: 0 calc(var(--u) * 12);
  mask-image: linear-gradient(
    transparent 2%,
    #000 var(--fade),
    #000 calc(100% - var(--fade)),
    transparent 98%
  );
  transition:
    opacity 0.4s ease-out,
    filter 0.4s ease-out;
}

.learn.dimmed {
  opacity: 0.28;
  filter: blur(calc(var(--u) * 2.5));
}

.lane {
  flex: 1;
  min-width: 0;
}

.belt {
  display: flex;
  flex-direction: column;
  animation: climb linear infinite;
}

/* The belts wait while someone is choosing. */
.learn.pausing:hover .belt,
.learn:focus-within .belt,
.dimmed .belt {
  animation-play-state: paused;
}

.run {
  display: flex;
  flex-direction: column;
  gap: var(--gap);
  padding-bottom: var(--gap);
}

.skill {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: var(--padding) var(--padding) calc(var(--padding) + var(--u) * 8);
  border: 1px solid #0f172914;
  border-radius: var(--radius);
  background: #fff;
  box-shadow: 0 calc(var(--u) * 6) calc(var(--u) * 18) #0f172a0d;
  text-align: left;
  cursor: pointer;
  transition:
    transform 0.35s cubic-bezier(0.34, 1.5, 0.64, 1),
    border-color 0.2s ease-out,
    box-shadow 0.2s ease-out;
  animation: land var(--enter) cubic-bezier(0.34, 1.35, 0.64, 1) both;
  animation-delay: calc(var(--i) * var(--enter-stagger) + 120ms);
}

.skill:hover,
.skill:focus-visible {
  border-color: color-mix(in srgb, var(--accent) 55%, transparent);
  box-shadow: 0 calc(var(--u) * 14) calc(var(--u) * 32) #0f172a1f;
  transform: translateY(calc(var(--lift) * -1)) scale(var(--scale));
}

.skill:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: 3px;
}

.skill.away {
  visibility: hidden;
}

.well {
  display: grid;
  place-items: center;
  width: 100%;
  aspect-ratio: 1;
  border-radius: calc(var(--radius) * 0.66);
  background: color-mix(in srgb, var(--accent) var(--well-tint), #fff);
}

.well img {
  width: var(--art);
  height: var(--art);
  object-fit: contain;
  transition: transform 0.4s cubic-bezier(0.34, 1.6, 0.64, 1);
}

.skill:hover img,
.skill:focus-visible img {
  transform: scale(1.1) rotate(var(--tilt));
}

.domain {
  display: flex;
  align-items: center;
  gap: calc(var(--u) * 6);
  margin: calc(var(--u) * 16) calc(var(--u) * 6) 0;
  color: #5c6b85;
  font-size: calc(var(--u) * 11);
  font-weight: 500;
  line-height: calc(var(--u) * 14);
  letter-spacing: calc(var(--u) * 0.6);
  text-transform: uppercase;
}

.pip {
  width: calc(var(--u) * 6);
  height: calc(var(--u) * 6);
  border-radius: 50%;
  background: var(--accent);
}

.name {
  margin: calc(var(--u) * 6) calc(var(--u) * 6) 0;
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: var(--name-size);
  font-weight: 700;
  line-height: 1.28;
  text-wrap: balance;
}

.domain + .name {
  margin-top: calc(var(--u) * 6);
}

.well + .name {
  margin-top: calc(var(--u) * 14);
}

.makes {
  margin: calc(var(--u) * 4) calc(var(--u) * 6) 0;
  color: var(--ui-text-muted);
  font-size: calc(var(--u) * 13);
  line-height: calc(var(--u) * 18);
}

@keyframes climb {
  to {
    transform: translateY(-50%);
  }
}

@keyframes land {
  from {
    opacity: 0;
    transform: translateY(calc(var(--u) * 26)) scale(0.9);
  }
}

/* Without motion the lanes scroll by hand and the second copy of each list goes. */
@media (prefers-reduced-motion: reduce) {
  .belt,
  .skill {
    animation: none;
  }

  .lane {
    margin-top: 0 !important;
    padding: calc(var(--u) * 100) 0;
    overflow-y: auto;
  }

  .run + .run {
    display: none;
  }
}
</style>
