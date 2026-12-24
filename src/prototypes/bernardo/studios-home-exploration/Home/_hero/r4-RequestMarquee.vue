<script setup lang="ts">
import { kinds, openRequests } from './r4-requests'

// Contribute's moving row (v09): open requests in two lines that run to the hero's edges, one each way. Each line is written twice so it can loop; the second copy is hidden from a screen reader.
const lines = [openRequests.slice(0, 6), openRequests.slice(6)]
</script>

<template>
  <div class="rm" role="group" aria-label="Open requests">
    <div v-for="(line, index) in lines" :key="index" class="rm-line" :class="{ 'rm-back': index === 1 }">
      <ul v-for="copy in 2" :key="copy" class="rm-run" :aria-hidden="copy === 2 ? 'true' : undefined">
        <li v-for="request in line" :key="request.title" class="rm-item">
          <img class="rm-art" :src="request.art" alt="" />
          <span class="rm-words">
            <span class="rm-kind"><UIcon :name="kinds[request.kind].icon" />{{ kinds[request.kind].label }}</span>
            <span class="rm-title">{{ request.title }}</span>
            <span class="rm-game">{{ request.game }}</span>
          </span>
          <UBadge :color="request.kind === 'bounty' ? 'primary' : 'neutral'" variant="subtle" size="sm" :label="request.tag" />
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
/* The rows run past the hero's own padding to its edges, and fade out there. */
.rm {
  display: grid;
  gap: 12px;
  margin-inline: -20px;
  padding-block: 4px;
  overflow: hidden;
  mask-image: linear-gradient(to right, transparent, #000 7%, #000 93%, transparent);
  text-align: start;
}

.rm-line {
  display: flex;
  width: max-content;
  animation: rm-run 64s linear infinite;
}

.rm-back {
  animation-direction: reverse;
}

.rm-run {
  display: flex;
  gap: 12px;
  margin: 0;
  padding: 0 12px 0 0;
  list-style: none;
}

/* Two copies side by side: moving by half the line's width lands on the same picture. */
@keyframes rm-run {
  to {
    transform: translateX(-50%);
  }
}

.rm-item {
  display: flex;
  width: 348px;
  align-items: center;
  gap: 12px;
  padding: 10px 14px 10px 10px;
  border: 1px solid var(--ui-border);
  border-radius: calc(var(--ui-radius) * 2);
  background: var(--ui-bg);
}

.rm-art {
  width: 52px;
  height: 52px;
  flex: none;
  border-radius: var(--ui-radius);
  object-fit: cover;
}

.rm-words {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
}

.rm-kind {
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--ui-primary);
  font-size: 11px;
  font-weight: 600;
  line-height: 14px;
}

.rm-title,
.rm-game {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.rm-title {
  color: var(--ui-text-highlighted);
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}

.rm-game {
  color: var(--ui-text-muted);
  font-size: 12px;
  line-height: 16px;
}

/* Reduced motion: the rows stand still and scroll by hand. */
@media (prefers-reduced-motion: reduce) {
  .rm {
    overflow-x: auto;
    mask-image: none;
  }

  .rm-line {
    animation: none;
  }

  .rm-run[aria-hidden] {
    display: none;
  }
}
</style>
