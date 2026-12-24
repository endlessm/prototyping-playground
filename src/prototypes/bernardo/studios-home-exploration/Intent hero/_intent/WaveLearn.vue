<script setup lang="ts">
import { intents, type Offer } from './offers'

defineProps<{ selectedId?: string; away: Set<string> }>()
defineEmits<{ pick: [id: string] }>()

const skills = intents.learn.offers
// Two belts that run against each other. Each draws its skills twice, so its loop has no seam.
const belts = [
  skills.filter((_, i) => i % 2 === 0),
  skills.filter((_, i) => i % 2 === 1),
]
const domain = (skill: Offer) => skill.kind.split(' · ')[0]
</script>

<template>
  <div class="learn" :class="{ dimmed: selectedId }">
    <div
      v-for="(belt, b) in belts"
      :key="b"
      class="lane"
      :class="b ? 'down' : 'up'"
    >
      <div class="belt" :style="{ animationDuration: `${belt.length * 7}s` }">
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
            :style="{ '--accent': skill.accent, '--i': i }"
            :data-offer="skill.id"
            :tabindex="copy === 2 ? -1 : undefined"
            :aria-pressed="selectedId === skill.id"
            @click="$emit('pick', skill.id)"
          >
            <img :src="skill.art" alt="" draggable="false" />
            <span class="about">
              <span class="domain"
                ><i class="pip" />{{ domain(skill) }} · 1 hour</span
              >
              <span class="name">{{ skill.name }}</span>
              <span class="makes">{{ skill.get }}</span>
            </span>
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
  left: calc(var(--u) * 512);
  display: flex;
  gap: calc(var(--u) * 16);
  width: calc(var(--u) * 640);
  padding: 0 calc(var(--u) * 12);
  mask-image: linear-gradient(transparent 3%, #000 17%, #000 83%, transparent 97%);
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

.down .belt {
  animation-direction: reverse;
}

/* The belts wait while someone is choosing. */
.learn:hover .belt,
.learn:focus-within .belt,
.dimmed .belt {
  animation-play-state: paused;
}

.run {
  display: flex;
  flex-direction: column;
  gap: calc(var(--u) * 14);
  padding-bottom: calc(var(--u) * 14);
}

.skill {
  display: flex;
  align-items: center;
  gap: calc(var(--u) * 12);
  padding: calc(var(--u) * 12) calc(var(--u) * 16) calc(var(--u) * 12)
    calc(var(--u) * 10);
  border: 1px solid #0f172914;
  border-radius: calc(var(--u) * 20);
  background: #fff;
  box-shadow: 0 calc(var(--u) * 6) calc(var(--u) * 18) #0f172a0d;
  text-align: left;
  cursor: pointer;
  transition:
    transform 0.35s cubic-bezier(0.34, 1.5, 0.64, 1),
    border-color 0.2s ease-out,
    box-shadow 0.2s ease-out;
  animation: land 0.6s cubic-bezier(0.34, 1.35, 0.64, 1) both;
  animation-delay: calc(var(--i) * 60ms + 120ms);
}

.skill:hover,
.skill:focus-visible {
  border-color: color-mix(in srgb, var(--accent) 55%, transparent);
  box-shadow: 0 calc(var(--u) * 12) calc(var(--u) * 28) #0f172a1f;
  transform: scale(1.03);
}

.skill:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: 3px;
}

.skill.away {
  visibility: hidden;
}

.skill img {
  flex: none;
  width: calc(var(--u) * 76);
  height: calc(var(--u) * 76);
  object-fit: contain;
  filter: drop-shadow(0 calc(var(--u) * 8) calc(var(--u) * 8) #0d14291f);
  transition: transform 0.4s cubic-bezier(0.34, 1.6, 0.64, 1);
}

.skill:hover img,
.skill:focus-visible img {
  transform: scale(1.14) rotate(-7deg);
}

.about {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.domain {
  display: flex;
  align-items: center;
  gap: calc(var(--u) * 6);
  color: #5c6b85;
  font-size: calc(var(--u) * 10);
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
  margin-top: calc(var(--u) * 3);
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: calc(var(--u) * 17);
  font-weight: 700;
  line-height: calc(var(--u) * 21);
}

.makes {
  margin-top: calc(var(--u) * 4);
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
    padding: calc(var(--u) * 100) 0;
    overflow-y: auto;
  }

  .run + .run {
    display: none;
  }
}
</style>
