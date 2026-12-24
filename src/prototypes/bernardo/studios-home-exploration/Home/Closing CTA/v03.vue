<!-- @studio-id c8pdmgy5jeny82y3 -->
<!-- The book: the 13 origami skills float around a closed book that opens on hover, and the pieces gather onto its pages. -->
<script setup lang="ts">
import { ref } from 'vue'
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import { domains, heroChoices } from '../_kit/tokens'
import OrigamiBook from '../_closing-cta/OrigamiBook.vue'
import { actions, highlight, title } from '../_closing-cta/content'

// Pointing at or focusing Start Today opens the book too.
const invite = ref(false)
const isStart = (event: Event) => (event.target as HTMLElement | null)?.closest?.('.kit-action-primary') != null
const onOver = (event: Event) => (invite.value = isStart(event))
const onOut = () => (invite.value = false)
const onFocusIn = (event: FocusEvent) =>
  (invite.value = isStart(event) && (event.target as HTMLElement).matches(':focus-visible'))
</script>

<template>
  <KitSection lines glow="right" :tints="[domains.art.color, heroChoices[0]!.accent]" :strength="0.4">
    <div class="cc3-grid">
      <div class="cc3-words">
        <SectionHeading
          :title="title"
          :highlight="highlight"
          size="xl"
          lede="Thirteen skills, from pixel art to playtesting, come together in the story you make."
        />
        <div
          class="cc3-actions"
          @mouseover="onOver"
          @mouseleave="onOut"
          @focusin="onFocusIn"
          @focusout="onOut"
        >
          <SectionActions :actions="actions" size="xl" />
        </div>
        <p class="cc3-note">Free for learners and educators in Endless Access programs</p>
      </div>
      <OrigamiBook class="cc3-book" :invite="invite" />
    </div>
  </KitSection>
</template>

<style scoped>
.cc3-grid {
  display: grid;
  gap: 40px;
  align-items: center;
}

.cc3-words {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 28px;
}

.cc3-note {
  margin: -12px 0 0;
  color: var(--kit-muted);
  font-size: 14px;
  line-height: 20px;
}

.cc3-book {
  justify-self: center;
  max-width: 640px;
}

@container kit-section (max-width: 639px) {
  .cc3-actions {
    align-self: stretch;
  }

}

@container kit-section (min-width: 1024px) {
  .cc3-grid {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: 48px;
  }
}
</style>
