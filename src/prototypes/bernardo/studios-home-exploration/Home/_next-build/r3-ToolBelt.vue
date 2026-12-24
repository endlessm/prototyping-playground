<script setup lang="ts">
import { tools } from './r3-content'

// The tools as one moving row: two copies side by side, so the loop has no seam. It stops under the pointer, off
// screen and under reduced motion, where one centred copy stays.
</script>

<template>
  <div class="belt">
    <div class="belt-track">
      <ul v-for="copy in 2" :key="copy" class="belt-copy" :aria-label="copy === 1 ? 'Tools' : undefined" :aria-hidden="copy === 2 || undefined">
        <li v-for="tool in tools.belt" :key="tool.id" class="belt-tool">
          <img :src="tool.art" :alt="copy === 1 ? tool.name : ''" width="81" height="81" />
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
/* Room above and below for the tiles' shadows; the row fades at both ends. */
.belt {
  overflow: hidden;
  padding-block: 8px 16px;
  mask-image: linear-gradient(90deg, transparent, #000 28px, #000 calc(100% - 28px), transparent);
}

.belt-track {
  display: flex;
  width: max-content;
  animation: belt-run 20s linear infinite;
  animation-play-state: var(--kit-play, running);
}

.belt:hover .belt-track {
  animation-play-state: paused;
}

.belt-copy {
  display: flex;
  flex: none;
  gap: 12px;
  margin: 0;
  padding: 0 12px 0 0;
  list-style: none;
}

.belt-tool {
  flex: none;
  padding: 6px;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  background: #fff;
  box-shadow: 0 8px 16px -12px #0f172a33;
}

.belt-tool img {
  display: block;
  width: 81px;
  height: 81px;
  border-radius: 9px;
  object-fit: cover;
}

@keyframes belt-run {
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .belt-track {
    width: auto;
    justify-content: center;
    animation: none;
  }

  .belt-copy {
    padding-right: 0;
  }

  .belt-copy[aria-hidden] {
    display: none;
  }
}
</style>
