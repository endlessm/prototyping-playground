<!-- @studio-id kzmza1x9qgqgadpq -->
<!-- Two lanes: the logos ride two slow lanes in opposite directions over the page's lines and soft color. They pause on hover, with the button and off screen; with reduced motion they sit still in rows. -->
<script setup lang="ts">
import { ref } from 'vue'
import KitContainer from '../_kit/KitContainer.vue'
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import { heroChoices, links } from '../_kit/tokens'
import Lanes from '../_partners/Lanes.vue'
import PartnerLogo from '../_partners/PartnerLogo.vue'
import { mixed } from '../_partners/partners'

const lanes = [mixed.slice(0, 12), mixed.slice(12)]
const paused = ref(false)
const tints = [heroChoices[1]!.accent, heroChoices[0]!.accent]
</script>

<template>
  <KitSection bleed lines glow="sides" :tints="tints" :strength="0.32">
    <KitContainer class="pa2-head">
      <SectionHeading title="Trusted by universities, schools and studios" />
      <SectionActions
        :actions="[
          { label: 'Become a partner', kind: 'secondary', href: links.partners },
        ]"
        size="md"
      />
    </KitContainer>
    <Lanes v-model:paused="paused" :lanes="lanes" class="pa2-lanes">
      <template #logo="{ partner, decorative }">
        <span class="pa2-chip">
          <PartnerLogo :partner="partner" :decorative="decorative" />
        </span>
      </template>
    </Lanes>
  </KitSection>
</template>

<style scoped>
.pa2-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px 32px;
}

.pa2-lanes {
  margin-top: 36px;
}

.pa2-chip {
  --logo-base: 36px;
  display: grid;
  width: 136px;
  height: 72px;
  place-items: center;
  padding: 0 16px;
  border: 1px solid #0f172a0d;
  border-radius: var(--kit-radius-md);
  background: #fff;
  box-shadow:
    0 1px 2px #0f172a0a,
    0 8px 24px -12px #0f172a1f;
  color: var(--ui-text-toned);
}

/* Still rows on a phone: two columns that fill the column, so the tiles line up with the heading. */
@container kit-section (max-width: 639px) {
  .pa2-lanes :deep(.pl-wrap) {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .pa2-lanes :deep(.pl-wrap) .pa2-chip {
    width: 100%;
  }
}

@container kit-section (min-width: 640px) {
  .pa2-lanes {
    margin-top: 44px;
  }

  .pa2-chip {
    --logo-base: 44px;
    width: 168px;
    height: 88px;
  }
}

@container kit-section (min-width: 1024px) {
  .pa2-lanes {
    margin-top: 52px;
  }

  .pa2-chip {
    --logo-base: 50px;
    width: 192px;
    height: 100px;
  }
}
</style>
