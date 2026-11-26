---
title: Right slide modal
description: A white panel that slides in from the right over a dimmed page, with a round close button outside its edge, holding a leader's create or edit form.
source: The app's own components/Task/RightSlideModal.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Task/RightSlideModal.vue
---

## When to use

Leader screens put their create and edit forms in it: cohorts (`Cohort/Leader/CreateEditCohortRightSlide.vue`), enrollment codes (`EnrollmentCode/Leader/CreateEditEnrollmentCodeRightSlide.vue`), FAQs (`FAQ/Leader/CreateEditFAQModal.vue`), game categories (`GameCategory/leader/CreateEditCategoryModal.vue`) and tasks. It draws only the panel; the form, its padding and its buttons come from the default slot.

For a new side panel, use Nuxt UI's `USlideover` instead.

## How it behaves

- `open` slides it in and out; the close buttons and a click on the dimmed page emit `close`, and the screen sets `open` to false. `after:leave` fires once it has slid out.
- `width` defaults to `860px`. Below tablet width the panel fills the screen and the close button moves inside it.
- While it's mounted the page behind it doesn't scroll, so screens also mount it with `v-if`.

## In Vue screens

```vue
<script setup lang="ts">
import RightSlideModal from '~/components/Task/RightSlideModal.vue'

const editing = ref(false)
</script>

<template>
  <RightSlideModal v-if="editing" id="create-cohort" :open="editing" @close="editing = false">
    <div class="p-10">
      <h4 class="font-semibold text-2xl text-black-title2">Create Cohort</h4>
      <!-- the form -->
    </div>
  </RightSlideModal>
</template>
```
