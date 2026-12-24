<!-- @studio-id ttw2nfnjv4m1r6se -->
<!-- A bento that answers back: the cell under the pointer, the keyboard's focus or a tap grows and plays a short demonstration of its interface, while the others make room. -->
<script setup lang="ts">
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import GrowBento from '../_next-build/GrowBento.vue'
</script>

<template>
  <KitSection lines glow="right" :tints="['#ad46ff', '#ff6900']" :strength="0.35">
    <div class="nb3-top">
      <SectionHeading
        title="Your next build starts here"
        lede="Skills, tools and people to take you from a first idea to a game others play."
      />
      <SectionActions class="nb3-actions" />
    </div>
    <GrowBento class="nb3-board" />
  </KitSection>
</template>

<style scoped>
.nb3-top {
  display: grid;
  gap: 24px;
}

.nb3-board {
  margin-top: 40px;
}

@container kit-section (min-width: 1024px) {
  .nb3-top {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
    gap: 32px;
  }

  .nb3-board {
    margin-top: 52px;
  }
}

/* The kit's account button is 36px tall; on a phone it gets a full touch target. */
@container kit-section (max-width: 639px) {
  .nb3-actions :deep(button) {
    min-height: 44px;
  }
}
</style>
