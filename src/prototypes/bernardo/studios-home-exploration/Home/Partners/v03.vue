<!-- @studio-id vpd0g760zkhgz6m4 -->
<!-- Divided cells: the logos sit in cells drawn by the page's orthogonal lines, grouped by kind (universities, schools and nonprofits, games industry), each group led by a cell in its own soft color. -->
<script setup lang="ts">
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import { heroChoices, links } from '../_kit/tokens'
import Cells from '../_partners/Cells.vue'
import PartnerLogo from '../_partners/PartnerLogo.vue'
import { kinds, partners, type PartnerKind } from '../_partners/partners'

// Each kind borrows the colour of the hero choice it is closest to: universities teach, schools and nonprofits
// bring learners, studios make games to play.
const look: Record<PartnerKind, { icon: string; tone: (typeof heroChoices)[number] }> = {
  university: { icon: 'i-lucide-landmark', tone: heroChoices[1]! },
  school: { icon: 'i-lucide-school', tone: heroChoices[0]! },
  industry: { icon: 'i-lucide-gamepad-2', tone: heroChoices[2]! },
}

const groups = (Object.keys(kinds) as PartnerKind[]).map((kind) => ({
  kind,
  ...kinds[kind],
  ...look[kind],
  partners: partners.filter((partner) => partner.kind === kind),
}))
</script>

<template>
  <KitSection>
    <div class="pa3-head">
      <SectionHeading title="Trusted by universities, schools and studios" />
      <SectionActions
        :actions="[
          { label: 'Become a partner', kind: 'secondary', href: links.partners },
        ]"
        size="md"
      />
    </div>
    <div class="pa3-board">
      <section
        v-for="group in groups"
        :key="group.kind"
        class="pa3-group"
        :aria-labelledby="`pa3-${group.kind}`"
        :style="{
          '--tone': group.tone.accent,
          '--tone-ink': group.tone.ink,
          '--tone-soft': group.tone.soft,
        }"
      >
        <div class="pa3-label">
          <span class="pa3-icon"><UIcon :name="group.icon" /></span>
          <h3 :id="`pa3-${group.kind}`" class="pa3-kind">{{ group.label }}</h3>
          <p class="pa3-count">{{ group.partners.length }} partners</p>
        </div>
        <Cells :count="group.partners.length" class="pa3-cells">
          <li v-for="partner in group.partners" :key="partner.name" class="pa3-cell">
            <PartnerLogo :partner="partner" />
          </li>
        </Cells>
      </section>
    </div>
  </KitSection>
</template>

<style scoped>
.pa3-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px 32px;
}

.pa3-board {
  display: grid;
  gap: 1px;
  margin-top: 36px;
  overflow: hidden;
  border: 1px solid var(--kit-line-strong);
  border-radius: var(--kit-radius-lg);
  background: var(--kit-line-strong);
}

.pa3-group {
  display: grid;
  gap: 1px;
  grid-template-columns: minmax(0, 1fr);
}

.pa3-label {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 2px 12px;
  padding: 16px;
  background: var(--tone-soft);
}

.pa3-icon {
  display: grid;
  width: 36px;
  height: 36px;
  grid-row: span 2;
  place-items: center;
  border-radius: var(--kit-radius-sm);
  background: var(--tone);
  color: #fff;
  font-size: 20px;
}

.pa3-kind {
  margin: 0;
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: 17px;
  font-weight: 700;
  line-height: 22px;
}

.pa3-count {
  margin: 0;
  color: var(--tone-ink);
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}

.pa3-cells {
  --pc-columns: 2;
}

.pa3-cell {
  --logo-base: 34px;
  display: grid;
  min-height: 88px;
  place-items: center;
  padding: 0 14px;
  background: #fff;
  color: var(--ui-text-toned);
  transition:
    color 0.2s ease-out,
    background-color 0.2s ease-out;
}

.pa3-cell:hover {
  background: color-mix(in srgb, var(--tone-soft) 60%, #fff);
  color: var(--tone-ink);
}

@container kit-section (min-width: 640px) {
  .pa3-board {
    margin-top: 44px;
  }

  .pa3-cells {
    --pc-columns: 4;
  }

  .pa3-cell {
    --logo-base: 42px;
    min-height: 104px;
  }
}

/* Wide: each group's colour cell stands to the left of its logos, as tall as they are. */
@container kit-section (min-width: 1024px) {
  .pa3-board {
    margin-top: 52px;
  }

  .pa3-group {
    grid-template-columns: 232px minmax(0, 1fr);
  }

  .pa3-label {
    grid-template-columns: 1fr;
    align-content: start;
    gap: 4px;
    padding: 20px;
  }

  .pa3-icon {
    grid-row: auto;
    margin-bottom: 12px;
  }

  .pa3-cells {
    --pc-columns: 5;
  }

  .pa3-cell {
    --logo-base: 48px;
    min-height: 120px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pa3-cell {
    transition: none;
  }
}
</style>
