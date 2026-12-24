<script setup lang="ts">
import publishing from './art/publishing.webp'

// Responsible use of AI as two pieces of interface, and nothing more: a piece of work marked AI-assisted, and a
// lesson step that asks what a line means before the fix. With `play`, the mark stamps on and the question rises.
withDefaults(defineProps<{ play?: boolean }>(), { play: false })
</script>

<template>
  <div class="nb-ai" :class="{ 'nb-ai-play': play }">
    <div class="nb-ai-work">
      <img class="nb-ai-thumb" :src="publishing" alt="" width="56" height="56" />
      <div class="nb-ai-meta">
        <p class="nb-ai-name">Launch poster</p>
        <p class="nb-ai-sub">Publishing &amp; Distribution</p>
      </div>
      <span class="nb-ai-mark"><UIcon name="i-lucide-sparkles" class="size-3.5" aria-hidden="true" />AI-assisted</span>
    </div>

    <div class="nb-ai-step">
      <p class="nb-ai-label"><UIcon name="i-lucide-message-circle-question" class="size-4" aria-hidden="true" />Before you fix it</p>
      <p class="nb-ai-question">What does this line do?</p>
      <code class="nb-ai-code">velocity.y += gravity * delta</code>
      <p class="nb-ai-answer">In your own words…</p>
    </div>
  </div>
</template>

<style scoped>
.nb-ai {
  display: grid;
  gap: 12px;
  width: 100%;
  max-width: 380px;
}

.nb-ai-work,
.nb-ai-step {
  border: 1px solid #e2e8f0;
  border-radius: var(--kit-radius-md, 12px);
  background: #fff;
  box-shadow: 0 10px 24px -14px #0f172a40;
}

.nb-ai-work {
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  padding: 10px 12px 10px 10px;
}

.nb-ai-thumb {
  width: 56px;
  height: 56px;
  border-radius: var(--kit-radius-sm, 6px);
  background: #f0fdf4;
  object-fit: contain;
}

.nb-ai-meta {
  min-width: 0;
}

.nb-ai-name {
  margin: 0;
  color: var(--ui-text-highlighted);
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}

.nb-ai-sub {
  margin: 0;
  overflow: hidden;
  color: var(--ui-text-muted);
  font-size: 13px;
  line-height: 18px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.nb-ai-mark {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border: 1px solid #86efac;
  border-radius: 999px;
  background: #f0fdf4;
  color: #15803d;
  font-size: 12px;
  font-weight: 600;
  line-height: 18px;
  white-space: nowrap;
}

.nb-ai-step {
  display: grid;
  gap: 6px;
  padding: 14px;
}

.nb-ai-label {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0;
  color: #15803d;
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
}

.nb-ai-question {
  margin: 0;
  color: var(--ui-text-highlighted);
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
}

.nb-ai-code {
  display: block;
  padding: 8px 10px;
  border-radius: var(--kit-radius-sm, 6px);
  background: #0f172a;
  color: #e2e8f0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 20px;
  white-space: nowrap;
  overflow: hidden;
}

.nb-ai-answer {
  margin: 4px 0 0;
  padding: 8px 10px;
  border: 1px dashed #cbd5e1;
  border-radius: var(--kit-radius-sm, 6px);
  color: var(--ui-text-muted);
  font-size: 13px;
  line-height: 18px;
}

.nb-ai-play .nb-ai-mark {
  animation: nb-ai-stamp 0.5s 0.5s cubic-bezier(0.2, 0.9, 0.3, 1.3) both;
  animation-play-state: var(--kit-play, running);
}

.nb-ai-play .nb-ai-step {
  animation: nb-ai-rise 0.6s 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-play-state: var(--kit-play, running);
}

@keyframes nb-ai-stamp {
  from {
    opacity: 0;
    transform: scale(1.6) rotate(-8deg);
  }
}

@keyframes nb-ai-rise {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .nb-ai-play .nb-ai-mark,
  .nb-ai-play .nb-ai-step {
    animation: none;
  }
}
</style>
