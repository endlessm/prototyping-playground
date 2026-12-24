<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ cue: number; beat: number }>()
const traces = computed(() =>
  Array.from({ length: 12 }, (_, r) => {
    const curve = Array.from({ length: 121 }, (_, i) => {
      const x = i / 120
      const t = 6 * x + props.cue * 1.24
      const amp = (1 - Math.abs(2 * x - 1)) ** 0.6
      const y =
        116 +
        (r - 5) * 11 +
        amp *
          (46 * Math.sin(4 * t + r * 0.09) +
            25 * Math.cos(7 * t + r * 0.28) +
            9 * Math.cos(14 * t + r * 0.18))
      return i * 4 + ',' + y.toFixed(1)
    })
    return 'M' + curve.join(' L')
  }),
)
</script>
<template>
  <svg
    viewBox="0 0 480 248"
    preserveAspectRatio="none"
    fill="none"
    aria-hidden="true"
  >
    <g stroke="#c7cdff" opacity=".4" stroke-width="1">
      <path v-for="i in 13" :key="i" :d="'M' + (i - 1) * 40 + ' 0v248'" />
      <path v-for="i in 7" :key="i" :d="'M0 ' + (i - 1) * 41.33 + 'h480'" />
    </g>
    <g :key="cue" class="wave">
      <path
        v-for="(line, i) of traces"
        :key="line"
        :d="line"
        :stroke="i < 6 ? '#fdbafb' : '#fff4cc'"
        :opacity="0.38 + i * 0.05"
        stroke-width="2.5"
      />
      <g
        v-for="(x, i) of [85, 240, 395]"
        :key="i"
        :transform="'translate(' + x + ' ' + (i === 1 ? 130 : 75) + ')'"
      >
        <path
          d="M0-26C0-6 3-3 20 0C3 3 0 6 0 26C0 6-3 3-20 0C-3-3 0-6 0-26"
          fill="#fff8c4"
          :class="{ lit: i === beat }"
        />
      </g>
    </g>
  </svg>
</template>
<style scoped>
svg {
  width: 100%;
  height: 100%;
}
.lit {
  transform: scale(1.85);
  fill: white;
}
@media (prefers-reduced-motion: no-preference) {
  .wave {
    animation: wave 0.2s var(--ease-out);
  }
  .wave path {
    transition: transform 0.1s var(--ease-out);
  }
  @keyframes wave {
    from {
      opacity: 0.25;
      transform: translateY(4px);
    }
  }
}
</style>
