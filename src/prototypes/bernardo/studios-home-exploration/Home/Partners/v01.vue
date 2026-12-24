<!-- @studio-id fe0wdnr3acwz2wzp -->
<!-- Quiet grid: the 23 partner logos in one color, in calm rows under a centered heading, balanced by eye. -->
<script setup lang="ts">
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import { links } from '../_kit/tokens'
import PartnerLogo from '../_partners/PartnerLogo.vue'
import { mixed } from '../_partners/partners'
</script>

<template>
  <KitSection>
    <SectionHeading
      align="center"
      title="Trusted by universities, schools and studios"
    />
    <ul class="pa1-grid" aria-label="Partners">
      <li v-for="partner in mixed" :key="partner.name" class="pa1-cell">
        <PartnerLogo :partner="partner" />
      </li>
    </ul>
    <SectionActions
      class="pa1-actions"
      align="center"
      :actions="[
        { label: 'Become a partner', kind: 'link', href: links.partners },
      ]"
    />
  </KitSection>
</template>

<style scoped>
.pa1-grid {
  --logo-base: 36px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 4px 8px;
  max-width: 1160px;
  margin: 40px auto 0;
  padding: 0;
  color: var(--ui-text-toned);
  list-style: none;
}

.pa1-cell {
  display: grid;
  width: 104px;
  height: 72px;
  place-items: center;
  padding: 0 6px;
}

/* A wide logo never runs past its cell: the cell's percentage width doesn't reach it as a grid item, so the cap is
   the cell's own room. */
.pa1-cell :deep(.partner-logo) {
  max-width: 92px;
}

.pa1-actions {
  margin-top: 32px;
}

@container kit-section (min-width: 640px) {
  .pa1-grid {
    --logo-base: 44px;
    gap: 8px 12px;
    margin-top: 48px;
  }

  .pa1-cell {
    width: 132px;
    height: 88px;
  }

  .pa1-cell :deep(.partner-logo) {
    max-width: 120px;
  }
}

@container kit-section (min-width: 1024px) {
  .pa1-grid {
    --logo-base: 52px;
    gap: 12px;
    margin-top: 56px;
  }

  .pa1-cell {
    width: 132px;
    height: 100px;
    padding: 0 12px;
  }

  .pa1-cell :deep(.partner-logo) {
    max-width: 108px;
  }
}
</style>
