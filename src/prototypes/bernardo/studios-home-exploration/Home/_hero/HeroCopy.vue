<script setup lang="ts">
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import type { ChoiceCopy } from './choices'
import { whoLine } from './choices'

// The hero's words for one choice: the page's only h1 with its highlighted second line, one line under it, the
// actions and a short line of facts. Give it a new :key when the choice changes and its lines rise in again.
withDefaults(defineProps<{ copy: ChoiceCopy; align?: 'center' | 'start'; size?: 'lg' | 'xl' }>(), {
  align: 'center',
  size: 'xl',
})
</script>

<template>
  <div class="hcp-copy" :class="`hcp-${align}`">
    <SectionHeading
      :level="1"
      :size="size"
      :align="align"
      :title="copy.title"
      :highlight="copy.highlight"
      break-highlight
      :lede="copy.line"
    />
    <SectionActions class="hcp-actions" :actions="copy.actions" :align="align" size="xl" />
    <p class="hcp-meta">{{ copy.meta }}</p>
    <p class="hcp-who">{{ whoLine }}</p>
  </div>
</template>

<style scoped>
.hcp-copy {
  display: flex;
  flex-direction: column;
}

.hcp-center {
  align-items: center;
  text-align: center;
}

.hcp-copy > * {
  animation: hcp-rise 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.hcp-copy > :nth-child(2) {
  animation-delay: 70ms;
}

.hcp-copy > :nth-child(3) {
  animation-delay: 140ms;
}

.hcp-actions {
  margin-top: 28px;
}

.hcp-center .hcp-actions {
  width: 100%;
}

.hcp-meta {
  margin: 14px 0 0;
  color: var(--ui-text-muted);
  font-size: 13px;
  line-height: 20px;
}

/* Who runs the Workshop and who the free account is for: one quiet line under the facts. */
.hcp-who {
  max-width: 440px;
  margin: 4px 0 0;
  color: var(--ui-text-muted);
  font-size: 13px;
  line-height: 20px;
  text-wrap: pretty;
}

@keyframes hcp-rise {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hcp-copy > * {
    animation: none;
  }
}
</style>
