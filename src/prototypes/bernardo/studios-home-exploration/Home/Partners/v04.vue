<!-- @studio-id 3mkpskg3cd0wzwg5 -->
<!-- The ruler: one calm lane of all 23 logos passes a reading point; the partner at the centre is ink, larger and named under a tangerine pointer, its neighbours stay grey. -->
<script setup lang="ts">
import Action from '../_kit2/Action.vue'
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import { links } from '../_kit/tokens'
import Ruler from '../_partners/r2-v04-Ruler.vue'
</script>

<template>
  <Sheet space="tight" bleed>
    <div class="pa4-head">
      <Title title="Trusted by universities, schools and studios" size="md" />
      <Action label="Become a partner" kind="link" size="md" :href="links.partners" class="pa4-action" />
    </div>
    <Ruler />
  </Sheet>
</template>

<style scoped>
.pa4-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 8px 32px;
  width: 100%;
  max-width: calc(1216px + var(--kit-gutter) * 2);
  margin-inline: auto;
  padding-inline: var(--kit-gutter);
}

.pa4-action {
  border-radius: 8px;
}

@container kit-section (min-width: 1024px) {
  .pa4-head :deep(.k2-title) {
    max-width: none;
  }
}
</style>
