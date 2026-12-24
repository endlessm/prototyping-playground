<script setup lang="ts">
import type { R2Faq } from './r2-answers'

// One answer of the FAQ's second look, as plain text: a bold lead, short paragraphs, the ages as a small table and a
// link at the end. Each version sets its size and colour from outside through `--r2a-*`.
defineProps<{ faq: R2Faq }>()
</script>

<template>
  <div class="r2a">
    <template v-for="(part, index) in faq.answer" :key="index">
      <p v-if="part.text || part.lead" class="r2a-p">
        <strong v-if="part.lead" class="r2a-lead">{{ part.lead }}</strong>
        {{ part.text }}
      </p>
      <dl v-else-if="part.ages" class="r2a-ages">
        <div v-for="row in part.ages" :key="row.age" class="r2a-age-row">
          <dt class="r2a-age">{{ row.age }}</dt>
          <dd class="r2a-what">{{ row.what }}</dd>
        </div>
      </dl>
      <a v-else-if="part.link" :href="part.link.href" target="_blank" rel="noopener" class="r2a-link">
        {{ part.link.label }}
        <UIcon name="i-lucide-arrow-up-right" class="r2a-arrow" aria-hidden="true" />
      </a>
    </template>
  </div>
</template>

<style scoped>
.r2a {
  display: grid;
  justify-items: start;
  gap: var(--r2a-gap, 10px);
  max-width: var(--r2a-measure, 36em);
  color: var(--r2a-text, #434754);
  font-size: var(--r2a-size, 17px);
  line-height: 1.5;
  text-wrap: pretty;
}

/* The system's own text styles size bare paragraphs; an answer takes its size from the version. */
.r2a-p,
.r2a-ages,
.r2a-age,
.r2a-what,
.r2a-link {
  font-size: inherit;
  line-height: inherit;
}

.r2a-p {
  margin: 0;
}

.r2a-lead {
  color: var(--r2a-strong, #17181c);
  font-weight: 650;
}

.r2a-ages {
  display: grid;
  gap: 4px;
  margin: 0;
}

.r2a-age-row {
  display: grid;
  grid-template-columns: 3em minmax(0, 1fr);
  align-items: baseline;
}

.r2a-age {
  color: var(--r2a-strong, #17181c);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.r2a-what {
  margin: 0;
}

.r2a-link {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  gap: 6px;
  color: var(--r2a-strong, #17181c);
  font-weight: 650;
  text-decoration: underline;
  text-decoration-color: color-mix(in srgb, currentColor 35%, transparent);
  text-decoration-thickness: 1px;
  text-underline-offset: 5px;
  transition: text-decoration-color 0.2s ease-out;
}

.r2a-link:hover {
  text-decoration-color: currentColor;
}

.r2a-link:focus-visible {
  border-radius: 4px;
  outline: 2px solid var(--r2a-strong, #17181c);
  outline-offset: 2px;
}

.r2a-arrow {
  width: 16px;
  height: 16px;
}
</style>
