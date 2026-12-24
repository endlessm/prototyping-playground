<script setup lang="ts">
import { farRings, lap as timing, pieces, rings, routeCount, skills, stage } from './r3-orbit'
import { pathways } from './r3-content'

// Learning Pathways as an orbit: a learner in the middle, the skills on rings around them, and routes that draw
// themselves from the centre, taking each skill's domain colour as they reach it. Each lap is played by CSS
// alone; when its clock ends the parent counts a lap and the drawing mounts again, so a paused section (off
// screen) never falls out of step. `--orb-s` scales the whole stage for a narrow cell.
defineProps<{ lap?: number }>()
const emit = defineEmits<{ lap: [] }>()

const box = `0 0 ${stage.width} ${stage.height}`
const label = `A learner at the centre of rings holding ${skills.length} skills, with ${routeCount} example routes drawn through them.`
</script>

<template>
  <div class="orb" role="img" :aria-label="label">
    <div
      class="orb-stage"
      aria-hidden="true"
      :style="{
        '--orb-w': `${stage.width}px`,
        '--orb-h': `${stage.height}px`,
        '--orb-cx': `${stage.cx}px`,
        '--orb-cy': `${stage.cy}px`,
        '--orb-lap': `${timing.length}s`,
        '--orb-leave': `${timing.leave}s`,
      }"
    >
      <svg class="orb-rings" :viewBox="box" :width="stage.width" :height="stage.height">
        <circle v-for="r in rings" :key="r" :cx="stage.cx" :cy="stage.cy" :r="r" />
      </svg>
      <svg class="orb-rings orb-far" :viewBox="box" :width="stage.width" :height="stage.height">
        <circle
          v-for="ring in farRings"
          :key="ring.r"
          :cx="stage.cx"
          :cy="stage.cy"
          :r="ring.r"
          :stroke-opacity="ring.opacity"
        />
      </svg>

      <div :key="lap" class="orb-run">
        <svg class="orb-lines" :viewBox="box" :width="stage.width" :height="stage.height">
          <path
            v-for="(piece, index) in pieces"
            :key="index"
            class="orb-piece"
            :d="piece.d"
            :stroke="piece.color"
            :style="{ '--at': `${piece.at}s`, '--for': `${piece.for}s` }"
          />
        </svg>
        <span
          v-for="skill in skills"
          :key="skill.id"
          class="orb-skill"
          :class="{ 'orb-on': skill.at !== null }"
          :style="{
            left: `${skill.x}px`,
            top: `${skill.y}px`,
            '--c': skill.color,
            '--soft': skill.soft,
            '--at': `${skill.at ?? 0}s`,
          }"
        >
          <img :src="skill.art" alt="" width="32" height="32" />
        </span>
        <span class="orb-pulse" />
        <span class="orb-clock" @animationend.self="emit('lap')" />
      </div>

      <span class="orb-learner">
        <img :src="pathways.learner" alt="" width="48" height="48" />
      </span>
    </div>
  </div>
</template>

<style scoped>
.orb {
  position: relative;
}

/* The stage keeps its own pixels and is hung by the rings' centre, so it scales and centres from there. */
.orb-stage {
  position: absolute;
  top: calc(50% - var(--orb-cy));
  left: calc(50% - var(--orb-cx));
  width: var(--orb-w);
  height: var(--orb-h);
  transform-origin: var(--orb-cx) var(--orb-cy);
  scale: var(--orb-s, 1);
}

.orb-rings,
.orb-lines {
  position: absolute;
  inset: 0;
  overflow: visible;
}

.orb-rings circle {
  fill: none;
  stroke: #cbd5e1;
  stroke-opacity: 0.9;
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
}

/* The wide rings show at the sides only: they fade out above and below the skills' rings. */
.orb-far {
  mask-image: linear-gradient(
    to bottom,
    transparent calc(var(--orb-cy) - 170px),
    #000 calc(var(--orb-cy) - 95px),
    #000 calc(var(--orb-cy) + 95px),
    transparent calc(var(--orb-cy) + 170px)
  );
}

.orb-piece {
  fill: none;
  stroke-linecap: round;
  stroke-width: 3;
  animation:
    orb-draw var(--for) linear var(--at) both,
    orb-fade 0.8s ease var(--orb-leave) forwards;
  animation-play-state: var(--kit-play, running);
}

.orb-skill {
  position: absolute;
  display: grid;
  width: 44px;
  height: 44px;
  margin: -22px 0 0 -22px;
  place-items: center;
  border: 2px solid #e2e8f0;
  border-radius: var(--kit-radius-md, 12px);
  background-color: #fff;
  box-shadow: 0 6px 14px -8px #0f172a2e;
}

.orb-skill img {
  width: 32px;
  height: 32px;
  object-fit: contain;
}

/* A skill on a route: lit in its domain's colour. In a lap it starts plain and lights as the line arrives. */
.orb-on {
  border-color: var(--c);
  background-color: var(--soft);
  animation:
    orb-light 0.42s cubic-bezier(0.2, 0.9, 0.3, 1.2) var(--at) both,
    orb-dim 0.8s ease var(--orb-leave) forwards;
  animation-play-state: var(--kit-play, running);
}

/* One soft ring leaves the learner as the first route starts. */
.orb-pulse {
  position: absolute;
  top: calc(var(--orb-cy) - 28px);
  left: calc(var(--orb-cx) - 28px);
  width: 56px;
  height: 56px;
  border: 2px solid #94a3b8;
  border-radius: 999px;
  opacity: 0;
  animation: orb-pulse 1.1s cubic-bezier(0.2, 0.7, 0.3, 1) 0.2s both;
  animation-play-state: var(--kit-play, running);
}

/* Draws nothing: its end is the lap's end. */
.orb-clock {
  position: absolute;
  width: 0;
  height: 0;
  animation: orb-clock var(--orb-lap) linear both;
  animation-play-state: var(--kit-play, running);
}

.orb-learner {
  position: absolute;
  top: calc(var(--orb-cy) - 28px);
  left: calc(var(--orb-cx) - 28px);
  width: 56px;
  height: 56px;
  overflow: hidden;
  border: 4px solid #fff;
  border-radius: 999px;
  background: #f1f5f9;
  box-shadow:
    0 8px 18px -8px #0f172a4d,
    0 0 0 1px #0f172a1f;
}

.orb-learner img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@keyframes orb-draw {
  from {
    opacity: 0;
  }
}

@keyframes orb-fade {
  to {
    opacity: 0;
  }
}

@keyframes orb-light {
  from {
    border-color: #e2e8f0;
    background-color: #fff;
    transform: scale(1);
  }

  40% {
    transform: scale(1.14);
  }

  to {
    transform: scale(1);
  }
}

@keyframes orb-dim {
  to {
    border-color: #e2e8f0;
    background-color: #fff;
  }
}

@keyframes orb-pulse {
  from {
    opacity: 0.55;
    transform: scale(0.9);
  }

  to {
    opacity: 0;
    transform: scale(2.5);
  }
}

@keyframes orb-clock {
  to {
    opacity: 0.99;
  }
}

/* Still: every route drawn and every skill on one lit, and no lap to count. */
@media (prefers-reduced-motion: reduce) {
  .orb-piece,
  .orb-on,
  .orb-pulse,
  .orb-clock {
    animation: none;
  }
}
</style>
