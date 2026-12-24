<!-- @studio-id jwwhb7xzj69dm5t8 -->
<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import { layouts } from './_desktop-layouts/layouts'
</script>

<template>
  <main class="compare">
    <p class="text-sm font-medium text-muted">
      Studio App Sharing · Desktop workspace study
    </p>
    <h1 class="font-heading text-4xl font-semibold text-highlighted">
      Five ways to keep chat in sight
    </h1>
    <p class="text-muted">
      Same Windows shell, Views on the left, canvas in the middle and Claude on
      the right. Only the home for Comments and Alternatives changes.
    </p>
    <div class="options">
      <UCard v-for="(item, n) in layouts" :key="item.id">
        <div class="space-y-3">
          <UBadge
            color="neutral"
            variant="soft"
            :label="'0' + (n + 1)"
            :icon="item.icon"
          />
          <h2 class="font-heading text-xl font-semibold text-highlighted">
            {{ item.title }}
          </h2>
          <p class="text-sm">{{ item.summary }}</p>
          <p class="text-sm text-muted">{{ item.tradeoff }}</p>
          <PrototypeLink
            :to="'Five workspace layouts/' + item.file"
            class="inline-flex items-center gap-1 font-semibold text-secondary"
            >Open {{ item.title }} <UIcon name="i-lucide-arrow-right"
          /></PrototypeLink>
        </div>
      </UCard>
    </div>
    <p class="text-sm text-muted">
      Try selecting a view, opening a comment, and previewing an alternative
      without losing your place in the conversation. The sample chat and review
      data stay local to each preview.
    </p>
    <PrototypeLink
      to="Hi-Fi/1 Working"
      class="text-sm font-semibold text-secondary"
      >Open the original Hi-Fi baseline</PrototypeLink
    >
  </main>
</template>

<style scoped>
.compare {
  width: min(100%, 1070px);
  margin: auto;
  padding: clamp(24px, 5vw, 70px);
  display: grid;
  gap: 18px;
}
.options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 235px), 1fr));
  gap: 12px;
}
</style>
