<script setup lang="ts">
import type { Faq } from './answers'

// One answer's sentences. Labelled parts (the price's Free and Paid) each get their own line and tag, so what is
// free and what is paid never run together.
defineProps<{ faq: Faq }>()
</script>

<template>
  <div class="fa-answer">
    <p v-for="part in faq.answer" :key="part.text" class="fa-part" :class="{ 'fa-split': part.label }">
      <span v-if="part.label" class="fa-tag" :class="`fa-tag-${part.label.toLowerCase()}`"
        >{{ part.label }}<span class="sr-only">: </span></span
      >
      <span>{{ part.text }}</span>
    </p>
  </div>
</template>

<style scoped>
.fa-answer {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.fa-part {
  margin: 0;
}

.fa-split {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.fa-tag {
  flex: none;
  min-width: 46px;
  margin-top: 1px;
  padding: 1px 8px;
  border-radius: var(--kit-radius-sm, 6px);
  font-size: 12px;
  font-weight: 700;
  line-height: 20px;
  text-align: center;
}

.fa-tag-free {
  background: #dcfce7;
  color: #166534;
}

.fa-tag-paid {
  background: #f1f1f1;
  color: #3f3f46;
}
</style>
