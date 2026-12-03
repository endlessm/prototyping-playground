<!--
  The pagination: the app's own components/Generic/pagination.vue, copied unchanged. Screens import
  `~/components/Generic/pagination.vue`, hide each button when there is no page that way, and listen for `prev` and
  `next`. This file names those two props plainly.
-->
<script setup lang="ts">
import Pagination from '~/components/Generic/pagination.vue';

withDefaults(
  defineProps<{
    /** Shows Previous. Screens hide it on the first page (`show-pevious-btn` in the app). */
    showPrevious?: boolean;
    /** Shows Next. Screens hide it on the last page (`shownext-btn` in the app). */
    showNext?: boolean;
  }>(),
  { showPrevious: true, showNext: true },
);
</script>

<template>
  <Pagination :show-pevious-btn="showPrevious" :shownext-btn="showNext" />
</template>
