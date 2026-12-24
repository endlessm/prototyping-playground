<!-- @studio-id t99137bbeshrbj86 -->
<!-- The pop-up: an open white card on a blue page, from which a small cut-paper world stands up, two hills, a house, a tree, the sun and a rocket, and turns in depth with the pointer; Start Today lifts the rocket. -->
<script setup lang="ts">
import { ref } from 'vue'
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Action from '../_kit2/Action.vue'
import PopUp from '../_closing-cta/r2-PopUp.vue'
import { contactUrl } from '../_closing-cta/content'
import { papers } from '../_kit2/tokens'

// Pointing at or focusing Start Today lifts the rocket off its pad.
const lift = ref(false)
</script>

<template>
  <Sheet :ground="papers.cobalt.fold">
    <div class="cc5-grid">
      <Title
        class="cc5-words"
        title="Join a community and build stories"
        :lede="'Free for learners and educators in Endless\u00a0Access programs.'"
      />
      <PopUp class="cc5-art" :lift="lift" />
      <div class="cc5-actions">
        <span
          class="cc5-start"
          @pointerenter="lift = true"
          @pointerleave="lift = false"
          @focusin="lift = true"
          @focusout="lift = false"
        >
          <Action label="Start Today" />
        </span>
        <Action label="Talk to Us" kind="ghost" :href="contactUrl" />
      </div>
    </div>
  </Sheet>
</template>

<style scoped>
.cc5-grid {
  display: grid;
  grid-template-areas:
    'words'
    'art'
    'actions';
  gap: 24px;
}

.cc5-words {
  grid-area: words;
}

/* The one line under the title stays quiet: it supports the invitation, it isn't a second one. */
.cc5-words :deep(.k2-lede) {
  max-width: 480px;
  font-size: 16px;
  line-height: 24px;
}

.cc5-art {
  grid-area: art;
  justify-self: center;
  /* On a phone the floor page reaches below the card's box: room for it before the actions. */
  margin-bottom: 28px;
}

.cc5-actions {
  display: grid;
  grid-area: actions;
  gap: 8px;
}

.cc5-start,
.cc5-start :deep(.k2-action) {
  display: grid;
}

.cc5-actions :deep(.k2-action) {
  border-radius: 8px;
}

@container kit-section (min-width: 640px) {
  .cc5-actions {
    display: flex;
    align-items: center;
    gap: 12px;
  }
}

@container kit-section (min-width: 1024px) {
  .cc5-grid {
    grid-template-columns: minmax(0, 5fr) minmax(0, 8fr);
    grid-template-areas:
      'words art'
      'actions art';
    grid-template-rows: auto auto;
    column-gap: 48px;
    row-gap: 40px;
  }

  .cc5-words {
    align-self: end;
  }

  .cc5-actions {
    align-self: start;
  }

  .cc5-art {
    align-self: center;
    justify-self: end;
    /* The floor page reaches below the card's box; this puts the whole object level with the words. */
    margin-top: -48px;
  }
}
</style>
