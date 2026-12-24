<!-- @studio-id edh4ces4jbgxqj8a -->
<!-- The page folds itself: one square of paper on the right folds, corner by corner, into an origami skill, holds, opens and folds the next; Start Today brings the next fold at once. -->
<script setup lang="ts">
import { ref } from 'vue'
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Action from '../_kit2/Action.vue'
import FoldingSheet from '../_closing-cta/r2-FoldingSheet.vue'
import { contactUrl } from '../_closing-cta/content'

// Pointing at or focusing Start Today asks the sheet for its next fold.
const hurry = ref(false)
</script>

<template>
  <Sheet>
    <div class="cc4-grid">
      <Title
        class="cc4-words"
        title="Join a community and build stories"
        size="display"
        lede="Free for learners and educators in Endless Access programs."
      />
      <FoldingSheet class="cc4-art" :hurry="hurry" />
      <div class="cc4-actions">
        <span
          class="cc4-start"
          @pointerenter="hurry = true"
          @pointerleave="hurry = false"
          @focusin="hurry = true"
          @focusout="hurry = false"
        >
          <Action label="Start Today" />
        </span>
        <Action label="Talk to Us" kind="ghost" :href="contactUrl" />
      </div>
    </div>
  </Sheet>
</template>

<style scoped>
.cc4-grid {
  display: grid;
  grid-template-areas:
    'words'
    'art'
    'actions';
  gap: 32px;
}

.cc4-words {
  grid-area: words;
}

/* On a phone the piece fills the column and the decision follows it closely. */
.cc4-art {
  grid-area: art;
  margin-bottom: -8px;
}

.cc4-actions {
  display: grid;
  grid-area: actions;
  gap: 8px;
}

.cc4-start,
.cc4-start :deep(.k2-action) {
  display: grid;
}

/* The page's 8px corner, on both actions. */
.cc4-actions :deep(.k2-action) {
  border-radius: 8px;
}

@container kit-section (min-width: 640px) {
  .cc4-actions {
    display: flex;
    align-items: center;
    gap: 12px;
  }
}

@container kit-section (min-width: 1024px) {
  .cc4-grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-areas:
      'words art'
      'actions art';
    grid-template-rows: auto auto;
    align-content: center;
    column-gap: 48px;
    row-gap: 40px;
  }

  .cc4-words {
    align-self: end;
  }

  /* Two even lines, broken after "community". */
  .cc4-words :deep(.k2-title) {
    max-width: 600px;
    font-size: clamp(52px, 5.6cqw, 68px);
    line-height: 0.98;
  }

  .cc4-actions {
    align-self: start;
  }

  /* The piece sits in the middle of its half, nudged up a little so it reads centred above its own shadow. */
  .cc4-art {
    align-self: center;
    justify-self: center;
    margin-top: -16px;
  }
}
</style>
