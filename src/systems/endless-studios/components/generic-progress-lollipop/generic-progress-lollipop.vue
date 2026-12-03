<!--
  The progress lollipop: the app's own components/Generic/ProgressLollipop.vue, copied unchanged. Screens import
  `~/components/Generic/ProgressLollipop.vue`, give it a value and a maximum, and put an icon in its `icon` slot. Bare
  it has no value and no icon, so this file shows a skill's XP towards its next level, with the skill level icon.
-->
<script setup lang="ts">
import ProgressLollipop from '~/components/Generic/ProgressLollipop.vue';
import skillLevelIcon from '~/assets/images/skills/skill-level-icon.svg';

withDefaults(
  defineProps<{
    /** The progress, from 0 to `max`. */
    modelValue?: number;
    /** The value that fills the bar. */
    max?: number;
    /** The tooltip on the icon at the end of the bar. */
    lollipopTitle?: string;
  }>(),
  { modelValue: 60, max: 100, lollipopTitle: '40 XP until level 3' },
);
</script>

<template>
  <!-- The bar takes the width its row gives it and has none of its own, so it gets the profile column's width. -->
  <ProgressLollipop class="w-72" :model-value="modelValue" :max="max" :lollipop-title="lollipopTitle">
    <template #icon>
      <img :src="skillLevelIcon" alt="" class="h-3 w-3" />
    </template>
  </ProgressLollipop>
</template>
