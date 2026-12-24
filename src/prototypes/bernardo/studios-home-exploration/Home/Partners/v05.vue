<!-- @studio-id cshs7b9faj820zv3 -->
<!-- Three kinds: the section is one cobalt sheet with three white lanes, universities, schools and nonprofits, games industry, each drifting at its own pace beside its still name. -->
<script setup lang="ts">
import Action from '../_kit2/Action.vue'
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import { papers } from '../_kit2/tokens'
import { links } from '../_kit/tokens'
import { kinds, partners, type PartnerKind } from '../_partners/partners'
import Row from '../_partners/r2-v05-Row.vue'

// Each kind at its own pace, so the rows slide against each other like layers. Each row opens a little further in than
// the one above, so the three don't start as one column.
const rows: { kind: PartnerKind; speed: number; inset: number; phoneInset: number }[] = [
  { kind: 'university', speed: 16, inset: 16, phoneInset: 20 },
  { kind: 'school', speed: 12, inset: 40, phoneInset: 44 },
  { kind: 'industry', speed: 20, inset: 64, phoneInset: 68 },
]
</script>

<template>
  <Sheet bleed :ground="papers.cobalt.sheet">
    <div class="pa5-head">
      <Title title="Trusted by universities, schools and studios">
        <Action label="Become a partner" kind="link" size="md" :href="links.partners" class="pa5-action" />
      </Title>
    </div>
    <div class="pa5-rows">
      <Row
        v-for="row in rows"
        :key="row.kind"
        :label="kinds[row.kind].label"
        :partners="partners.filter((partner) => partner.kind === row.kind)"
        :speed="row.speed"
        :inset="row.inset"
        :phone-inset="row.phoneInset"
      />
    </div>
  </Sheet>
</template>

<style scoped>
.pa5-head {
  width: 100%;
  max-width: calc(1216px + var(--kit-gutter) * 2);
  margin-inline: auto;
  padding-inline: var(--kit-gutter);
}

.pa5-head :deep(.k2-title) {
  color: #fff;
}

.pa5-head .pa5-action {
  border-radius: 8px;
  color: #fff;
  font-size: 16px;
  text-decoration-color: #ffffff80;
}

.pa5-head .pa5-action:hover {
  background: transparent;
  text-decoration-color: #fff;
}

.pa5-head .pa5-action:focus-visible {
  outline-color: #fff;
}

.pa5-rows {
  margin-top: 32px;
  border-bottom: 1px solid #ffffff3d;
}

@container kit-section (min-width: 640px) {
  /* The rows start at the content's left edge and run out to the section's right edge. */
  .pa5-rows {
    margin-top: 36px;
    margin-left: max(var(--kit-gutter), calc((100% - 1216px) / 2));
  }
}
</style>
