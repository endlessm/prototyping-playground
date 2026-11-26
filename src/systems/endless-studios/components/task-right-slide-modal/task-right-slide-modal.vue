<!--
  The right slide modal: the app's own components/Task/RightSlideModal.vue, copied unchanged. Leader screens open it
  with `open` and fill its default slot with a create or edit form, so rendered bare it is closed and empty. This file
  opens it, draws a sample form in the slot (creating a cohort, as `Cohort/Leader/CreateEditCohortRightSlide.vue`
  does) and holds it in a box of its own.
-->
<script setup lang="ts">
import { ref, watch } from 'vue';
import RightSlideModal from '~/components/Task/RightSlideModal.vue';

const props = withDefaults(
  defineProps<{
    /** The panel's element id. */
    id?: string;
    /** Slides the panel in. Closing it here slides it out; the dial opens it again. */
    open?: boolean;
    /** The panel's width as CSS. The app's default is `860px`; below tablet width it fills the screen. */
    width?: string;
    /** The sample form's heading. */
    title?: string;
    /** The sample cohort name in the form. */
    cohortName?: string;
  }>(),
  {
    id: 'create-cohort',
    open: true,
    width: '560px',
    title: 'Create Cohort',
    cohortName: 'Game Making 101 – Spring Cohort',
  },
);

const isOpen = ref(props.open);
watch(
  () => props.open,
  (open) => (isOpen.value = open),
);

const name = ref(props.cohortName);
watch(
  () => props.cohortName,
  (value) => (name.value = value),
);
const institution = ref('Lincoln High School');
const institutions = ['Lincoln High School', 'Riverside Community College', 'Endless Foundation'];
</script>

<template>
  <!-- The panel is fixed to the window; the transform makes this box its window, so the stage shows it in place. -->
  <div class="right-slide-modal-stage">
    <RightSlideModal :id="id" :open="isOpen" :width="width" @close="isOpen = false">
      <div class="p-10">
        <h4 class="font-semibold text-2xl text-black-title2">{{ title }}</h4>
        <div class="mt-6 flex flex-col gap-6">
          <UFormField label="Cohort name" required>
            <UInput v-model="name" placeholder="Cohort name" class="w-full" />
          </UFormField>
          <UFormField label="Institution">
            <USelect v-model="institution" :items="institutions" class="w-full" />
          </UFormField>
          <div class="ml-auto w-fit flex items-center gap-2">
            <button type="button" class="py-3.25 px-6 tailwind-btn tailwind-btn-transparent" @click="isOpen = false">
              Cancel
            </button>
            <button type="button" class="py-3.25 px-6 tailwind-btn tailwind-btn-orange" @click="isOpen = false">
              {{ title }}
            </button>
          </div>
        </div>
      </div>
    </RightSlideModal>
  </div>
</template>

<!-- A style block, since the system's Tailwind scans the copied app, not this folder. -->
<style scoped>
.right-slide-modal-stage {
  position: relative;
  width: 100%;
  height: 30rem;
  transform: translateZ(0);
  overflow: hidden;
}
</style>
