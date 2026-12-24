<!-- @studio-id nnbk5e1mv75sdy3e -->
<!-- Everyone's piece: the 13 origami skills stand together as one still life, like a class photo, on the white page, rising to the rocket; pointing at one lifts it and names it, and Start Today makes the rocket rise. -->
<script setup lang="ts">
import { ref } from 'vue'
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Action from '../_kit2/Action.vue'
import ClassPhoto from '../_closing-cta/r2-ClassPhoto.vue'
import { contactUrl } from '../_closing-cta/content'

// Pointing at or focusing Start Today: the rocket, who can't stand still, rises a little.
const lift = ref(false)
</script>

<template>
  <Sheet>
    <div class="cc6-grid">
      <Title
        class="cc6-words"
        title="Join a community and build stories"
        :lede="'Free for learners and educators in Endless\u00a0Access programs.'"
      />
      <ClassPhoto class="cc6-art" :lift="lift" />
      <div class="cc6-actions">
        <span
          class="cc6-start"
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
.cc6-grid {
  display: grid;
  grid-template-areas:
    'words'
    'art'
    'actions';
  gap: 28px;
}

.cc6-words {
  grid-area: words;
}

.cc6-words :deep(.k2-lede) {
  max-width: 480px;
  font-size: 16px;
  line-height: 24px;
}

.cc6-art {
  grid-area: art;
}

.cc6-actions {
  display: grid;
  grid-area: actions;
  gap: 8px;
}

.cc6-actions :deep(.k2-action) {
  border-radius: 8px;
}

.cc6-start,
.cc6-start :deep(.k2-action) {
  display: grid;
}

@container kit-section (min-width: 640px) {
  .cc6-actions {
    display: flex;
    align-items: center;
    gap: 12px;
  }
}

@container kit-section (min-width: 1024px) {
  .cc6-grid {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    grid-template-areas:
      'words art'
      'actions art';
    grid-template-rows: auto auto;
    column-gap: 56px;
    row-gap: 40px;
  }

  .cc6-words {
    align-self: end;
  }

  /* Two lines, broken after "community". */
  .cc6-words :deep(.k2-title) {
    max-width: 530px;
    line-height: 0.98;
  }

  .cc6-actions {
    align-self: start;
  }

  .cc6-art {
    align-self: center;
  }
}
</style>
